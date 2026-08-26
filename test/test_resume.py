#!/usr/bin/env python3
"""简历页静态检查：12 个项目、GitHub 链接、中文、响应式样式。无需 pytest。"""

from __future__ import annotations

import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "index.html").read_text(encoding="utf-8")
CSS = (ROOT / "css" / "site.css").read_text(encoding="utf-8")
JS = (ROOT / "js" / "site.js").read_text(encoding="utf-8")
DATA = (ROOT / "js" / "projects.js").read_text(encoding="utf-8")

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
    def test_identity(self) -> None:
        self.assertIn("JINGXINXING", HTML)
        self.assertIn('lang="zh-CN"', HTML)
        self.assertIn('name="viewport"', HTML)
        self.assertIn('id="main"', HTML)
        self.assertIn("https://github.com/JING-XINXING", HTML)

    def test_all_twelve_projects(self) -> None:
        for name in PROJECTS:
            with self.subTest(project=name):
                self.assertIn(name, HTML)
                self.assertIn(f"https://github.com/JING-XINXING/{name}", HTML)
                self.assertIn(f'repo: "{name}"', DATA)

    def test_pages_files(self) -> None:
        self.assertTrue((ROOT / ".nojekyll").exists())
        self.assertTrue((ROOT / "404.html").exists())
        self.assertTrue((ROOT / "assets" / "favicon.svg").exists())
        self.assertTrue((ROOT / "css" / "site.css").exists())

    def test_responsive_css(self) -> None:
        self.assertIn("@media (max-width: 860px)", CSS)
        self.assertIn("@media (max-width: 520px)", CSS)
        self.assertIn("prefers-reduced-motion", CSS)

    def test_js_uses_dom_api(self) -> None:
        self.assertNotIn(".innerHTML", JS)
        self.assertIn("createElement", JS)
        self.assertIn("renderCards", JS)


if __name__ == "__main__":
    unittest.main()
