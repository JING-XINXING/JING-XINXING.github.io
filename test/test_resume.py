#!/usr/bin/env python3
"""静态检查简历页：12 个项目、GitHub 链接、中文语言与响应式样式。"""

from __future__ import annotations

import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

PROJECTS = [
    "SmartInsightGlobal",
    "LiteratureCat",
    "starmedia-ai",
    "OneQMultiA",
    "FilesComparison",
    "4-DigitNumberGame",
    "GFSMTDS",
    "LDSMTASearching",
    "HumanAllies",
    "HPCAPS",
    "GNDMEWSystem",
    "BioJING",
]


class ResumePageTests(unittest.TestCase):
    def test_default_theme_is_light(self) -> None:
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        css = (ROOT / "css" / "site.css").read_text(encoding="utf-8")
        js = (ROOT / "js" / "site.js").read_text(encoding="utf-8")
        self.assertIn('data-theme="light"', html)
        self.assertIn("--bg: #f3fafc", css)
        self.assertIn('readStore("jx-theme-v2", "light")', js)

    def test_page_language_and_identity(self) -> None:
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('lang="zh-CN"', html)
        self.assertIn("JINGXINXING", html)
        self.assertIn("JING-XINXING", html)
        self.assertIn('href="#main"', html)

    def test_all_twelve_projects_linked(self) -> None:
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        data = (ROOT / "js" / "projects.js").read_text(encoding="utf-8")
        for name in PROJECTS:
            with self.subTest(project=name):
                self.assertIn(name, html)
                self.assertIn(f"https://github.com/JING-XINXING/{name}", html)
                self.assertIn(name, data)

    def test_project_card_count(self) -> None:
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertEqual(html.count('class="gff-card"'), 12)

    def test_responsive_and_motion_css(self) -> None:
        css = (ROOT / "css" / "site.css").read_text(encoding="utf-8")
        self.assertIn("@media (max-width:", css)
        self.assertIn("prefers-reduced-motion", css)

    def test_site_js_uses_dom_api(self) -> None:
        js = (ROOT / "js" / "site.js").read_text(encoding="utf-8")
        self.assertNotIn(".innerHTML", js)
        self.assertIn("createElement", js)


if __name__ == "__main__":
    unittest.main()
