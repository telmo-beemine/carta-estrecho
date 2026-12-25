(() => {
  'use strict';
  const config = window.PER_CONFIG;
  const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const statusKey = 'per.perfil.v1';
  const examKey = 'per.intentos.v1';
  const chartKey = 'cartaEstrechoPY.v3';
  const api = config.api.replace(/\/$/, '');
  const offline = 'Los datos de este navegador siguen disponibles. El servicio de registro aún no está conectado.';
  const token = () => read(statusKey)?.codigo;
  let dialog;
  let timer;

  async function request(route, data, codigo = token()) {
    if (!api) throw new Error(offline);
    const headers = {};
    if (codigo) headers.Authorization = 'Bearer ' + codigo;
    if (data) headers['Content-Type'] = 'application/json';
    let res;
    try {
      res = await fetch(api + route, {method: data ? 'POST' : 'GET', headers, body: data && JSON.stringify(data)});
    } catch { throw new Error('No hay conexión con el servicio. Tu progreso sigue en este navegador.'); }
    if (!res.ok) throw new Error(res.status === 401 ? 'Revisa tu código de recuperación.' : 'No se ha podido guardar. Inténtalo de nuevo.');
    return res.json();
  }

  function progress() {
    return { misiones: read(chartKey)?.game || null, examenes: read(examKey) || {} };
  }

  function guardar() {
    if (!api || !token()) return;
    clearTimeout(timer);
    timer = setTimeout(() => request('/progreso', progress()).catch(() => {}), 800);
  }

  function modal(titulo = 'Repasa tus exámenes del PER') {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'per-dialog';
      dialog.setAttribute('aria-labelledby', 'per-modal-title');
      dialog.innerHTML = `<button class="per-close" aria-label="Cerrar" type="button">×</button>
        <h2 id="per-modal-title"></h2>
        <form data-register><label for="per-email">Guarda tu progreso gratis</label>
        <input id="per-email" type="email" name="email" autocomplete="email" placeholder="Tu correo electrónico" required maxlength="254">
        <small>Usaremos tu correo para asociarlo a la copia de tus misiones y tests.</small>
        <button type="submit">Guardar mi progreso</button></form>
        <details><summary>Recuperar mi progreso</summary><form data-restore><label for="per-code">Código personal de recuperación</label>
        <input id="per-code" name="codigo" required autocomplete="off" spellcheck="false"><button>Recuperar copia</button></form></details>
        <p role="status" class="per-feedback"></p>`;
      document.body.append(dialog);
      dialog.querySelector('.per-close').onclick = () => dialog.close();
      dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
      dialog.querySelector('[data-register]').onsubmit = async e => {
        e.preventDefault();
        const form = e.currentTarget;
        await enviar(form, async () => {
          const result = await request('/perfil', {email: form.elements.email.value.trim(), progreso: progress()});
          write(statusKey, {codigo: result.codigo, referencia: result.referencia});
          feedback('Copia guardada. Conserva este código privado para recuperarla en otro navegador: ' + result.codigo);
        });
      };
      dialog.querySelector('[data-restore]').onsubmit = async e => {
        e.preventDefault();
        const form = e.currentTarget;
        await enviar(form, async () => {
          const codigo = form.elements.codigo.value.trim();
          const result = await request('/perfil', null, codigo);
          const copia = result.progreso;
          if (!confirm('¿Recuperar esta copia y reemplazar los resultados de tests y misiones de este navegador?')) return;
          const carta = read(chartKey) || {objs: []};
          if (copia.misiones) { carta.game = copia.misiones; write(chartKey, carta); }
          write(examKey, copia.examenes || {});
          write(statusKey, {codigo, referencia: result.referencia});
          location.reload();
        });
      };
    }
    dialog.querySelector('h2').textContent = titulo;
    feedback('');
    if (!api) {
      dialog.querySelector('[data-register]').hidden = true;
      dialog.querySelector('details').hidden = true;
      feedback('Tu progreso se guarda automáticamente en este navegador.');
    }
    if (!dialog.open) dialog.showModal();
  }

  function feedback(mensaje) { dialog.querySelector('[role=status]').textContent = mensaje; }

  async function enviar(form, fn) {
    const button = form.querySelector('button');
    button.disabled = true;
    try { await fn(); } catch (e) { feedback(e.message); } finally { button.disabled = false; }
  }

  const ready = api && token() ? request('/perfil').then(result => { write(statusKey, {codigo: token(), referencia: result.referencia}); })
    .catch(() => {}) : Promise.resolve();
  window.PER = {modal, request, ready, guardar, examKey};
  document.addEventListener('click', e => { if (e.target.closest('[data-per-acceso]')) modal(); });
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('#practicas-form');
    if (!form) return;
    if (!api) {
      form.querySelector('[role=status]').textContent = 'Lista de interés pendiente de apertura en la beta pública.';
      form.querySelectorAll('input, select, button').forEach(control => { control.disabled = true; });
      return;
    }
    form.onsubmit = async e => {
      e.preventDefault();
      const aviso = form.querySelector('[role=status]');
      const btn = form.querySelector('button');
      btn.disabled = true;
      try {
        await request('/practicas', {puerto: form.elements.puerto.value, email: form.elements.email.value.trim()});
        aviso.textContent = 'Solicitud recibida para ' + form.elements.puerto.value + '. La plaza queda pendiente de confirmación.';
        form.reset();
      } catch (error) {
        aviso.textContent = api ? error.message : 'La lista de plazas aún no está abierta en esta beta. No se ha enviado la solicitud.';
      } finally { btn.disabled = false; }
    };
  });
})();
