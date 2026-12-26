"""Empaqueta solo los archivos de la web estática."""
import argparse
import hashlib
import json
import re
import shutil
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import urlsplit
from urllib.parse import urljoin
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parent
PUBLIC_URL = 'https://cursosdebarco.com/'
FILES = ['index.html', 'styles.css', 'theme.css', 'landing.js', 'sitemap.xml', 'robots.txt', 'temario-per/resumen-per.pdf', '.nojekyll']
DIRECTORIES = ['cursos', 'requisitos-per', 'del-pnb-al-per', 'img', 'fonts', 'carta', 'estabilidad', 'ejercicios-carta-per', 'data', 'examenes-per',
               'examenes-patron-de-yate', 'capitan-de-yate-loxodromica', 'per', 'temario-per',
               'test-per-madrid', 'test-per-andalucia', 'test-per-cataluna', 'test-per-valencia',
               'test-per-baleares', 'ejercicios-carta-nautica-per',
               'practicar-per', 'estudiar-per-por-libre', 'fallos-examen-per', 'test-per-murcia', 'test-per-gratis']
EXTENSIONS = {'.html', '.css', '.js', '.json', '.jpg', '.png', '.svg', '.ttf', '.txt'}


PAGE_ASSET = re.compile(r'(<link rel="stylesheet" href="|<script\b[^>]*?\bsrc=")([^"]+)(")')
INLINE_SCRIPT = re.compile(r'<script>(.*?)</script>', re.DOTALL)


def compiler():
    local = ROOT / 'node_modules/.bin/esbuild'
    executable = str(local) if local.is_file() else shutil.which('esbuild')
    if not executable:
        raise SystemExit('Instala la herramienta de publicación con npm install antes de crear el ZIP.')
    return executable


def compact(executable, data, loader, vendor=False):
    args = [executable, '--minify', '--charset=utf8', '--target=es2022',
            '--legal-comments=inline', '--loader=' + loader]
    if vendor:
        args.append('--keep-names')
    return subprocess.run(args, input=data, stdout=subprocess.PIPE, check=True).stdout


def write_release(archive, paths, base):
    executable = compiler()
    pages = []
    versions = {}
    for path in paths:
        name = path.relative_to(ROOT).as_posix()
        data = path.read_bytes()
        if path.suffix == '.html':
            pages.append((name, data.decode().replace(PUBLIC_URL, base)))
            continue
        if path.suffix in {'.css', '.js'}:
            data = compact(executable, data, path.suffix[1:], 'vendor' in path.parts)
            versions[name] = hashlib.sha256(data).hexdigest()[:12]
        elif path.suffix == '.json':
            data = json.dumps(json.loads(data), ensure_ascii=False, separators=(',', ':')).encode()
        elif path.suffix == '.xml' or name == 'robots.txt':
            data = data.replace(PUBLIC_URL.encode(), base.encode())
        archive.writestr(name, data)

    for name, html in pages:
        def version_asset(match):
            href = match[2].split('?')[0]
            key = urljoin('/' + name, href).lstrip('/')
            if key not in versions:
                return match[0]
            return match[1] + href + '?v=' + versions[key] + match[3]

        if name == 'carta/index.html':
            def move_script(match):
                js = compact(executable, match[1].encode(), 'js')
                asset = 'carta-' + hashlib.sha256(js).hexdigest()[:12] + '.js'
                archive.writestr('carta/' + asset, js)
                return '<script src="' + asset + '"></script>'

            html, count = INLINE_SCRIPT.subn(move_script, html)
            if count != 1:
                raise ValueError('Revisa el script principal de la carta antes de publicar.')
        archive.writestr(name, PAGE_ASSET.sub(version_asset, html).encode())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--base-url', default=PUBLIC_URL, help='Dirección HTTPS pública, con su ruta si la tiene')
    args = parser.parse_args()
    base = args.base_url.rstrip('/') + '/'
    parts = urlsplit(base)
    if parts.scheme != 'https' or not parts.hostname or parts.query or parts.fragment or any(
        char in base for char in '<>"&\' \n\t'
    ) or parts.username or parts.password:
        parser.error('Indica una URL pública HTTPS sin parámetros.')
    paths = [ROOT / name for name in FILES]
    for folder in DIRECTORIES:
        paths.extend(sorted(p for p in (ROOT / folder).rglob('*') if p.suffix in EXTENSIONS and p.is_file()))
    output = ROOT / ('Cursos-de-Barco-web.zip' if base == PUBLIC_URL
                     else 'Carta-del-Estrecho-web.zip')
    with tempfile.TemporaryDirectory(dir=ROOT) as temp:
        staging = Path(temp) / output.name
        with ZipFile(staging, 'w', compression=ZIP_DEFLATED) as archive:
            if base == PUBLIC_URL:
                archive.writestr('CNAME', parts.hostname)
            write_release(archive, paths, base)
        staging.replace(output)
    print(output)


if __name__ == '__main__':
    main()
