/**
 * 简历页项目数据：12 个 GitHub 仓库，作为基因组浏览器上的基因位点。
 * 文案来自各仓库 README / description，按领域归到 5 条染色体轨道。
 */
(function (global) {
  "use strict";

  /** @typedef {"intel"|"research"|"markets"|"tools"|"society"} DomainId */

  /** @type {Array<{
   *   id: string,
   *   repo: string,
   *   nameZh: string,
   *   nameEn: string,
   *   locus: string,
   *   domain: DomainId,
   *   language: string,
   *   stars: number,
   *   forks: number,
   *   stack: string[],
   *   status: string,
   *   descZh: string,
   *   descEn: string,
   *   url: string
   * }>} */
  const PROJECTS = [
    {
      id: "SIG",
      repo: "SmartInsightGlobal",
      nameZh: "智察全球",
      nameEn: "Global intelligence analysis",
      locus: "chr.intel:01",
      domain: "intel",
      language: "Python",
      stars: 22,
      forks: 6,
      stack: ["FastAPI", "Next.js", "PostgreSQL", "Celery", "LLM"],
      status: "v1.5",
      descZh:
        "聚合 17+ 国际媒体 RSS，用国产多模态大模型做情感、实体、关系与趋势分析，输出全球资讯报告与热点地图。",
      descEn:
        "Ingests 17+ international news feeds and runs domestic multimodal LLMs for sentiment, NER, relations, and trend reports with a global hotspot map.",
      url: "https://github.com/JING-XINXING/SmartInsightGlobal",
    },
    {
      id: "LIT",
      repo: "LiteratureCat",
      nameZh: "文献猫",
      nameEn: "Literature search & analysis",
      locus: "chr.research:02",
      domain: "research",
      language: "Python",
      stars: 0,
      forks: 0,
      stack: ["Python", "FAISS", "WebSocket", "arXiv", "PubMed"],
      status: "v1.3",
      descZh:
        "面向生信研究者的跨平台文献工具：同时搜 arXiv / PubMed / Semantic Scholar / bioRxiv / medRxiv，并发下载、语义检索、批量分析与报告导出。",
      descEn:
        "Cross-platform literature tool for bioinformatics: multi-database search, concurrent PDF download, semantic retrieval, batch analysis, and report export.",
      url: "https://github.com/JING-XINXING/LiteratureCat",
    },
    {
      id: "SMA",
      repo: "starmedia-ai",
      nameZh: "星媒 AI",
      nameEn: "Creator studio",
      locus: "chr.tools:03",
      domain: "tools",
      language: "TypeScript",
      stars: 0,
      forks: 0,
      stack: ["Next.js", "Prisma", "SQLite", "TTS", "Remotion"],
      status: "active",
      descZh:
        "自媒体创作与发布助手：大模型生成文章 / 脚本 / 标题，支持 TTS 配音、素材管理与多平台发布。",
      descEn:
        "Creator assistant that drafts posts, scripts, and titles with LLMs, plus TTS, asset management, and multi-platform publishing.",
      url: "https://github.com/JING-XINXING/starmedia-ai",
    },
    {
      id: "OQA",
      repo: "OneQMultiA",
      nameZh: "一问多答",
      nameEn: "One question, many models",
      locus: "chr.tools:04",
      domain: "tools",
      language: "Python",
      stars: 0,
      forks: 0,
      stack: ["FastAPI", "Playwright", "Streamlit", "React"],
      status: "desktop",
      descZh:
        "把同一问题并发发到多个 AI 网页端，聚合回答并支持导出 / 分享。提供 macOS / Windows 安装包。",
      descEn:
        "Fans one question out to multiple AI web clients in parallel, aggregates answers, and ships macOS / Windows installers.",
      url: "https://github.com/JING-XINXING/OneQMultiA",
    },
    {
      id: "FCP",
      repo: "FilesComparison",
      nameZh: "文档对比",
      nameEn: "Multi-format diff",
      locus: "chr.tools:05",
      domain: "tools",
      language: "Python",
      stars: 0,
      forks: 0,
      stack: ["FastAPI", "React", "PyMuPDF", "diff-match-patch"],
      status: "stable",
      descZh:
        "Word / PDF / Markdown / TXT / TSV 版本对比：文本、表格、图片、公式分别出 diff，并给出总体相似度。",
      descEn:
        "Diffs Word, PDF, Markdown, TXT, and TSV on text, tables, images, and formulas, then reports an overall similarity score.",
      url: "https://github.com/JING-XINXING/FilesComparison",
    },
    {
      id: "4DG",
      repo: "4-DigitNumberGame",
      nameZh: "密语四位",
      nameEn: "1A2B duel",
      locus: "chr.society:06",
      domain: "society",
      language: "TypeScript",
      stars: 0,
      forks: 0,
      stack: ["FastAPI", "React", "Vite", "SQLite"],
      status: "game",
      descZh:
        "双人同屏四位数字密语对战（1A2B）：回合倒计时、积分排行、侦探推理馆风格界面。",
      descEn:
        "Two-player same-screen 1A2B number duel with turn timers, a scoreboard, and a detective-bureau interface.",
      url: "https://github.com/JING-XINXING/4-DigitNumberGame",
    },
    {
      id: "GFS",
      repo: "GFSMTDS",
      nameZh: "全球证券数据",
      nameEn: "Market data system",
      locus: "chr.markets:07",
      domain: "markets",
      language: "Python",
      stars: 0,
      forks: 0,
      stack: ["FastAPI", "React", "TimescaleDB", "Celery", "Tushare"],
      status: "platform",
      descZh:
        "全球金融证券市场交易数据采集、存储、分析与可视化；可选接入大模型生成分析报告。",
      descEn:
        "Collects, stores, analyzes, and visualizes securities market data, with optional LLM-written research notes.",
      url: "https://github.com/JING-XINXING/GFSMTDS",
    },
    {
      id: "LDS",
      repo: "LDSMTASearching",
      nameZh: "六类资源检索",
      nameEn: "AI resource search",
      locus: "chr.research:08",
      domain: "research",
      language: "Julia",
      stars: 0,
      forks: 0,
      stack: ["Julia", "React", "Vite", "HTTP.jl"],
      status: "v1",
      descZh:
        "统一检索 LLMs / Docs / Skills / MCPs / Tools / Agents 六类开源 AI 资源，带过滤与统计可视化。",
      descEn:
        "Unified search over LLMs, Docs, Skills, MCPs, Tools, and Agents, with filters and stats.",
      url: "https://github.com/JING-XINXING/LDSMTASearching",
    },
    {
      id: "HAL",
      repo: "HumanAllies",
      nameZh: "月老",
      nameEn: "Decentralized matching",
      locus: "chr.society:09",
      domain: "society",
      language: "TypeScript",
      stars: 0,
      forks: 0,
      stack: ["React", "GunDB", "SEA", "Vite"],
      status: "mvp",
      descZh:
        "去中心化灵魂匹配社交：GunDB P2P 完成身份、公开档案、匹配发现与公共聊天，私钥即身份。",
      descEn:
        "Decentralized soul-matching social MVP on GunDB: identity, public profiles, discovery, and chat, with the private key as identity.",
      url: "https://github.com/JING-XINXING/HumanAllies",
    },
    {
      id: "HPC",
      repo: "HPCAPS",
      nameZh: "房价采集预测",
      nameEn: "Housing price system",
      locus: "chr.markets:10",
      domain: "markets",
      language: "Python",
      stars: 0,
      forks: 0,
      stack: ["FastAPI", "Vue 3", "PostgreSQL", "Celery", "ECharts"],
      status: "platform",
      descZh:
        "中国城市房价公开数据采集、ETL、特征工程与多模型预测，提供 API 与可视化仪表盘。",
      descEn:
        "Collects Chinese city housing-price public data, runs ETL and multi-model forecasts, and serves an API plus dashboard.",
      url: "https://github.com/JING-XINXING/HPCAPS",
    },
    {
      id: "GND",
      repo: "GNDMEWSystem",
      nameZh: "灾害监测预警",
      nameEn: "Disaster early warning",
      locus: "chr.intel:11",
      domain: "intel",
      language: "Docs",
      stars: 0,
      forks: 0,
      stack: ["Architecture", "OpenAPI", "Kubernetes", "AI"],
      status: "design",
      descZh:
        "全球自然灾害监测与预警：整合 USGS / NOAA / JTWC / ESA 等多源数据的云原生 AI 平台（当前为架构与产品文档）。",
      descEn:
        "Cloud-native, AI-augmented global disaster monitoring and early warning (architecture and product docs; USGS / NOAA / JTWC / ESA sources).",
      url: "https://github.com/JING-XINXING/GNDMEWSystem",
    },
    {
      id: "BIO",
      repo: "BioJING",
      nameZh: "生信硬核科普",
      nameEn: "Bioinformatics essays",
      locus: "chr.research:12",
      domain: "research",
      language: "TypeScript",
      stars: 0,
      forks: 0,
      stack: ["Next.js", "Prisma", "Markdown", "Mermaid"],
      status: "site",
      descZh:
        "生物信息学系统化教程网站：52 篇硬核科普、系列专题、评论、资源下载与管理后台。",
      descEn:
        "Hardcore bioinformatics tutorial site: 52 essays, series, comments, downloads, and an admin console.",
      url: "https://github.com/JING-XINXING/BioJING",
    },
  ];

  /** 染色体轨道：决定基因组浏览器上的条带颜色与筛选标签 */
  const DOMAINS = {
    intel: { zh: "情报与预警", en: "Intelligence", base: "A" },
    research: { zh: "研究与知识", en: "Research", base: "T" },
    markets: { zh: "市场与数据", en: "Markets", base: "C" },
    tools: { zh: "创作与工具", en: "Tools", base: "G" },
    society: { zh: "社交与游戏", en: "Society", base: "N" },
  };

  global.JX_PROJECTS = PROJECTS;
  global.JX_DOMAINS = DOMAINS;
})(typeof window !== "undefined" ? window : globalThis);
