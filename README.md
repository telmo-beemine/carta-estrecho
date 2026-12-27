# Cursos de Barco · Beta

Herramienta gratuita para estudiar el PER por libre, resolver exámenes de Patrón de Yate y practicar sobre la carta L105.

[Abrir Cursos de Barco](https://cursosdebarco.com/)

## Qué incluye

- 13 misiones guiadas, con pistas y comprobación de los pasos.
- Plan de cuatro semanas, temario imprimible y test de las 11 materias del PER.
- Simulacros de examen con corrección gratuita y cuadernillos oficiales por comunidad.
- Ejercicios aleatorios y ejemplos para practicar por temas.
- Útiles de carta, calculadoras y un barco con viento y corriente.
- Loxodrómica directa e inversa con hoja de trabajo, calculadora DEG y comprobación por pasos.

La beta guarda el progreso en el navegador de cada persona. No requiere registro ni sincroniza datos entre dispositivos.

## Probar en local

Desde la carpeta del proyecto:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre http://127.0.0.1:8000. La carta utiliza canvas y debe probarse desde un servidor HTTP.

## Publicación automática

GitHub Pages publica la raíz de la rama `codex/beta-publica`. Para actualizar la beta, genera el ZIP y sube su contenido descomprimido a esa rama. Un repositorio público permite consultar todos los fuentes que se suban a él.

- `index.html`: landing.
- `carta/`: carta interactiva y sus imágenes.
- `theme.css`: variables visuales compartidas.
- `styles.css` y `landing.js`: diseño e interacciones de la portada.
- `img/`: imágenes de la portada.

### Dominio cursosdebarco.com

El paquete predeterminado contiene las URL públicas de https://cursosdebarco.com/ y el archivo CNAME que vincula GitHub Pages al dominio. Conserva este archivo al publicar. Para probar otro destino, usa la opción `--base-url` con su URL HTTPS.

## Cursos y experiencias

`cursos/` compara cursos y experiencias náuticas. Sus páginas se generan: no edites los HTML a mano.

- `data/escuelas.json`: titulaciones y prácticas, con precios de las webs de las escuelas. Lo escribe `scripts/sync_escuelas.py` a partir del agente. No lo edites.
- `data/cursos.json`: surf, paddle surf, vela, kitesurf, windsurf y titulaciones de zonas sin escuelas en el agente. Se edita a mano: cada línea es una oferta. Actualiza `revisado` con la fecha.

Tras cambiar datos o textos, ejecuta `python3 scripts/generar_cursos.py`, las pruebas y `python3 preparar_publicacion.py`.

### Actualización automática

`.github/workflows/sync-cursos.yml` descarga los cursos cada hora, rehace las páginas, pasa las pruebas y publica solo la sección de cursos. Si la API falla, llega vacía o pierde más de la mitad de los cursos, no cambia nada.

- Secreto `COURSES_API_URL`: dirección de la API. Sin él, la tarea termina sin actualizar.
- Variable opcional `COURSES_API_MODE`: `live` (por defecto, todo lo que no esté rechazado) o `publicado` (solo lo aprobado en la hoja).

Las páginas por titulación y provincia se crean y se retiran solas. Solo se crea una página por provincia con tres cursos o más y precios de al menos dos escuelas. Las fotos de `img/cursos/` son de ejemplo (Unsplash): no se usan las de las escuelas sin su permiso.

## Reportar un problema

Abre un [issue](https://github.com/telmo-beemine/carta-estrecho/issues) indicando el navegador, los pasos para reproducir el problema y, si es posible, una captura sin datos personales.

Consulta [LEEME.md](LEEME.md) para más información sobre la estructura y los enlaces directos.

Proyecto educativo. Carta de enseñanza, no válida para la navegación.

## Loxodrómica

Abre [la hoja de loxodrómica](https://cursosdebarco.com/carta/index.html#loxodromica) o selecciona un tema de cálculo en Práctica libre. Las preguntas analíticas de los exámenes también la abren automáticamente.

La hoja usa el método aproximado de latitud media: separa apartamiento en millas de diferencias de latitud y longitud en minutos. Sus coordenadas se introducen completas, con grados, minutos y hemisferio. El método de esta práctica no admite cruces del ecuador o los polos; esos recorridos requieren otro tratamiento. La hoja mantiene los trazados existentes y el borrador mientras alternas con la carta o respondes a la pregunta activa.

### Pruebas

Para comprobar las páginas públicas instala las dependencias con `python3 -m pip install -r scripts/requirements-per.txt` y ejecuta `python3 -m unittest discover -s tests -p test_seo.py`. Se validan el mapa, los enlaces, las referencias a los exámenes y los metadatos.

Con Node.js instalado, ejecuta `node --test tests/*.test.cjs`. Incluyen los cuatro ejercicios analíticos oficiales, cuadrantes, hemisferios, navegación por paralelos y meridianos, validación de respuestas, calculadora sin evaluación de JavaScript y los tres generadores de práctica.

## Páginas de estudio y búsqueda

La portada enlaza las guías de PER, Patrón de Yate y Capitán de Yate. Cada guía indica la materia que se puede practicar y enlaza al ejercicio o simulador. Los bloques de examen identifican titulación, materia, lugar, fecha y fuente. Para añadir otra materia, enlaza desde la guía de su titulación cuando tenga material disponible. Si ya tiene entidad propia (por ejemplo, varios tests de meteorología de PY), dale una página HTML con URL estable, título y descripción propios y añádela al mapa del sitio.

Los enlaces al selector admiten `carta/index.html?convocatoria=B0426PI#examenes` (ID de la convocatoria) y `carta/index.html?tema=rumbo#practica` (clave del generador). Seleccionan el material sin iniciar un intento.

Las URL canónicas, las vistas previas al compartir y `sitemap.xml` utilizan https://cursosdebarco.com/. Mantén las rutas de cada guía al publicar.

## Banco de exámenes de Patrón de Yate

La entrada pública es `examenes-patron-de-yate/`. Su catálogo se sirve como HTML y tiene una única URL canónica en el mapa del sitio. El lector `test.html` abre intentos por convocatoria, materia y modo. Los intentos son personales, se guardan en el navegador y están excluidos de la indexación. Las figuras y los datos del test se sirven desde el propio proyecto.

El archivo `examenes-patron-de-yate/banco.json` contiene las siete convocatorias del HTML aportado. Mantén estables el ID de convocatoria y el número original de cada pregunta al editar explicaciones. Para incorporar otra convocatoria, añade su ficha con un ID único (incluye el año para nuevas ediciones), enunciados, cuatro opciones, clave, explicación y materia. Copia las figuras en `figuras/`, incluye el texto alternativo y actualiza el selector, la lista visible y los recuentos en catálogo y portada. Los dos bloques de carta guiados conservan sus propios enlaces y progreso.

Para preparar la herramienta de publicación, instala esbuild una vez con `npm install`. Después ejecuta `python3 preparar_publicacion.py`. El empaquetado compacta JavaScript y CSS, extrae el programa de carta de su HTML y versiona las hojas de estilo según su contenido. El ZIP conserva los avisos de licencia y omite mapas de código fuente. La aplicación sigue funcionando en local sin instalar herramientas de compilación. El código y las preguntas que el navegador recibe son recuperables. Sube el contenido descomprimido de `Cursos-de-Barco-web.zip` al directorio público. Incluye la app, el banco de preguntas, las imágenes, las fuentes con sus licencias y el sitemap. Si utilizas un dominio propio, ejecuta el mismo comando con `--base-url https://tu-dominio.es/` para generar las referencias públicas de ese dominio en el paquete.

## Estudiar el PER por libre

Empieza por [el plan de estudio](https://cursosdebarco.com/estudiar-per-por-libre/). La revisión de los modelos online y las 13 misiones de carta están abiertas sin registro. La calculadora de fallos aplica los criterios del examen completo de 45 preguntas del [anexo II del RD 875/2014](https://www.boe.es/buscar/act.php?id=BOE-A-2014-10344#ai-2). El test corto es de práctica. Los cuadernillos usan la plantilla de su convocatoria.

[Robots.txt](https://cursosdebarco.com/robots.txt) apunta al [mapa del sitio](https://cursosdebarco.com/sitemap.xml). Envía el mapa a Google Search Console al verificar la propiedad.

## Código y colaboración

La elección de licencia para el software propio sigue pendiente. Los mapas, exámenes, imágenes, tipografías y bibliotecas de terceros conservan sus condiciones originales. Para comunicar un error indica la URL, el modelo, la pregunta y la plantilla publicada por el organismo convocante. Evita adjuntar datos personales.

## Actualización del banco

El importador semanal lee las fuentes oficiales con `pdfplumber`. La acción **Actualizar exámenes PER** está preparada para los domingos a las 03:00 de Madrid y admite ejecución manual. El banco se valida antes de copiarlo a la rama de Pages `codex/beta-publica`. Los portales pueden variar los documentos, anular preguntas o restringir su reproducción; cada omisión se registra en la ejecución. El secreto opcional `OPENAI_API_KEY` permite redactar explicaciones; sin él se utiliza la clave oficial y una orientación por materia.

Para probar el importador en una copia del banco:

```sh
python3 -m pip install -r scripts/requirements-per.txt
cp data/examenes-per.json /tmp/examenes-per-prueba.json
python3 scripts/sync_examenes_per.py --banco /tmp/examenes-per-prueba.json
```
