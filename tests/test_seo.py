"""Comprueba la web pública sin depender de un servidor ni de la red."""
import json
import unittest
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote, parse_qs

from lxml import etree, html

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://cursosdebarco.com/'


def route(url):
    path = unquote(urlsplit(url).path.removeprefix(urlsplit(BASE).path))
    return path + 'index.html' if not path or path.endswith('/') else path


class PublicPages(unittest.TestCase):
    def setUp(self):
        self.urls = etree.parse(str(ROOT/'sitemap.xml')).xpath('//*[local-name()="loc"]/text()')
        self.docs = {route(u): html.fromstring((ROOT/route(u)).read_text()) for u in self.urls}

    def test_metadata(self):
        self.assertIn('Sitemap: ' + BASE + 'sitemap.xml', (ROOT/'robots.txt').read_text())
        self.assertEqual(len(self.docs), len(self.urls))
        titles, descriptions = set(), set()
        for u in self.urls:
            with self.subTest(page=u):
                self.assertTrue(u.startswith(BASE))
                d = self.docs[route(u)]
                self.assertEqual(d.xpath('//link[@rel="canonical"]/@href'), [u])
                self.assertEqual(d.xpath('//meta[@property="og:url"]/@content'), [u])
                self.assertTrue(d.xpath('string(//meta[@property="og:image"]/@content)').startswith(BASE))
                self.assertEqual(len(d.xpath('//h1')), 1)
                self.assertNotIn('noindex', d.xpath('string(//meta[@name="robots"]/@content)').lower())
                for values, xp in [(titles, '//title/text()'), (descriptions, '//meta[@name="description"]/@content')]:
                    text, = d.xpath(xp)
                    self.assertTrue(text.strip())
                    self.assertNotIn(text, values)
                    values.add(text)
                scripts = d.xpath('//script[@type="application/ld+json"]/text()')
                self.assertTrue(scripts)
                for data in scripts:
                    self.assertIn('@context', json.loads(data))

    def test_navigation(self):
        booklets = json.loads((ROOT/'examenes-per/cuadernillos.json').read_text())
        models = json.loads((ROOT/'data/examenes-per.json').read_text())['examenes']
        for booklet in booklets:
            self.assertEqual(len(booklet['clave']), 45)
        queue, seen = ['index.html'], set()
        while queue:
            page = queue.pop()
            if page in seen:
                continue
            seen.add(page)
            d = self.docs[page]
            for a in d.xpath('//@href|//@src|//meta[@property="og:image"]/@content'):
                url = urljoin(BASE + page, a)
                if not url.startswith(BASE):
                    continue
                target = route(url)
                self.assertTrue((ROOT/target).is_file(), (page, a))
                query = parse_qs(urlsplit(url).query)
                if target == 'examenes-per/cuadernillo.html':
                    self.assertIn(query['id'][0], {b['id'] for b in booklets})
                if target == 'examenes-per/index.html' and 'modelo' in query:
                    self.assertIn(query['modelo'][0], {m['id'] for m in models})
                if target not in self.docs:
                    continue
                fragment = unquote(urlsplit(url).fragment)
                if target == 'carta/index.html' and fragment in {'papel','misiones','examenes','practica','loxodromica','barco'}:
                    self.assertIn("'" + fragment + "'", (ROOT/target).read_text())
                elif fragment:
                    self.assertTrue(self.docs[target].xpath('//*[@id=$id]', id=fragment), (page, a))
                if d.xpath('//a[@href=$href]', href=a):
                    queue.append(target)
        self.assertEqual(seen, set(self.docs))

    def test_answers_match_visible_content(self):
        for page, d in self.docs.items():
            with self.subTest(page=page):
                visible = ' '.join(d.xpath('string(//main)').split())
                links = d.xpath('//@href')
                self.assertFalse(any('BOE-A-2014-10344#anii' in url for url in links))
                for script in d.xpath('//script[@type="application/ld+json"]/text()'):
                    data = json.loads(script)
                    for node in data.get('@graph', [data]):
                        if node['@type'] == 'LearningResource':
                            self.assertEqual(node['name'], ' '.join(d.xpath('string(//h1)').split()))
                            self.assertEqual(node['url'], d.xpath('string(//link[@rel="canonical"]/@href)'))
                            self.assertEqual(node['description'], d.xpath('string(//meta[@name="description"]/@content)'))
                        if node['@type'] == 'FAQPage':
                            for faq in node['mainEntity']:
                                self.assertIn(faq['name'], visible)
                                self.assertIn(' '.join(faq['acceptedAnswer']['text'].split()), visible)

    def test_regional_exam_links(self):
        # El banco puede crecer automáticamente. Comprueba los enlaces que se publican.
        models = json.loads((ROOT/'data/examenes-per.json').read_text())['examenes']
        booklets = json.loads((ROOT/'examenes-per/cuadernillos.json').read_text())
        places = {m['id']: m['lugar'] for m in models + booklets}
        for slug, region in [('madrid','Madrid'), ('andalucia','Andalucía'), ('cataluna','Cataluña'),
                             ('baleares','Baleares'), ('murcia','Murcia'), ('valencia','Comunitat Valenciana')]:
            page = self.docs[f'test-per-{slug}/index.html']
            linked = []
            for href in page.xpath('//main//a/@href'):
                query = parse_qs(urlsplit(href).query)
                if route(urljoin(BASE + f'test-per-{slug}/', href)) in ('examenes-per/index.html', 'examenes-per/cuadernillo.html') and href.startswith('../'):
                    for key in ('modelo','id'):
                        if key in query:
                            linked.append(places[query[key][0]])
            self.assertTrue(linked, slug)
            self.assertEqual(set(linked), {region})

    def test_brand(self):
        pages = dict(self.docs)
        for path in ('examenes-patron-de-yate/test.html', 'examenes-per/cuadernillo.html'):
            pages[path] = html.fromstring((ROOT/path).read_text())
            self.assertIn('noindex', pages[path].xpath('string(//meta[@name="robots"]/@content)'))
        for page, doc in pages.items():
            with self.subTest(page=page):
                self.assertIn('Cursos de Barco', doc.xpath('string(//header)'))
                logo, = doc.xpath('//header//img[@class="brand-symbol"]/@src')
                self.assertEqual(route(urljoin(BASE+page, logo)), 'img/cursos-de-barco.svg')
                self.assertEqual(doc.xpath('//link[@rel="icon"]/@href'), [logo])
                self.assertEqual(doc.xpath('//meta[@property="og:site_name"]/@content'), ['Cursos de Barco'])
                for key, selector in [('title','//title/text()'), ('description','//meta[@name="description"]/@content')]:
                    value, = doc.xpath(selector)
                    self.assertIn('Cursos de Barco', value)
                    self.assertEqual(doc.xpath(f'//meta[@property="og:{key}"]/@content'), [value])
