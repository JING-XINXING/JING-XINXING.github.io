# JINGXINXING · Bioinformatics × AI

JINGXINXING生物信息学工程师的 GitHub 个人简历页。把 12 个原创 AI 项目画成基因组浏览器上的位点（`chr.work:01–12`）。

**在线**：https://jing-xinxing.github.io/  
**仓库**：https://github.com/JING-XINXING/JING-XINXING.github.io  
**GitHub**：https://github.com/JING-XINXING

默认日光灯箱亮色主题；右上角可切夜间（NIGHT）与中/英。

## 项目位点

| ID | 仓库 | 领域 |
| --- | --- | --- |
| SIG | [SmartInsightGlobal](https://github.com/JING-XINXING/SmartInsightGlobal) | 情报与预警 |
| LIT | [LiteratureCat](https://github.com/JING-XINXING/LiteratureCat) | 研究与知识 |
| SMA | [starmedia-ai](https://github.com/JING-XINXING/starmedia-ai) | 创作与工具 |
| OQA | [OneQMultiA](https://github.com/JING-XINXING/OneQMultiA) | 创作与工具 |
| FCP | [FilesComparison](https://github.com/JING-XINXING/FilesComparison) | 创作与工具 |
| 4DG | [4-DigitNumberGame](https://github.com/JING-XINXING/4-DigitNumberGame) | 社交与游戏 |
| GFS | [GFSMTDS](https://github.com/JING-XINXING/GFSMTDS) | 市场与数据 |
| LDS | [LDSMTASearching](https://github.com/JING-XINXING/LDSMTASearching) | 研究与知识 |
| HAL | [HumanAllies](https://github.com/JING-XINXING/HumanAllies) | 社交与游戏 |
| HPC | [HPCAPS](https://github.com/JING-XINXING/HPCAPS) | 市场与数据 |
| GND | [GNDMEWSystem](https://github.com/JING-XINXING/GNDMEWSystem) | 情报与预警 |
| BIO | [BioJING](https://github.com/JING-XINXING/BioJING) | 研究与知识 |

## 本地预览

静态站，无需构建。端口 **52847**（避开 3000 / 8000）。

```bash
git clone https://github.com/JING-XINXING/JING-XINXING.github.io.git
cd JING-XINXING.github.io
./start.sh
```

打开 http://127.0.0.1:52847/

## 测试

不启动浏览器，只检查 HTML / CSS / JS 结构：

```bash
python3 test/test_resume.py
```

覆盖：身份信息、12 个项目链接、卡片数量、响应式与 `prefers-reduced-motion`、默认亮色主题、DOM API（无 `innerHTML`）。

## 目录

```
index.html      简历页（项目卡片写在 HTML 里，无 JS 也可读）
404.html        未映射坐标
css/site.css    亮色默认 + 夜间变量
js/projects.js  12 个位点数据
js/site.js      峰图画布、轨道、筛选、中英、主题
assets/         favicon
test/           静态结构测试
start.sh        本地 http.server
.nojekyll       GitHub Pages 跳过 Jekyll
```

GitHub Pages 从 `main` 根目录发布。
