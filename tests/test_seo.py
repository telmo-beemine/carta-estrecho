"""Comprueba la web pública sin depender de un servidor ni de la red."""
import json
import unittest
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote, parse_qs

from lxml import etree, html

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://telmo-beemine.github.io/carta-estrecho/'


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
