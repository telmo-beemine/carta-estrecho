// Filtros, mapa, favoritos y ficha. Las tarjetas ya vienen en el HTML (scripts/generar_cursos.py).
(() => {
  'use strict';
  const aqui = document.currentScript.src;
  const RAIZ = new URL('../', aqui).pathname;
  const PAGINA = document.body.dataset.pagina, PROVINCIA = document.body.dataset.provincia;
  const TIPOS = {completo: 'Completo', extras: 'Con vela o travesía', teoria: 'Solo teoría', practicas: 'Solo prácticas', privado: 'Clase privada'};
  // Para conectar una analítica: escucha «cdb:evento» en window. Aquí no se envía nada a ningún sitio.
  const evento = (nombre, datos = {}) => window.dispatchEvent(new CustomEvent('cdb:evento', {detail: {nombre, ...datos}}));
  const $ = id => document.getElementById('cu-' + id);
  const E = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
  const N = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const I = n => `<svg class="cu-i" aria-hidden="true"><use href="#cu-${n}"/></svg>`;
  const nf = new Intl.NumberFormat('es-ES', {useGrouping: 'always'});
  const largo = new Intl.DateTimeFormat('es-ES', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'});
  const hoy = new Intl.DateTimeFormat('en-CA').format(new Date());
  const PM = [25, 50, 75, 100, 150, 200, 300, 500, 1000, Infinity];
  const SINONIMOS = {'Paddle surf': 'sup stand up paddle board', 'Titulaciones náuticas': 'titulo carnet barco patron examen', 'Licencia de navegación': 'titulin', 'Travesías y regatas': 'velero viaje', Vela: 'velero barco'};
  const VACIO = {q: '', zona: '', tipo: '', sub: '', formato: '', precio: '', nivel: '', dur: '', pmax: 9, ord: '', fav: false, mapa: false, loc: '', todo: false};
  const S = {...VACIO};
  let D = [], MAPA = null, revisado = '', favs = [], tocado = false;
  try { favs = JSON.parse(localStorage.getItem('cdb-guardados') || '[]'); } catch { /* sin almacenamiento */ }

  const precio = d => {
    if (!d.precio) return '<b>Precio a consultar</b>';
    const u = /sin indicar|curso/.test(d.unidad) ? '' : '/' + d.unidad;
    return `<b>${{desde: 'Desde ', reserva: 'Inscripción '}[d.tipo_precio] || ''}${nf.format(d.precio)} €</b>${u}`;
  };
  const propia = d => d.fuente === 'escuela';
  const etiqueta = d => /^(pnb|per|patron-de-yate|capitan-de-yate)$/.test(d.pagina) || d.paquete === 'privado' ? TIPOS[d.paquete] : '';
  const lineaLugar = d => (propia(d) ? [d.escuela, d.localidad] : [d.localidad, (d.duracion || '').replace(/ /g, '\u00a0').replace(/-/g, '\u2011')]).filter(Boolean).join(' · ');
  const tarjeta = d => `<article class="cu-c"><div class="cu-pic"><img src="${RAIZ}img/cursos/${d.foto}-s.jpg" alt="" loading="lazy" width="560" height="420">${etiqueta(d) ? `<span class="cu-tag">${etiqueta(d)}</span>` : ''}</div><button type="button" class="cu-h" data-f="${d.id}" aria-pressed="${favs.includes(d.id)}" aria-label="Guardar ${E(d.titulo)}">${I('cor')}</button><h3><a href="${E(d.url)}" rel="nofollow noopener" target="_blank" data-d="${d.id}">${E(d.titulo)}</a></h3><p>${E(lineaLugar(d))}</p><p>${precio(d)}</p></article>`;

  const nivel = d => /Oficial/.test(d.nivel) ? 'ofi' : /Avanzado|Con /.test(d.nivel) ? 'ava' : /Iniciación-/.test(d.nivel) ? 'ini int' : /Intermedio/.test(d.nivel) ? 'int' : /Todos/.test(d.nivel) ? 'ini int ava' : 'ini';
  function duracion(d) {
    const t = N(d.duracion), x = t.match(/(\d+) (dias|tardes)/), n = x ? +x[1] : /fin de/.test(t) ? 2 : /semana/.test(t) ? 7 : 0;
    return n >= 5 ? 'l' : n >= 2 ? 'f' : d.horas && d.horas <= 3 ? 'h' : (d.horas && d.horas <= 9) || /1 dia|jornada|clase/.test(t) ? 'd' : '';
  }
  const busca = (W, d) => W.every(w => /^(per|sup|pnb)$/.test(w) ? d.w.includes(w) : d.w.some(x => x.startsWith(w))) && !(W.includes('surf') && !W.includes('paddle') && d.actividad === 'Paddle surf');
  function pasa(d, otro = {}) {
    const s = {...S, ...otro};
    return (!s.q || busca(N(s.q).split(/\s+/), d)) && (!s.zona || d.comunidad === s.zona) && (!s.tipo || d.tipo === s.tipo) && (!s.formato || d.modalidad === s.formato) && (!s.precio || d.precio) && (!s.sub || d.especialidad === s.sub)
      && (!s.nivel || nivel(d).includes(s.nivel)) && (!s.dur || d.dd === s.dur || (s.dur === 'd' && d.dd === 'h')) && (s.pmax === 9 || (d.precio && d.precio <= PM[s.pmax]))
      && (!s.fav || favs.includes(d.id)) && (!s.loc || s.loc.split('|').includes(d.localidad));
  }
  // Cada tarjeta lleva la foto de su banco que hace más que no sale (igual que en generar_cursos.py)
  function variadas(l) {
    const uso = {};
    return l.map((d, n) => {
      let foto = d.foto;
      if (foto in uso) { const i = d.fotos.indexOf(foto); foto = [...d.fotos.slice(i), ...d.fotos.slice(0, i)].reduce((a, b) => (uso[b] ?? -1) < (uso[a] ?? -1) ? b : a); }
      uso[foto] = n;
      return {...d, foto};
    });
  }
  const universo = () => PAGINA && !S.fav ? D.filter(d => d.pagina === PAGINA && (!PROVINCIA || (d.provincia === PROVINCIA && propia(d)))) : D;
  const lugar = () => { const l = S.loc.split('|'); return l[0] + (l.length > 1 ? ' y alrededores' : ''); };

  function pintaMapa() {
    const m = $('map');
    m.hidden = !S.mapa;
    $('lay').classList.toggle('cu-conmapa', S.mapa);
    if (!S.mapa || !MAPA) return;
    const pj = d => d.lat < 30 ? [670 + (d.lon + 18.3) * .766044 * 77.4, 560 + (29.5 - d.lat) * 77.4] : [(d.lon + 9.6) * 68.944, (44.1 - d.lat) * 90];
    const g = {};
    universo().filter(d => pasa(d, {loc: ''})).forEach(d => (g[d.localidad] ??= {n: 0, d}).n++);
    const P = Object.entries(g).map(([l, o]) => ({l, n: o.n, p: pj(o.d)})).sort((a, b) => b.n - a.n);
    let x0 = -10, y0 = -10, w = 1010, h = 780;
    if (S.zona && P.length) {
      const X = P.map(o => o.p[0]), Y = P.map(o => o.p[1]);
      x0 = Math.min(...X) - 60; y0 = Math.min(...Y) - 60; w = Math.max(...X) - x0 + 60; h = Math.max(...Y) - y0 + 60;
    }
    const W = m.clientWidth || 600, H = m.clientHeight || 500, u = Math.max(w / W, h / H), G = [], cajas = [];
    P.forEach(o => {
      const k = G.find(q => Math.hypot(q.p[0] - o.p[0], q.p[1] - o.p[1]) < 34 * u);
      if (k) { k.n += o.n; k.ls.push(o.l); } else G.push({...o, ls: [o.l]});
    });
    const cs = G.map(o => {
      const r = (13 + Math.sqrt(o.n) * 2) * u;
      cajas.push([o.p[0] - r, o.p[1] - r, o.p[0] + r, o.p[1] + r]);
      return {...o, r, k: o.ls.join('|')};
    });
    const rotulos = cs.map(o => {
      const f = 12.5 * u, tw = o.l.length * f * .57, L = x0 - (W * u - w) / 2, R = x0 + w + (W * u - w) / 2;
      for (const tx of [o.p[0] + o.r + 4 * u, o.p[0] - o.r - 4 * u - tw]) {
        const ty = o.p[1] + f * .35, b = [tx, ty - f, tx + tw, ty + f * .3];
        if (b[0] > L + 4 * u && b[2] < R - 4 * u && !cajas.some(c => c[0] < b[2] && c[2] > b[0] && c[1] < b[3] && c[3] > b[1])) {
          cajas.push(b);
          return `<text x="${tx}" y="${ty}" font-size="${f}" stroke-width="${3 * u}">${E(o.l)}</text>`;
        }
      }
      return '';
    });
    m.innerHTML = `<svg viewBox="${x0} ${y0} ${w} ${h}" role="group" aria-label="Mapa de cursos por localidad"><path class="v" d="${MAPA.vec}"/>${MAPA.esp.map(p => `<path class="t" d="${p}"/>`).join('')}<rect x="655" y="545" width="345" height="180" rx="8" fill="none" stroke="#6b706b" stroke-opacity=".4" vector-effect="non-scaling-stroke"/>${cs.map(o => `<a tabindex="0" role="button" data-l="${E(o.k)}" aria-current="${S.loc === o.k}" aria-label="${E(o.ls.join(', '))}: ${o.n}"><title>${E(o.ls.join(', '))}: ${o.n}</title><circle cx="${o.p[0]}" cy="${o.p[1]}" r="${o.r}"/><text class="n" x="${o.p[0]}" y="${o.p[1] + 4.6 * u}" font-size="${13 * u}">${o.n}</text></a>`).join('')}<g pointer-events="none">${rotulos.join('')}</g></svg>`;
  }

  function favoritos() {
    document.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', favs.includes(b.dataset.f)));
    $('nfav').textContent = favs.length || '';
    $('fav').setAttribute('aria-pressed', S.fav);
  }
  function pinta() {
    const U = universo(), cuenta = (k, o) => U.filter(d => pasa(d, o)).reduce((a, d) => (a[d[k]] = (a[d[k]] || 0) + 1, a), {});
    const opciones = (id, k, todas) => {
      const c = cuenta(k, id === 'zona' ? {zona: '', loc: ''} : {[id]: ''}), ks = Object.keys(c).sort((a, b) => a.localeCompare(b, 'es'));
      if (S[id] && !c[S[id]]) ks.unshift(S[id]);
      $(id).innerHTML = `<option value="">${todas}</option>` + ks.map(x => `<option value="${E(x)}">${E(x)}${id === 'sub' ? ` (${c[x] || 0})` : ''}</option>`).join('');
      $(id).value = S[id];
    };
    opciones('zona', 'comunidad', 'Toda España');
    opciones('sub', 'especialidad', 'Todas');
    document.querySelectorAll('.cu-ch').forEach(g => [...g.children].forEach(b => b.setAttribute('aria-pressed', S[g.dataset.k] === b.dataset.v)));
    if ($('q').value.trim() !== S.q) $('q').value = S.q;
    $('ord').value = S.ord;
    $('pmax').value = S.pmax;
    $('pmo').textContent = S.pmax === 9 ? 'Sin límite' : 'Hasta ' + nf.format(PM[S.pmax]) + ' €';
    const h = PM.map(() => 0);
    U.filter(d => pasa(d, {pmax: 9}) && d.precio).forEach(d => h[PM.findIndex(p => d.precio <= p)]++);
    const mx = Math.max(1, ...h);
    $('his').innerHTML = h.map((n, i) => `<i class="${i > S.pmax ? 'o' : ''}" style="height:${n / mx * 100}%"></i>`).join('');
    let l = U.filter(d => pasa(d));
    if (S.ord === 'pa') l.sort((a, b) => (a.precio || 1e9) - (b.precio || 1e9));
    if (S.ord === 'pd') l.sort((a, b) => (b.precio || 0) - (a.precio || 0));
    if (S.ord === 'es') l.sort((a, b) => (a.escuela || 'zz').localeCompare(b.escuela || 'zz', 'es'));
    const nF = ['tipo', 'sub', 'formato', 'precio', 'nivel', 'dur'].filter(k => S[k]).length + (S.pmax < 9);
    $('bf').innerHTML = I('fil') + '<span>Filtros</span>' + (nF ? ` <span class="cu-n">${nF}</span>` : '');
    $('fok').textContent = l.length ? `Mostrar ${l.length} ${l.length === 1 ? 'opción' : 'opciones'}` : 'Sin resultados';
    $('bm').innerHTML = S.mapa ? 'Mostrar lista' + I('lis') : 'Mostrar mapa' + I('mapa');
    const limpio = !Object.keys(VACIO).some(k => S[k] !== VACIO[k]);
    if ($('home')) { $('home').hidden = !limpio; $('res').hidden = limpio; }
    favoritos();
    $('cnt').textContent = `${l.length} ${l.length === 1 ? 'opción' : 'opciones'}${S.fav ? (l.length === 1 ? ' guardada' : ' guardadas') : ''}${S.loc ? ' en ' + lugar() : S.zona ? ' en ' + S.zona : ''}`;
    if (tocado || !PAGINA) { $('grid').innerHTML = variadas(l).map(tarjeta).join(''); }
    corta();
    $('nada').hidden = l.length > 0;
    const texto = k => document.querySelector(`.cu-ch[data-k=${k}] [data-v="${S[k]}"]`).textContent;
    $('tags').innerHTML = [['q', S.q && `“${S.q}”`], ['zona', S.zona], ['loc', S.loc && lugar()], ['tipo', S.tipo && texto('tipo')], ['sub', S.sub], ['formato', S.formato && 'Teoría: ' + texto('formato').toLowerCase()], ['precio', S.precio && texto('precio')], ['nivel', S.nivel && texto('nivel')], ['dur', S.dur && texto('dur')], ['pmax', S.pmax < 9 && `Hasta ${nf.format(PM[S.pmax])} €`]]
      .filter(t => t[1]).map(([k, t]) => `<button type="button" data-k="${k}" aria-label="Quitar ${E(t)}">${E(t)}${I('cer')}</button>`).join('');
    pintaMapa();
  }
  function corta() {
    const n = $('grid').children.length;
    $('grid').classList.toggle('cu-corto', n > 24);
    $('more').hidden = n <= 24;
    $('more').textContent = `Mostrar las ${n}`;
  }
  const set = o => { Object.assign(S, o); tocado = true; pinta(); };
  const arriba = () => { const b = document.querySelector('.cu-sub'), y = b.previousElementSibling.getBoundingClientRect().bottom + scrollY; if (scrollY > y) scrollTo(0, y); };

  const dlg = $('dlg'), fd = $('fd'), cierre = () => document.body.classList.toggle('cu-lock', dlg.open || fd.open);
  const url = hash => { try { history.replaceState(null, '', location.pathname + location.search + hash); } catch { /* vista previa */ } };
  function ficha(id, foto) {
    const d = D.find(x => x.id === id);
    if (!d) return;
    const f1 = foto || d.foto, k = d.fotos.indexOf(f1), fotos = [...new Set([f1, ...d.fotos.slice(k + 1), ...d.fotos, 'puerto', 'vela2'])].slice(0, 3);
    const niv = d.nivel === 'Todos' ? 'Todos los niveles' : d.nivel === 'Oficial' ? 'Titulación oficial' : 'Nivel: ' + N(d.nivel).replace('iniciacion', 'iniciación');
    const fecha = d.fecha && d.fecha >= hoy ? largo.format(new Date(d.fecha + 'T12:00')).replace(/^./, c => c.toUpperCase()) : '';
    const datos = [['rel', d.duracion || 'Duración por confirmar', d.especialidad], ['niv', propia(d) ? [TIPOS[d.paquete], d.modalidad === 'Solo Prácticas' ? '' : d.modalidad].filter(Boolean).join(' · ') || niv : niv, propia(d) ? 'Según la información de la escuela' : 'Orientativo: confírmalo con la escuela'], ['cal', fecha || 'Fechas en la web de la oferta', fecha ? 'Una de las fechas publicadas' : 'Consulta el calendario actualizado'], ['pin', d.localidad, d.sedes ? 'Sedes: ' + d.sedes.join(', ') : [...new Set([d.provincia, d.comunidad])].join(', ')]];
    if (propia(d)) datos.splice(2, 1);
    if (d.escuela) datos.splice(propia(d) ? 2 : 3, 0, ['esc', d.escuela, 'Quién lo imparte']);
    const cerca = D.filter(x => x !== d && x.actividad === d.actividad).map(x => [Math.hypot((x.lon - d.lon) * .77, x.lat - d.lat), x]).sort((a, b) => a[0] - b[0]).slice(0, 4).map(x => x[1]);
    const web = propia(d) || d.fuente === 'Web de la escuela' ? 'la web de la escuela' : d.fuente;
    const [a, m] = (d.visto || revisado).split('-'), mes = new Intl.DateTimeFormat('es-ES', {month: 'long', year: 'numeric'}).format(new Date(+a, m - 1, 15));
    const boton = `<a class="cu-b cu-p" href="${E(d.url)}" data-ver="${d.id}" target="_blank" rel="nofollow noopener">Ver la oferta en ${E(web)} ↗</a>`;
    dlg.innerHTML = `<div class="cu-dt"><button type="button" data-cerrar aria-label="Volver">${I('izq')}<span>Volver</span></button><button type="button" data-f="${d.id}" aria-pressed="${favs.includes(d.id)}" aria-label="Guardar">${I('cor')}<span>Guardar</span></button></div><div class="cu-db"><div class="cu-ga">${fotos.map(f => `<img src="${RAIZ}img/cursos/${f}.jpg" alt="">`).join('')}<span>Fotos de ejemplo</span></div>
      <div class="cu-co"><div><h2 id="cu-dt">${E(d.titulo)}</h2><p class="cu-me">${E(propia(d) ? d.especialidad : d.actividad)} en ${E(d.localidad)}</p><dl class="cu-fa">${datos.map(x => `<div>${I(x[0])}<dt>${E(x[1])}</dt><dd>${E(x[2])}</dd></div>`).join('')}</dl>${d.incluye ? `<h3 class="cu-inc">Qué incluye</h3><p>${E(d.incluye)}.</p>` : ''}</div>
      <div class="cu-box"><p class="cu-big">${precio(d)}</p>${d.aviso ? `<p>${E(d.aviso)}.</p>` : ''}${boton}${d.telefono || d.correo ? `<div class="cu-con">${d.telefono ? `<a class="cu-b" data-llamar="${d.id}" href="tel:${E(d.telefono.replace(/ /g, ''))}">Llamar</a>` : ''}${d.correo ? `<a class="cu-b" data-correo="${d.id}" href="mailto:${E(d.correo)}">Correo</a>` : ''}</div>` : ''}<p class="cu-ho">${d.precio ? 'Precio orientativo, visto' : 'Ficha revisada'} en ${E(web)} en ${mes}.${d.tipo_precio === 'reserva' ? ' Es el importe de inscripción: comprueba si es el total.' : ''} La reserva se hace en su web.</p></div></div>
      <div class="cu-sim"><h2>Parecidos cerca de ${E(d.localidad)}</h2><div class="cu-grid">${variadas(cerca).map(tarjeta).join('')}</div></div></div><div class="cu-bot"><p>${precio(d)}</p><a class="cu-b cu-p" href="${E(d.url)}" data-ver="${d.id}" target="_blank" rel="nofollow noopener">Ver oferta ↗</a></div>`;
    if (!dlg.open) dlg.showModal();
    cierre();
    dlg.scrollTop = 0;
    url('#' + id);
  }
  dlg.addEventListener('close', () => { cierre(); url(''); });
  fd.addEventListener('close', cierre);

  document.addEventListener('click', e => {
    if (e.target === dlg || e.target === fd) return e.target.close();
    const t = e.target.closest('button,a');
    if (!t) return;
    const x = t.dataset;
    for (const [k, n] of [['ver', 'click_ver_curso'], ['llamar', 'click_llamar'], ['correo', 'click_email']]) if (x[k]) { const c = D.find(y => y.id === x[k]); evento(n, {curso: x[k], escuela: c?.escuela, titulacion: c?.especialidad}); }
    if ('cerrar' in x) dlg.close();
    else if (x.f) {
      favs = favs.includes(x.f) ? favs.filter(i => i !== x.f) : [...favs, x.f];
      try { localStorage.setItem('cdb-guardados', JSON.stringify(favs)); } catch { /* sin almacenamiento */ }
      if (S.fav) pinta(); else favoritos();
      t.setAttribute('aria-pressed', favs.includes(x.f));
    } else if (x.d) {
      if (!D.length || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      ficha(x.d, t.closest('.cu-c')?.querySelector('img').src.match(/([\w-]+)-s\.jpg/)?.[1]);
    } else if (x.m) { const r = t.closest('.cu-sec').querySelector('.cu-row'); r.scrollBy({left: x.m * r.clientWidth * .9}); }
    else if (x.k) set({[x.k]: VACIO[x.k]});
    else if ('v' in x) { set({[t.parentElement.dataset.k]: x.v}); if (x.v) evento('filter_apply', {filtro: t.parentElement.dataset.k, valor: x.v}); }
    else if (x.l) set({loc: S.loc === x.l ? '' : x.l});
  });
  document.querySelectorAll('.cu-row').forEach(r => {
    const b = r.parentElement.querySelectorAll('.cu-fl button');
    r.addEventListener('scroll', () => { b[0].disabled = r.scrollLeft < 8; b[1].disabled = r.scrollLeft + r.clientWidth > r.scrollWidth - 8; }, {passive: true});
  });

  async function inicia() {
    const json = await (await fetch(new URL('datos.json', aqui))).json();
    json.cursos.forEach(d => {
      d.w = N([d.titulo, d.actividad, d.especialidad, d.localidad, d.provincia, d.comunidad, d.escuela, d.tipo, d.pagina.replace(/-/g, ' '), SINONIMOS[d.actividad], SINONIMOS[d.especialidad]].join(' ')).split(/[^a-z0-9]+/);
      d.dd = duracion(d);
      d.fotos = json.bancos[d.actividad + d.especialidad];
    });
    revisado = json.revisado;
    D = json.cursos;
    const p = new URLSearchParams(location.search);
    if (p.get('q')) S.q = p.get('q').trim();
    if (D.some(d => d.comunidad === p.get('zona'))) S.zona = p.get('zona');
    if (!PAGINA && p.has('q')) S.todo = true;
    tocado = !!(S.q || S.zona);
    pinta();
    let espera;
    $('q').addEventListener('input', () => { clearTimeout(espera); espera = setTimeout(() => set({q: $('q').value.trim()}), 180); });
    $('find').addEventListener('submit', e => {
      // Sin resultados en esta actividad, el formulario busca en todas (/cursos/?q=…)
      const q = $('q').value.trim();
      if (PAGINA && q && !universo().some(d => pasa(d, {q}))) return;
      e.preventDefault();
      set({q, todo: true});
      $('q').blur();
      $('res').scrollIntoView({block: 'start'});
    });
    $('zona').addEventListener('change', () => set({zona: $('zona').value, loc: ''}));
    ['sub', 'ord'].forEach(k => $(k).addEventListener('change', () => set({[k]: $(k).value})));
    $('pmax').addEventListener('input', () => set({pmax: +$('pmax').value}));
    $('fav').onclick = () => { set({...VACIO, fav: !S.fav}); arriba(); };
    $('bm').onclick = async () => { MAPA ??= await (await fetch(new URL('mapa.json', aqui))).json(); set({mapa: !S.mapa}); arriba(); };
    $('lim').onclick = () => set({...VACIO, todo: true});
    $('bf').onclick = () => { fd.showModal(); cierre(); };
    $('fx').onclick = $('fok').onclick = () => fd.close();
    $('fl0').onclick = () => set({tipo: '', sub: '', formato: '', precio: '', nivel: '', dur: '', pmax: 9});
    $('more').onclick = () => { $('grid').classList.remove('cu-corto'); $('more').hidden = true; };
    if ($('todo')) $('todo').onclick = () => { set({todo: true}); arriba(); };
    $('map').addEventListener('keydown', e => {
      const a = e.target.closest('[data-l]');
      if (!a || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      const l = a.dataset.l;
      set({loc: S.loc === l ? '' : l});
      [...$('map').querySelectorAll('[data-l]')].find(x => x.dataset.l === l)?.focus();
    });
    let ancho = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== ancho) { ancho = innerWidth; pintaMapa(); } });
    const abre = () => { const m = location.hash.match(/^#((?:nau|esc)-[0-9a-f]+)$/); if (m) ficha(m[1]); };
    addEventListener('hashchange', abre);
    abre();
  }
  const act = document.querySelector('.cu-cats [aria-current]');
  act.parentElement.scrollLeft = act.offsetLeft - act.parentElement.offsetLeft - 40;
  if (PAGINA) corta();
  $('more').onclick = () => { $('grid').classList.remove('cu-corto'); $('more').hidden = true; };
  inicia().catch(() => { /* Sin datos quedan las tarjetas y los enlaces del HTML */ });
})();
