(function (root) {
  'use strict';

  const PROFILE = {
    name: 'Mohammad Abdou Daleen',
    shortName: 'Mohammad Daleen',
    handle: 'mohammad',
    host: 'moe',
    headline: 'Computer Science Graduate · Full-Stack Developer & AI Enthusiast',
    location: 'Riyadh, Saudi Arabia',
    emails: {
      personal: 'mohammaddalien2003@gmail.com',
      work: 'mdillmann@axadvisory.com'
    },
    links: {
      github: 'https://github.com/MohammadDaleen',
      linkedin: 'https://linkedin.com/in/mohammad-daleen-b43799285',
      portfolio: 'https://moe.is-a.dev'
    },
    branch: 'deploy/pages'
  };

  // Token helper: [kind, text, optionalHref]
  // Kinds: plain, kw, type, fn, str, num, cmt, prop, var, op, punct, heading, bold, link, file
  function t(kind, text, href) {
    return href ? [kind, text, href] : [kind, text];
  }

  function tokensToPlain(lines) {
    return lines.map(function (line) {
      return line.map(function (tok) { return tok[1]; }).join('');
    });
  }

  // 1. README.md (Markdown)
  const readmeLines = [
    [t('heading', '# Mohammad Abdou Daleen')],
    [],
    [t('cmt', '> '), t('bold', 'Computer Science Graduate · Full-Stack Developer & AI Enthusiast')],
    [t('cmt', '> '), t('plain', 'Based in '), t('str', 'Riyadh, Saudi Arabia'), t('plain', ' · '), t('link', 'https://moe.is-a.dev', 'https://moe.is-a.dev')],
    [],
    [t('heading', '## About')],
    [t('plain', 'Full-stack software engineer and Computer Science graduate from '), t('bold', 'Arab Open University'), t('plain', ' ('), t('num', '3.81 / 4.00'), t('plain', ' GPA, '), t('num', '131'), t('plain', ' credits).')],
    [t('plain', 'Currently building enterprise RAG pipelines, real-time voice/agentic AI platforms, and cross-platform web & desktop')],
    [t('plain', 'systems as a full-time '), t('bold', 'Developer - Delivery'), t('plain', ' at '), t('bold', 'AX Advisory Group, Inc.'), t('plain', ' (interned '), t('num', '06/2024 – 10/2024'), t('plain', ', full-time '), t('num', '10/2024 – Present'), t('plain', ').')],
    [],
    [t('heading', '## Workspace Files')],
    [t('op', '- '), t('file', 'experience.ts', 'experience.ts'), t('plain', '  — Professional experience (AX Advisory Group, SPARK, leadership & clubs)')],
    [t('op', '- '), t('file', 'skills.yaml', 'skills.yaml'), t('plain', '    — Engineering capabilities, concrete tools, spoken languages & hobbies')],
    [t('op', '- '), t('file', 'projects.py', 'projects.py'), t('plain', '    — 8 live *.moe.is-a.dev web apps + SPARK enterprise RAG summary')],
    [t('op', '- '), t('file', 'education.sql', 'education.sql'), t('plain', '  — B.Sc. Computer Science, High School & verified certifications')],
    [t('op', '- '), t('file', 'profile.png', 'profile.png'), t('plain', '    — Portrait preview')],
    [],
    [t('heading', '## Contact & Profiles')],
    [t('op', '- '), t('prop', 'Personal Email'), t('punct', ': '), t('link', 'mohammaddalien2003@gmail.com', 'mailto:mohammaddalien2003@gmail.com')],
    [t('op', '- '), t('prop', 'Work Email'), t('punct', ':     '), t('link', 'mdillmann@axadvisory.com', 'mailto:mdillmann@axadvisory.com')],
    [t('op', '- '), t('prop', 'GitHub'), t('punct', ':         '), t('link', 'https://github.com/MohammadDaleen', 'https://github.com/MohammadDaleen')],
    [t('op', '- '), t('prop', 'LinkedIn'), t('punct', ':       '), t('link', 'https://linkedin.com/in/mohammad-daleen-b43799285', 'https://linkedin.com/in/mohammad-daleen-b43799285')],
    [t('op', '- '), t('prop', 'Location'), t('punct', ':       '), t('plain', 'Riyadh, Saudi Arabia')],
    [],
    [t('heading', '## Quick Terminal Guide')],
    [t('cmt', 'Try commands in the simulated bash panel below: ')],
    [t('str', '`help`'), t('plain', ', '), t('str', '`ls -la`'), t('plain', ', '), t('str', '`cat projects.py`'), t('plain', ', '), t('str', '`grep -i rag experience.ts`'), t('plain', ', '), t('str', '`neofetch`'), t('plain', ', '), t('str', '`git log`'), t('plain', ', '), t('str', '`sudo hire-me`')]
  ];

  // 2. experience.ts (TypeScript)
  const experienceLines = [
    [t('cmt', '// Professional experience & university leadership (confidentiality-safe summary)')],
    [],
    [t('kw', 'export interface '), t('type', 'Role'), t('punct', ' {')],
    [t('plain', '  '), t('prop', 'title'), t('punct', ': '), t('type', 'string'), t('punct', ';')],
    [t('plain', '  '), t('prop', 'type'), t('punct', ': '), t('str', "'Full-Time'"), t('op', ' | '), t('str', "'Internship (4 months)'"), t('punct', ';')],
    [t('plain', '  '), t('prop', 'period'), t('punct', ': '), t('type', 'string'), t('punct', ';')],
    [t('punct', '}')],
    [],
    [t('kw', 'export interface '), t('type', 'WorkHighlight'), t('punct', ' {')],
    [t('plain', '  '), t('prop', 'area'), t('punct', ': '), t('type', 'string'), t('punct', ';')],
    [t('plain', '  '), t('prop', 'summary'), t('punct', ': '), t('type', 'string'), t('punct', ';')],
    [t('plain', '  '), t('prop', 'stack'), t('punct', ': '), t('type', 'string'), t('punct', '[];')],
    [t('punct', '}')],
    [],
    [t('kw', 'export const '), t('var', 'axAdvisoryGroup'), t('punct', ' = {')],
    [t('plain', '  '), t('prop', 'company'), t('punct', ': '), t('str', "'AX Advisory Group, Inc.'"), t('punct', ',')],
    [t('plain', '  '), t('prop', 'location'), t('punct', ': '), t('str', "'Dallas, USA / Remote'"), t('punct', ',')],
    [t('plain', '  '), t('prop', 'roles'), t('punct', ': [')],
    [t('plain', '    { '), t('prop', 'title'), t('punct', ': '), t('str', "'Developer - Delivery'"), t('punct', ', '), t('prop', 'type'), t('punct', ': '), t('str', "'Full-Time'"), t('punct', ', '), t('prop', 'period'), t('punct', ': '), t('str', "'10/2024 – Present'"), t('punct', ' },')],
    [t('plain', '    { '), t('prop', 'title'), t('punct', ': '), t('str', "'Software Engineering Intern'"), t('punct', ', '), t('prop', 'type'), t('punct', ': '), t('str', "'Internship (4 months)'"), t('punct', ', '), t('prop', 'period'), t('punct', ': '), t('str', "'06/2024 – 10/2024'"), t('punct', ' }')],
    [t('plain', '  ],')],
    [t('plain', '  '), t('prop', 'highlights'), t('punct', ': [')],
    [t('plain', '    {')],
    [t('plain', '      '), t('prop', 'area'), t('punct', ': '), t('str', "'SPARK (Enterprise On-Premises SharePoint RAG)'"), t('punct', ',')],
    [t('plain', '      '), t('prop', 'summary'), t('punct', ': '), t('str', "'Customized a RAGFlow-based knowledge retrieval platform for on-premises SharePoint using a custom SharePoint connector, incremental delta-sync & .NET webhook ingestion pipeline, document layout parsing, GraphRAG, and MCP/agentic workflows.'"), t('punct', ',')],
    [t('plain', '      '), t('prop', 'stack'), t('punct', ': ['), t('str', "'RAGFlow'"), t('punct', ', '), t('str', "'Python'"), t('punct', ', '), t('str', "'.NET/C#'"), t('punct', ', '), t('str', "'SharePoint'"), t('punct', ', '), t('str', "'GraphRAG'"), t('punct', ', '), t('str', "'MCP'"), t('punct', ', '), t('str', "'Docker'"), t('punct', ']')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '      '), t('prop', 'area'), t('punct', ': '), t('str', "'Real-Time Voice & Agentic AI Platform'"), t('punct', ',')],
    [t('plain', '      '), t('prop', 'summary'), t('punct', ': '), t('str', "'Built full-stack features across Django, FastAPI, and React/TypeScript integrating real-time speech-to-speech Web Audio streams, agentic SDKs, and automated E2E/unit testing.'"), t('punct', ',')],
    [t('plain', '      '), t('prop', 'stack'), t('punct', ': ['), t('str', "'Django'"), t('punct', ', '), t('str', "'FastAPI'"), t('punct', ', '), t('str', "'React'"), t('punct', ', '), t('str', "'TypeScript'"), t('punct', ', '), t('str', "'Web Audio'"), t('punct', ', '), t('str', "'Playwright'"), t('punct', ', '), t('str', "'Vitest'"), t('punct', ']')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '      '), t('prop', 'area'), t('punct', ': '), t('str', "'Cross-Platform Assessment & LMS Suite'"), t('punct', ',')],
    [t('plain', '      '), t('prop', 'summary'), t('punct', ': '), t('str', "'Engineered offline-capable Electron + React + TypeScript desktop apps (SQLite, SignalR, MSAL), .NET/C# Azure Functions & Dataverse plugins, PowerApps PCF controls (Fluent UI), and Azure Pipelines CI/CD.'"), t('punct', ',')],
    [t('plain', '      '), t('prop', 'stack'), t('punct', ': ['), t('str', "'Electron'"), t('punct', ', '), t('str', "'SQLite'"), t('punct', ', '), t('str', "'SignalR'"), t('punct', ', '), t('str', "'MSAL'"), t('punct', ', '), t('str', "'Azure Functions'"), t('punct', ', '), t('str', "'PCF / Fluent UI'"), t('punct', ', '), t('str', "'Azure Pipelines'"), t('punct', ']')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '      '), t('prop', 'area'), t('punct', ': '), t('str', "'AI-Native Engineering Workflow'"), t('punct', ',')],
    [t('plain', '      '), t('prop', 'summary'), t('punct', ': '), t('str', "'Daily use of agentic coding tools and AI development environments (e.g., Claude Code, Google Antigravity) for architecture planning, multi-file delivery, debugging, and verification.'"), t('punct', ',')],
    [t('plain', '      '), t('prop', 'stack'), t('punct', ': ['), t('str', "'Claude Code'"), t('punct', ', '), t('str', "'Google Antigravity'"), t('punct', ', '), t('str', "'GitHub Copilot'"), t('punct', ']')],
    [t('plain', '    }')],
    [t('plain', '  ]')],
    [t('punct', '} '), t('kw', 'as const'), t('punct', ';')],
    [],
    [t('kw', 'export const '), t('var', 'universityLeadership'), t('punct', ' = [')],
    [t('plain', '  { '), t('prop', 'org'), t('punct', ': '), t('str', "'AI Club — Arab Open University'"), t('punct', ', '), t('prop', 'role'), t('punct', ': '), t('str', "'Developer'"), t('punct', ', '), t('prop', 'period'), t('punct', ': '), t('str', "'09/2023 – 06/2025'"), t('punct', ' },')],
    [t('plain', '  { '), t('prop', 'org'), t('punct', ': '), t('str', "'Computer Club — Arab Open University'"), t('punct', ', '), t('prop', 'role'), t('punct', ': '), t('str', "'Member'"), t('punct', ', '), t('prop', 'period'), t('punct', ': '), t('str', "'12/2022 – 06/2025'"), t('punct', ' }')],
    [t('punct', '] '), t('kw', 'as const'), t('punct', ';')]
  ];

  // 3. skills.yaml (YAML)
  const skillsLines = [
    [t('cmt', '# Core engineering capabilities (capability-first) with concrete examples')],
    [],
    [t('prop', 'capabilities'), t('punct', ':')],
    [t('plain', '  '), t('op', '- '), t('prop', 'domain'), t('punct', ': '), t('str', 'Full-Stack Web & Desktop Engineering')],
    [t('plain', '    '), t('prop', 'capability'), t('punct', ': '), t('plain', 'Designing and shipping end-to-end web applications, REST/RPC APIs, relational/local data stores, and offline-capable desktop clients.')],
    [t('plain', '    '), t('prop', 'examples'), t('punct', ': ['), t('str', 'Python'), t('punct', ', '), t('str', 'Django'), t('punct', ', '), t('str', 'Flask'), t('punct', ', '), t('str', 'FastAPI'), t('punct', ', '), t('str', 'TypeScript'), t('punct', ', '), t('str', 'JavaScript'), t('punct', ', '), t('str', 'React'), t('punct', ', '), t('str', 'Electron'), t('punct', ', '), t('str', '.NET/C#'), t('punct', ', '), t('str', 'SQL/PostgreSQL/SQLite'), t('punct', ', '), t('str', 'HTML/CSS'), t('punct', ', '), t('str', 'Tailwind CSS'), t('punct', ']')],
    [],
    [t('plain', '  '), t('op', '- '), t('prop', 'domain'), t('punct', ': '), t('str', 'AI, Machine Learning & RAG Systems')],
    [t('plain', '    '), t('prop', 'capability'), t('punct', ': '), t('plain', 'Building retrieval-augmented generation pipelines, document parsing & incremental ingestion workflows, real-time voice/speech interfaces, and agentic reasoning systems.')],
    [t('plain', '    '), t('prop', 'examples'), t('punct', ': ['), t('str', 'RAGFlow'), t('punct', ', '), t('str', 'GraphRAG'), t('punct', ', '), t('str', 'MCP'), t('punct', ', '), t('str', 'OpenAI Realtime & Agents SDK'), t('punct', ', '), t('str', 'Hugging Face'), t('punct', ', '), t('str', 'PyTorch/TensorFlow/Keras'), t('punct', ', '), t('str', 'Gradio'), t('punct', ']')],
    [],
    [t('plain', '  '), t('op', '- '), t('prop', 'domain'), t('punct', ': '), t('str', 'Agentic & AI-Native Development Tooling')],
    [t('plain', '    '), t('prop', 'capability'), t('punct', ': '), t('plain', 'Using AI coding agents and agentic IDE workflows for architecture planning, multi-file implementation, debugging, and verification.')],
    [t('plain', '    '), t('prop', 'examples'), t('punct', ': ['), t('str', 'Claude Code'), t('punct', ', '), t('str', 'Google Antigravity'), t('punct', ', '), t('str', 'GitHub Copilot'), t('punct', ']')],
    [],
    [t('plain', '  '), t('op', '- '), t('prop', 'domain'), t('punct', ': '), t('str', 'Enterprise Integration & Low-Code Platforms')],
    [t('plain', '    '), t('prop', 'capability'), t('punct', ': '), t('plain', 'Connecting on-premises enterprise repositories, extending Dynamics 365/Dataverse, and building custom business UI components.')],
    [t('plain', '    '), t('prop', 'examples'), t('punct', ': ['), t('str', 'SharePoint REST & delta-sync integrations'), t('punct', ', '), t('str', 'Power Platform / PCF Controls'), t('punct', ', '), t('str', 'Fluent UI'), t('punct', ', '), t('str', 'Azure Functions'), t('punct', ', '), t('str', 'MSAL'), t('punct', ', '), t('str', 'SignalR'), t('punct', ']')],
    [],
    [t('plain', '  '), t('op', '- '), t('prop', 'domain'), t('punct', ': '), t('str', 'Cloud, Containers & Developer Tooling')],
    [t('plain', '    '), t('prop', 'capability'), t('punct', ': '), t('plain', 'Packaging, automating CI/CD, and deploying full-stack applications across cloud and containerized environments.')],
    [t('plain', '    '), t('prop', 'examples'), t('punct', ': ['), t('str', 'Git/GitHub'), t('punct', ', '), t('str', 'Docker'), t('punct', ', '), t('str', 'Azure Pipelines'), t('punct', ', '), t('str', 'Cloudflare Pages'), t('punct', ', '), t('str', 'Vercel'), t('punct', ', '), t('str', 'Render'), t('punct', ', '), t('str', 'Neon Postgres'), t('punct', ', '), t('str', 'Playwright'), t('punct', ', '), t('str', 'Vitest/pytest'), t('punct', ', '), t('str', 'Linux/Bash'), t('punct', ']')],
    [],
    [t('prop', 'spoken_languages'), t('punct', ':')],
    [t('plain', '  '), t('prop', 'arabic'), t('punct', ': '), t('str', 'Native')],
    [t('plain', '  '), t('prop', 'english'), t('punct', ': '), t('str', 'Fluent')],
    [],
    [t('prop', 'hobbies'), t('punct', ':')],
    [t('plain', '  '), t('op', '- '), t('str', 'Building software')],
    [t('plain', '  '), t('op', '- '), t('str', 'Volleyball')]
  ];

  // 4. projects.py (Python)
  const projectsLines = [
    [t('kw', 'from '), t('type', 'dataclasses'), t('kw', ' import '), t('type', 'dataclass')],
    [t('kw', 'from '), t('type', 'typing'), t('kw', ' import '), t('type', 'Optional')],
    [],
    [t('fn', '@dataclass'), t('punct', '('), t('prop', 'frozen'), t('op', '='), t('kw', 'True'), t('punct', ')')],
    [t('kw', 'class '), t('type', 'Project'), t('punct', ':')],
    [t('plain', '    '), t('prop', 'name'), t('punct', ': '), t('type', 'str')],
    [t('plain', '    '), t('prop', 'summary'), t('punct', ': '), t('type', 'str')],
    [t('plain', '    '), t('prop', 'url'), t('punct', ': '), t('type', 'Optional'), t('punct', '['), t('type', 'str'), t('punct', '] '), t('op', '='), t('plain', ' '), t('kw', 'None')],
    [],
    [t('cmt', '# 8 Live Personal & Academic Web Applications (*.moe.is-a.dev)')],
    [t('var', 'LIVE_PROJECTS'), t('op', ' = '), t('punct', '[')],
    [t('plain', '    '), t('type', 'Project'), t('punct', '('), t('str', '"Broom"'), t('punct', ', '), t('str', '"Device care & repair services platform"'), t('punct', ', '), t('str', '"'), t('link', 'https://broom.moe.is-a.dev', 'https://broom.moe.is-a.dev'), t('str', '"'), t('punct', '),')],
    [t('plain', '    '), t('type', 'Project'), t('punct', '('), t('str', '"Search"'), t('punct', ', '), t('str', '"Clean Google-style search interface"'), t('punct', ', '), t('str', '"'), t('link', 'https://search.moe.is-a.dev', 'https://search.moe.is-a.dev'), t('str', '"'), t('punct', '),')],
    [t('plain', '    '), t('type', 'Project'), t('punct', '('), t('str', '"Wiki"'), t('punct', ', '), t('str', '"Markdown-powered encyclopedia"'), t('punct', ', '), t('str', '"'), t('link', 'https://wiki.moe.is-a.dev', 'https://wiki.moe.is-a.dev'), t('str', '"'), t('punct', '),')],
    [t('plain', '    '), t('type', 'Project'), t('punct', '('), t('str', '"Commerce"'), t('punct', ', '), t('str', '"Real-time auction & bidding web app"'), t('punct', ', '), t('str', '"'), t('link', 'https://auctions.moe.is-a.dev', 'https://auctions.moe.is-a.dev'), t('str', '"'), t('punct', '),')],
    [t('plain', '    '), t('type', 'Project'), t('punct', '('), t('str', '"Mail"'), t('punct', ', '), t('str', '"Single-page email client sandbox"'), t('punct', ', '), t('str', '"'), t('link', 'https://mail.moe.is-a.dev', 'https://mail.moe.is-a.dev'), t('str', '"'), t('punct', '),')],
    [t('plain', '    '), t('type', 'Project'), t('punct', '('), t('str', '"AOU Connect"'), t('punct', ', '), t('str', '"University student social network"'), t('punct', ', '), t('str', '"'), t('link', 'https://aou.moe.is-a.dev', 'https://aou.moe.is-a.dev'), t('str', '"'), t('punct', '),')],
    [t('plain', '    '), t('type', 'Project'), t('punct', '('), t('str', '"FuseDocs"'), t('punct', ', '), t('str', '"Hierarchical content authoring tool with rich-text, media, and LaTeX"'), t('punct', ', '), t('str', '"'), t('link', 'https://fusedocs.moe.is-a.dev', 'https://fusedocs.moe.is-a.dev'), t('str', '"'), t('punct', '),')],
    [t('plain', '    '), t('type', 'Project'), t('punct', '('), t('str', '"CS50AI Hub"'), t('punct', ', '), t('str', '"Interactive multi-tab showcase of 12 Harvard CS50AI projects"'), t('punct', ', '), t('str', '"'), t('link', 'https://ai.moe.is-a.dev', 'https://ai.moe.is-a.dev'), t('str', '"'), t('punct', '),')],
    [t('punct', ']')],
    [],
    [t('cmt', '# Enterprise Work (AX Advisory Group — architectural summary only, no public URL)')],
    [t('var', 'ENTERPRISE_PROJECTS'), t('op', ' = '), t('punct', '[')],
    [t('plain', '    '), t('type', 'Project'), t('punct', '(')],
    [t('plain', '        '), t('prop', 'name'), t('op', '='), t('str', '"SPARK (AX Advisory Group)"'), t('punct', ',')],
    [t('plain', '        '), t('prop', 'summary'), t('op', '='), t('str', '"Enterprise on-premises SharePoint RAG customization on RAGFlow (custom connector, delta-sync & .NET webhooks, GraphRAG, MCP)"'), t('punct', ',')],
    [t('plain', '        '), t('prop', 'url'), t('op', '='), t('kw', 'None'), t('plain', '  '), t('cmt', '# internal / confidential')],
    [t('plain', '    )')],
    [t('punct', ']')]
  ];

  // 5. education.sql (SQL)
  const educationLines = [
    [t('cmt', '-- Academic Degrees & Verified Certifications')],
    [],
    [t('kw', 'CREATE TABLE '), t('type', 'education'), t('punct', ' (')],
    [t('plain', '    '), t('prop', 'institution'), t('plain', ' '), t('type', 'TEXT'), t('punct', ',')],
    [t('plain', '    '), t('prop', 'credential'), t('plain', '  '), t('type', 'TEXT'), t('punct', ',')],
    [t('plain', '    '), t('prop', 'period'), t('plain', '      '), t('type', 'TEXT'), t('punct', ',')],
    [t('plain', '    '), t('prop', 'outcome'), t('plain', '     '), t('type', 'TEXT')],
    [t('punct', ');')],
    [],
    [t('kw', 'INSERT INTO '), t('type', 'education'), t('plain', ' '), t('kw', 'VALUES'),
    ],
    [t('plain', '    ('), t('str', "'Arab Open University (Saudi Arabia Branch)'"), t('punct', ', '), t('str', "'B.Sc. in Computer Science (Faculty of Computer Studies)'"), t('punct', ', '), t('str', "'08/2021 – 06/2025'"), t('punct', ', '), t('str', "'Graduated · Cumulative GPA: 3.81 / 4.00 (131 credits)'"), t('punct', '),')],
    [t('plain', '    ('), t('str', "'Prince Mohammed bin Saud Al-Kabeer High School'"), t('punct', ', '), t('str', "'High School (Scientific Track)'"), t('punct', ', '), t('str', "'09/2018 – 06/2021'"), t('punct', ', '), t('str', "'Graduated · 99.78%'"), t('punct', ');')],
    [],
    [t('kw', 'CREATE TABLE '), t('type', 'certificates'), t('punct', ' (')],
    [t('plain', '    '), t('prop', 'title'), t('plain', '    '), t('type', 'TEXT'), t('punct', ',')],
    [t('plain', '    '), t('prop', 'issuer'), t('plain', '   '), t('type', 'TEXT'), t('punct', ',')],
    [t('plain', '    '), t('prop', 'details'), t('plain', '  '), t('type', 'TEXT'), t('punct', ',')],
    [t('plain', '    '), t('prop', 'verify_url'), t('plain', ' '), t('type', 'TEXT')],
    [t('punct', ');')],
    [],
    [t('kw', 'INSERT INTO '), t('type', 'certificates'), t('plain', ' '), t('kw', 'VALUES')],
    [t('plain', '    ('), t('str', "'CS50AI (2026)'"), t('punct', ', '), t('str', "'HarvardX'"), t('punct', ', '), t('str', "\"CS50's Introduction to Artificial Intelligence with Python\""), t('punct', ', '), t('str', "'"), t('link', 'https://cs50.harvard.edu/certificates/b8a90b45-795d-4b8f-9280-09372ef19728', 'https://cs50.harvard.edu/certificates/b8a90b45-795d-4b8f-9280-09372ef19728'), t('str', "'"), t('punct', '),')],
    [t('plain', '    ('), t('str', "'CS50W (2026)'"), t('punct', ', '), t('str', "'HarvardX'"), t('punct', ', '), t('str', "\"CS50's Web Programming with Python and JavaScript\""), t('punct', ', '), t('str', "'"), t('link', 'https://cs50.harvard.edu/certificates/2e0c0048-ae43-4d11-a9c1-bd21c38c91a5', 'https://cs50.harvard.edu/certificates/2e0c0048-ae43-4d11-a9c1-bd21c38c91a5'), t('str', "'"), t('punct', '),')],
    [t('plain', '    ('), t('str', "'CS50x (2022)'"), t('punct', ', '), t('str', "'HarvardX'"), t('punct', ', '), t('str', "\"CS50's Introduction to Computer Science\""), t('punct', ', '), t('str', "'"), t('link', 'https://cs50.harvard.edu/certificates/2b7e2e2f-398a-4945-9944-f7ee59d0bc77', 'https://cs50.harvard.edu/certificates/2b7e2e2f-398a-4945-9944-f7ee59d0bc77'), t('str', "'"), t('punct', '),')],
    [t('plain', '    ('), t('str', "'Hugging Face Audio Course'"), t('punct', ', '), t('str', "'Hugging Face'"), t('punct', ', '), t('str', "'Completed curriculum (certificate unavailable due to platform certificate service outage)'"), t('punct', ', '), t('kw', 'NULL'), t('punct', '),')],
    [t('plain', '    ('), t('str', "'McKinsey Forward Program'"), t('punct', ', '), t('str', "'McKinsey & Company'"), t('punct', ', '), t('str', "'Completed 30/07/2024'"), t('punct', ', '), t('kw', 'NULL'), t('punct', '),')],
    [t('plain', '    ('), t('str', "'Microsoft Certified: Power Platform Fundamentals (PL-900)'"), t('punct', ', '), t('str', "'Microsoft'"), t('punct', ', '), t('str', "'Score 907 / 1000'"), t('punct', ', '), t('kw', 'NULL'), t('punct', '),')],
    [t('plain', '    ('), t('str', "'Microsoft Hour of Code (2020)'"), t('punct', ', '), t('str', "'Microsoft'"), t('punct', ', '), t('str', "'Certificate of Completion'"), t('punct', ', '), t('kw', 'NULL'), t('punct', ');')]
  ];

  // Hidden dotfiles for `ls -a` / `cat`
  const bashrcPlain = [
    '# ~/.bashrc — Mohammad Daleen Portfolio Shell',
    'export PS1="mohammad@moe:~/portfolio$ "',
    'export EDITOR="code --wait"',
    'alias ll="ls -la"',
    'alias open-all="code ."',
    'alias hire="sudo hire-me"'
  ];

  const gitconfigPlain = [
    '[user]',
    '    name = Mohammad Abdou Daleen',
    '    email = mohammaddalien2003@gmail.com',
    '[core]',
    '    editor = code --wait',
    '    autocrlf = input',
    '[init]',
    '    defaultBranch = deploy/pages',
    '[portfolio]',
    '    website = https://moe.is-a.dev',
    '    github = https://github.com/MohammadDaleen'
  ];

  function buildFile(spec) {
    const plainLines = spec.lines ? tokensToPlain(spec.lines) : (spec.plainLines || []);
    const plainText = plainLines.join('\n');
    const byteSize = spec.size !== undefined ? spec.size : plainText.length;
    return {
      name: spec.name,
      language: spec.language,
      modeLabel: spec.modeLabel,
      iconType: spec.iconType,
      type: spec.type || 'code',
      hidden: Boolean(spec.hidden),
      permissions: spec.permissions || '-rw-r--r--',
      size: byteSize,
      modified: spec.modified || '2026-12-17 16:30',
      lines: spec.lines || [],
      plainLines: plainLines,
      plainText: plainText,
      src: spec.src || null,
      caption: spec.caption || null
    };
  }

  const FILES = [
    buildFile({
      name: 'README.md',
      language: 'markdown',
      modeLabel: 'Markdown',
      iconType: 'md',
      lines: readmeLines,
      modified: '2026-12-17 16:30'
    }),
    buildFile({
      name: 'experience.ts',
      language: 'typescript',
      modeLabel: 'TypeScript',
      iconType: 'ts',
      lines: experienceLines,
      modified: '2026-12-17 16:32'
    }),
    buildFile({
      name: 'skills.yaml',
      language: 'yaml',
      modeLabel: 'YAML',
      iconType: 'yaml',
      lines: skillsLines,
      modified: '2026-12-17 16:34'
    }),
    buildFile({
      name: 'projects.py',
      language: 'python',
      modeLabel: 'Python',
      iconType: 'py',
      lines: projectsLines,
      modified: '2026-12-17 16:35'
    }),
    buildFile({
      name: 'education.sql',
      language: 'sql',
      modeLabel: 'SQL',
      iconType: 'sql',
      lines: educationLines,
      modified: '2026-12-17 16:36'
    }),
    buildFile({
      name: 'profile.png',
      language: 'image',
      modeLabel: 'PNG Image',
      iconType: 'img',
      type: 'image',
      size: 610217,
      src: './profile.png',
      caption: 'Mohammad Abdou Daleen — Riyadh, Saudi Arabia',
      plainLines: ['[Binary PNG Image: ./profile.png, 610,217 bytes — use `open profile.png` to view in Editor]'],
      modified: '2026-01-22 18:05'
    }),
    buildFile({
      name: '.bashrc',
      language: 'bash',
      modeLabel: 'Shell Script',
      iconType: 'cfg',
      hidden: true,
      plainLines: bashrcPlain,
      modified: '2026-12-17 16:00'
    }),
    buildFile({
      name: '.gitconfig',
      language: 'ini',
      modeLabel: 'Git Config',
      iconType: 'cfg',
      hidden: true,
      plainLines: gitconfigPlain,
      modified: '2026-12-17 16:00'
    })
  ];

  const FILE_MAP = {};
  FILES.forEach(function (file) {
    FILE_MAP[file.name] = file;
  });

  const VISIBLE_FILES = FILES.filter(function (f) { return !f.hidden; });

  const GIT_LOG = [
    { hash: 'a8f3d12', ref: 'HEAD -> deploy/pages', date: '2026-12-17', msg: 'feat(cv): redesign portfolio as modern VS Code Dark Modern workbench' },
    { hash: '7c4e910', ref: '', date: '2026-12-17', msg: 'feat(projects): publish 8 live apps under *.moe.is-a.dev + SPARK summary' },
    { hash: '5b12a04', ref: '', date: '2026-12-17', msg: 'docs(certs): add HarvardX CS50AI (2026) & CS50W (2026) verified links' },
    { hash: '3e89c41', ref: '', date: '2025-06-01', msg: 'chore(edu): graduated B.Sc. Computer Science @ AOU (3.81 / 4.00 GPA)' },
    { hash: '1d04f77', ref: '', date: '2024-10-01', msg: 'career(axag): promoted from Intern (4 mos) to Developer - Delivery' }
  ];

  const PING_TARGETS = {
    'moe.is-a.dev': 'https://moe.is-a.dev',
    'broom': 'https://broom.moe.is-a.dev',
    'broom.moe.is-a.dev': 'https://broom.moe.is-a.dev',
    'search': 'https://search.moe.is-a.dev',
    'search.moe.is-a.dev': 'https://search.moe.is-a.dev',
    'wiki': 'https://wiki.moe.is-a.dev',
    'wiki.moe.is-a.dev': 'https://wiki.moe.is-a.dev',
    'commerce': 'https://auctions.moe.is-a.dev',
    'auctions': 'https://auctions.moe.is-a.dev',
    'auctions.moe.is-a.dev': 'https://auctions.moe.is-a.dev',
    'mail': 'https://mail.moe.is-a.dev',
    'mail.moe.is-a.dev': 'https://mail.moe.is-a.dev',
    'aou': 'https://aou.moe.is-a.dev',
    'aou-connect': 'https://aou.moe.is-a.dev',
    'aou.moe.is-a.dev': 'https://aou.moe.is-a.dev',
    'fusedocs': 'https://fusedocs.moe.is-a.dev',
    'fusedocs.moe.is-a.dev': 'https://fusedocs.moe.is-a.dev',
    'ai': 'https://ai.moe.is-a.dev',
    'cs50ai': 'https://ai.moe.is-a.dev',
    'ai.moe.is-a.dev': 'https://ai.moe.is-a.dev',
    'spark': null
  };

  const FORTUNES = [
    'Ship clean interfaces, keep secrets out of git, and verify in the browser.',
    'RAG without incremental delta-sync is just stale search with extra tokens.',
    'GPA 3.81 / 4.00 at AOU + CS50x + CS50W + CS50AI = still learning every day.',
    'First solve the problem. Then write the TypeScript, Python, or SQL.',
    'In Riyadh or remote: clear requirements beat clever workarounds every time.'
  ];

  const API = {
    PROFILE: PROFILE,
    FILES: FILES,
    VISIBLE_FILES: VISIBLE_FILES,
    FILE_MAP: FILE_MAP,
    GIT_LOG: GIT_LOG,
    PING_TARGETS: PING_TARGETS,
    FORTUNES: FORTUNES
  };

  root.VFS = API;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
  }
})(typeof window !== 'undefined' ? window : globalThis);
