(function (root) {
  'use strict';

  const PROFILE = {
    name: 'Mohammad Abdou Daleen',
    shortName: 'Mohammad Daleen',
    handle: 'Mohammad',
    host: 'Moe',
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
    [t('heading', "# Hi, I'm Mohammad Abdou Daleen")],
    [],
    [t('cmt', '> '), t('bold', 'Computer Science Graduate · Full-Stack Developer & AI Enthusiast')],
    [t('cmt', '> '), t('plain', 'Based in '), t('str', 'Riyadh, Saudi Arabia'), t('plain', ' · '), t('link', 'https://moe.is-a.dev', 'https://moe.is-a.dev')],
    [],
    [t('heading', '## About Me')],
    [t('plain', "I'm a full-stack software developer and Computer Science graduate from")],
    [t('bold', 'Arab Open University'), t('plain', ' ('), t('num', '3.81 / 4.00'), t('plain', ' GPA, '), t('num', '131'), t('plain', ' credits).')],
    [],
    [t('plain', 'Today I work full-time as a '), t('bold', 'Developer - Delivery'), t('plain', ' at '), t('bold', 'AX Advisory Group, Inc.')],
    [t('plain', '(after interning '), t('num', '06/2024 – 10/2024'), t('plain', ', promoted '), t('num', '10/2024 – Present'), t('plain', '). I love turning')],
    [t('plain', 'complex workflows into clean, reliable web, AI, and desktop products.')],
    [],
    [t('heading', '## Explore This Portfolio')],
    [t('cmt', 'Tip: Click any file below, or switch to "Reader View" in the top-right bar.')],
    [],
    [t('op', '- '), t('file', 'experience.ts', 'experience.ts'), t('plain', '  — Career at AX Advisory Group & university clubs')],
    [t('op', '- '), t('file', 'skills.yaml', 'skills.yaml'), t('plain', '    — Capabilities, tools, spoken languages & hobbies')],
    [t('op', '- '), t('file', 'projects.py', 'projects.py'), t('plain', '    — 8 live *.moe.is-a.dev apps + 6 delivery projects')],
    [t('op', '- '), t('file', 'education.sql', 'education.sql'), t('plain', '  — B.Sc. degree, High School & 7 certifications')],
    [t('op', '- '), t('file', 'profile.png', 'profile.png'), t('plain', '    — Portrait preview')],
    [],
    [t('heading', '## Contact & Links')],
    [t('op', '- '), t('prop', 'Personal Email'), t('punct', ': '), t('link', 'mohammaddalien2003@gmail.com', 'mailto:mohammaddalien2003@gmail.com')],
    [t('op', '- '), t('prop', 'Work Email'), t('punct', ':     '), t('link', 'mdillmann@axadvisory.com', 'mailto:mdillmann@axadvisory.com')],
    [t('op', '- '), t('prop', 'GitHub'), t('punct', ':         '), t('link', 'https://github.com/MohammadDaleen', 'https://github.com/MohammadDaleen')],
    [t('op', '- '), t('prop', 'LinkedIn'), t('punct', ':       '), t('link', 'https://linkedin.com/in/mohammad-daleen-b43799285', 'https://linkedin.com/in/mohammad-daleen-b43799285')],
    [t('op', '- '), t('prop', 'Portfolio'), t('punct', ':      '), t('link', 'https://moe.is-a.dev', 'https://moe.is-a.dev')],
    [t('op', '- '), t('prop', 'Location'), t('punct', ':       '), t('plain', 'Riyadh, Saudi Arabia')],
    [],
    [t('heading', '## Quick Terminal Commands')],
    [t('cmt', 'Try running these in the bash panel below:')],
    [t('str', '`help`'), t('plain', ', '), t('str', '`ls -la`'), t('plain', ', '), t('str', '`cat projects.py`'), t('plain', ', '), t('str', '`grep -i spark`'), t('plain', ', '), t('str', '`neofetch`'), t('plain', ', '), t('str', '`ping broom`'), t('plain', ', '), t('str', '`sudo hire-me`')]
  ];

  const readmeReaderData = {
    title: 'Mohammad Abdou Daleen',
    subtitle: 'Computer Science Graduate · Full-Stack Developer & AI Enthusiast',
    badge: 'Riyadh, Saudi Arabia · Open to connect',
    sections: [
      {
        kind: 'prose',
        heading: 'About Me',
        paragraphs: [
          "I'm a full-stack software developer and Computer Science graduate from Arab Open University (Cumulative GPA: 3.81 / 4.00 across 131 credits).",
          'Currently working full-time as a Developer - Delivery at AX Advisory Group, Inc. (10/2024 – Present, following a 4-month Software Engineering Internship from 06/2024 – 10/2024). I build practical web apps, offline-capable desktop tools, enterprise RAG search workflows, and real-time voice AI interfaces.'
        ]
      },
      {
        kind: 'links',
        heading: 'Explore Workspace Files',
        items: [
          {
            label: 'Career & Clubs',
            value: 'experience.ts',
            fileTarget: 'experience.ts',
            note: 'AX Advisory Group roles, SPARK, Moallem AI, desktop/assessment work & university clubs'
          },
          {
            label: 'Skills & Languages',
            value: 'skills.yaml',
            fileTarget: 'skills.yaml',
            note: 'Engineering capabilities, AI-native workflow, Arabic (Native) & English (Fluent)'
          },
          {
            label: 'Projects Showcase',
            value: 'projects.py',
            fileTarget: 'projects.py',
            note: '8 live *.moe.is-a.dev apps plus 6 sanitized AX Advisory Group delivery projects'
          },
          {
            label: 'Education & Certs',
            value: 'education.sql',
            fileTarget: 'education.sql',
            note: 'B.Sc. in Computer Science (3.81 GPA), High School (99.78%) & all 7 certifications'
          },
          {
            label: 'Portrait',
            value: 'profile.png',
            fileTarget: 'profile.png',
            note: 'Profile photo preview'
          }
        ]
      },
      {
        kind: 'links',
        heading: 'Contact & Profiles',
        items: [
          {
            label: 'Personal Email',
            value: 'mohammaddalien2003@gmail.com',
            href: 'mailto:mohammaddalien2003@gmail.com'
          },
          {
            label: 'Work Email',
            value: 'mdillmann@axadvisory.com',
            href: 'mailto:mdillmann@axadvisory.com'
          },
          {
            label: 'GitHub',
            value: 'github.com/MohammadDaleen',
            href: 'https://github.com/MohammadDaleen'
          },
          {
            label: 'LinkedIn',
            value: 'linkedin.com/in/mohammad-daleen-b43799285',
            href: 'https://linkedin.com/in/mohammad-daleen-b43799285'
          },
          {
            label: 'Portfolio',
            value: 'https://moe.is-a.dev',
            href: 'https://moe.is-a.dev'
          }
        ]
      }
    ]
  };

  // 2. experience.ts (Reader-friendly JS/TS literals, no interface/as const noise)
  const experienceLines = [
    [t('cmt', '// Where I work, what I build, and campus communities I contributed to')],
    [],
    [t('kw', 'const '), t('var', 'career'), t('op', ' = '), t('punct', '{')],
    [t('plain', '  '), t('prop', 'company'), t('punct', ': '), t('str', "'AX Advisory Group, Inc.'"), t('punct', ',')],
    [t('plain', '  '), t('prop', 'location'), t('punct', ': '), t('str', "'Remote'"), t('punct', ',')],
    [t('plain', '  '), t('prop', 'roles'), t('punct', ': [')],
    [t('plain', '    { '), t('prop', 'title'), t('punct', ': '), t('str', "'Developer - Delivery'"), t('punct', ', '), t('prop', 'type'), t('punct', ': '), t('str', "'Full-Time'"), t('punct', ', '), t('prop', 'period'), t('punct', ': '), t('str', "'10/2024 – Present'"), t('punct', ' },')],
    [t('plain', '    { '), t('prop', 'title'), t('punct', ': '), t('str', "'Software Engineering Intern'"), t('punct', ', '), t('prop', 'type'), t('punct', ': '), t('str', "'Internship (4 months)'"), t('punct', ', '), t('prop', 'period'), t('punct', ': '), t('str', "'06/2024 – 10/2024'"), t('punct', ' }')],
    [t('plain', '  ]')],
    [t('punct', '};')],
    [],
    [t('kw', 'const '), t('var', 'highlights'), t('op', ' = '), t('punct', '[')],
    [t('plain', '  {')],
    [t('plain', '    '), t('prop', 'project'), t('punct', ': '), t('str', "'SPARK — Enterprise SharePoint Knowledge Search'"), t('punct', ',')],
    [t('plain', '    '), t('prop', 'whatIDid'), t('punct', ': [')],
    [t('plain', '      '), t('str', "'Customized a RAGFlow-based AI document search platform for on-premises SharePoint'"), t('punct', ',')],
    [t('plain', '      '), t('str', "'Built full Arabic UI localization and Arabic search/highlight formatting'"), t('punct', ',')],
    [t('plain', '      '), t('str', "'Created a SharePoint 2019 webhook POC and .NET change-harvesting service'")],
    [t('plain', '    ],')],
    [t('plain', '    '), t('prop', 'tools'), t('punct', ': ['), t('str', "'RAGFlow'"), t('punct', ', '), t('str', "'Python'"), t('punct', ', '), t('str', "'React'"), t('punct', ', '), t('str', "'.NET / C#'"), t('punct', ', '), t('str', "'SharePoint 2019'"), t('punct', ', '), t('str', "'Docker'"), t('punct', ']')],
    [t('plain', '  },')],
    [t('plain', '  {')],
    [t('plain', '    '), t('prop', 'project'), t('punct', ': '), t('str', "'Moallem AI — Real-Time Voice & AI Tutoring'"), t('punct', ',')],
    [t('plain', '    '), t('prop', 'whatIDid'), t('punct', ': [')],
    [t('plain', '      '), t('str', "'Built full-stack tutoring features across Django, FastAPI, and React/TypeScript'"), t('punct', ',')],
    [t('plain', '      '), t('str', "'Integrated real-time speech-to-speech Web Audio streaming'"), t('punct', ',')],
    [t('plain', '      '), t('str', "'Added automated end-to-end and unit tests with Playwright and Vitest'")],
    [t('plain', '    ],')],
    [t('plain', '    '), t('prop', 'tools'), t('punct', ': ['), t('str', "'Django'"), t('punct', ', '), t('str', "'FastAPI'"), t('punct', ', '), t('str', "'React'"), t('punct', ', '), t('str', "'TypeScript'"), t('punct', ', '), t('str', "'Web Audio'"), t('punct', ', '), t('str', "'Playwright'"), t('punct', ', '), t('str', "'Vitest'"), t('punct', ']')],
    [t('plain', '  },')],
    [t('plain', '  {')],
    [t('plain', '    '), t('prop', 'project'), t('punct', ': '), t('str', "'Learning, Assessment & Interactive Tools'"), t('punct', ',')],
    [t('plain', '    '), t('prop', 'whatIDid'), t('punct', ': [')],
    [t('plain', '      '), t('str', "'Contributed to CorAeroExam aviation training assessment workflows'"), t('punct', ',')],
    [t('plain', '      '), t('str', "'Engineered LmsApp, an offline-capable Electron + React/TypeScript desktop app'"), t('punct', ',')],
    [t('plain', '      '), t('str', "'Built custom PowerApps PCF / Fluent UI assessment & analytics controls with CI'"), t('punct', ',')],
    [t('plain', '      '), t('str', "'Created interactive browser-based aviation & math calculation widgets'")],
    [t('plain', '    ],')],
    [t('plain', '    '), t('prop', 'tools'), t('punct', ': ['), t('str', "'Electron'"), t('punct', ', '), t('str', "'React'"), t('punct', ', '), t('str', "'TypeScript'"), t('punct', ', '), t('str', "'PCF / Fluent UI'"), t('punct', ', '), t('str', "'SQLite'"), t('punct', ', '), t('str', "'Azure Pipelines'"), t('punct', ']')],
    [t('plain', '  },')],
    [t('plain', '  {')],
    [t('plain', '    '), t('prop', 'project'), t('punct', ': '), t('str', "'AI-Native Engineering Workflow'"), t('punct', ',')],
    [t('plain', '    '), t('prop', 'whatIDid'), t('punct', ': [')],
    [t('plain', '      '), t('str', "'Daily use of agentic coding tools for architecture planning and delivery'"), t('punct', ',')],
    [t('plain', '      '), t('str', "'Multi-file implementation, debugging, and verification across full-stack repos'")],
    [t('plain', '    ],')],
    [t('plain', '    '), t('prop', 'tools'), t('punct', ': ['), t('str', "'Claude Code'"), t('punct', ', '), t('str', "'Google Antigravity'"), t('punct', ', '), t('str', "'GitHub Copilot'"), t('punct', ']')],
    [t('plain', '  }')],
    [t('punct', '];')],
    [],
    [t('kw', 'const '), t('var', 'universityClubs'), t('op', ' = '), t('punct', '[')],
    [t('plain', '  { '), t('prop', 'club'), t('punct', ': '), t('str', "'AI Club — Arab Open University'"), t('punct', ', '), t('prop', 'role'), t('punct', ': '), t('str', "'Developer'"), t('punct', ', '), t('prop', 'period'), t('punct', ': '), t('str', "'09/2023 – 06/2025'"), t('punct', ' },')],
    [t('plain', '  { '), t('prop', 'club'), t('punct', ': '), t('str', "'Computer Club — Arab Open University'"), t('punct', ', '), t('prop', 'role'), t('punct', ': '), t('str', "'Member'"), t('punct', ', '), t('prop', 'period'), t('punct', ': '), t('str', "'12/2022 – 06/2025'"), t('punct', ' }')],
    [t('punct', '];')]
  ];

  const experienceReaderData = {
    title: 'Experience & Campus Leadership',
    subtitle: 'AX Advisory Group, Inc. (Remote) · Arab Open University Clubs',
    badge: '10/2024 – Present · Full-Time',
    sections: [
      {
        kind: 'list',
        heading: 'Career Timeline — AX Advisory Group, Inc. (Remote)',
        items: [
          {
            title: 'Developer - Delivery',
            value: 'Full-Time · 10/2024 – Present',
            note: 'Delivering enterprise AI search, real-time voice platforms, desktop learning tools, and custom UI components.'
          },
          {
            title: 'Software Engineering Intern',
            value: 'Internship (4 months) · 06/2024 – 10/2024',
            note: 'Joined full-stack delivery engineering teams and progressed to a full-time Developer - Delivery role.'
          }
        ]
      },
      {
        kind: 'cards',
        heading: 'Delivery Highlights',
        cards: [
          {
            title: 'SPARK',
            subtitle: 'Enterprise SharePoint Knowledge Search',
            meta: 'RAGFlow · SharePoint 2019 · .NET',
            description: 'Customized a RAGFlow-based AI document search platform for on-premises SharePoint — built full Arabic UI localization and Arabic search/highlight formatting, plus a SharePoint 2019 webhook POC and .NET change-harvesting service.',
            tags: ['RAGFlow', 'Arabic UI & Search', 'Python', 'React', '.NET / C#', 'SharePoint 2019', 'Docker']
          },
          {
            title: 'Moallem AI',
            subtitle: 'Real-Time Voice & AI Tutoring',
            meta: 'Full-Stack & Web Audio',
            description: 'Built full-stack features across Django, FastAPI, and React/TypeScript integrating real-time speech-to-speech Web Audio streaming and automated Playwright/Vitest testing.',
            tags: ['Django', 'FastAPI', 'React', 'TypeScript', 'Web Audio', 'Playwright', 'Vitest']
          },
          {
            title: 'Learning, Assessment & Interactive Tools',
            subtitle: 'Desktop, Low-Code & Browser Widgets',
            meta: 'CorAeroExam · LmsApp · PCF · Widgets',
            description: 'Contributed to CorAeroExam assessment workflows, engineered LmsApp (an offline-capable Electron + React/TypeScript learning desktop app), built custom PowerApps PCF / Fluent UI assessment & analytics controls with CI, and created interactive browser-based aviation & math calculation widgets.',
            tags: ['Electron', 'React', 'TypeScript', 'PCF / Fluent UI', 'SQLite', 'Azure Pipelines']
          },
          {
            title: 'AI-Native Engineering Workflow',
            subtitle: 'Agentic Development Practices',
            meta: 'Daily Workflow',
            description: 'Daily use of agentic coding tools for architecture planning, multi-file delivery, debugging, and verification.',
            tags: ['Claude Code', 'Google Antigravity', 'GitHub Copilot']
          }
        ]
      },
      {
        kind: 'list',
        heading: 'University Leadership & Clubs',
        items: [
          {
            title: 'AI Club — Arab Open University',
            value: 'Developer · 09/2023 – 06/2025'
          },
          {
            title: 'Computer Club — Arab Open University',
            value: 'Member · 12/2022 – 06/2025'
          }
        ]
      }
    ]
  };

  // 3. skills.yaml (YAML)
  const skillsLines = [
    [t('cmt', '# Practical capabilities, tools I use daily, and languages I speak')],
    [],
    [t('prop', 'capabilities'), t('punct', ':')],
    [t('plain', '  '), t('op', '- '), t('prop', 'area'), t('punct', ': '), t('str', 'Full-Stack Web & Desktop Engineering')],
    [t('plain', '    '), t('prop', 'summary'), t('punct', ': '), t('plain', 'Designing and shipping web apps, APIs, databases, and offline desktop clients.')],
    [t('plain', '    '), t('prop', 'tools'), t('punct', ':')],
    [t('plain', '      - '), t('str', 'Python, Django, Flask, FastAPI')],
    [t('plain', '      - '), t('str', 'TypeScript, JavaScript, React, Electron, .NET/C#')],
    [t('plain', '      - '), t('str', 'SQL, PostgreSQL, SQLite, HTML/CSS, Tailwind CSS')],
    [],
    [t('plain', '  '), t('op', '- '), t('prop', 'area'), t('punct', ': '), t('str', 'AI, Machine Learning & RAG Systems')],
    [t('plain', '    '), t('prop', 'summary'), t('punct', ': '), t('plain', 'Customizing retrieval platforms, Arabic search, voice UIs, and ML tooling.')],
    [t('plain', '    '), t('prop', 'tools'), t('punct', ':')],
    [t('plain', '      - '), t('str', 'RAGFlow, Arabic NLP & Search, OpenAI Realtime & Agents SDK')],
    [t('plain', '      - '), t('str', 'Hugging Face, PyTorch, TensorFlow/Keras, Gradio')],
    [],
    [t('plain', '  '), t('op', '- '), t('prop', 'area'), t('punct', ': '), t('str', 'Agentic & AI-Native Development')],
    [t('plain', '    '), t('prop', 'summary'), t('punct', ': '), t('plain', 'Using AI coding agents for planning, implementation, debugging, and checks.')],
    [t('plain', '    '), t('prop', 'tools'), t('punct', ': ['), t('str', 'Claude Code'), t('punct', ', '), t('str', 'Google Antigravity'), t('punct', ', '), t('str', 'GitHub Copilot'), t('punct', ']')],
    [],
    [t('plain', '  '), t('op', '- '), t('prop', 'area'), t('punct', ': '), t('str', 'Enterprise Integration & Low-Code')],
    [t('plain', '    '), t('prop', 'summary'), t('punct', ': '), t('plain', 'Connecting on-premises SharePoint repositories and building custom UI controls.')],
    [t('plain', '    '), t('prop', 'tools'), t('punct', ':')],
    [t('plain', '      - '), t('str', 'SharePoint 2019 Webhooks & REST')],
    [t('plain', '      - '), t('str', 'Power Platform / PCF Controls, Fluent UI, Azure Pipelines')],
    [],
    [t('plain', '  '), t('op', '- '), t('prop', 'area'), t('punct', ': '), t('str', 'Cloud, Containers & Testing')],
    [t('plain', '    '), t('prop', 'summary'), t('punct', ': '), t('plain', 'Packaging, CI/CD, E2E/unit testing, and deploying across cloud platforms.')],
    [t('plain', '    '), t('prop', 'tools'), t('punct', ':')],
    [t('plain', '      - '), t('str', 'Git/GitHub, Docker, Cloudflare Pages, Vercel, Render, Neon Postgres')],
    [t('plain', '      - '), t('str', 'Playwright, Vitest/pytest, Linux/Bash')],
    [],
    [t('prop', 'spoken_languages'), t('punct', ':')],
    [t('plain', '  '), t('prop', 'arabic'), t('punct', ': '), t('str', 'Native')],
    [t('plain', '  '), t('prop', 'english'), t('punct', ': '), t('str', 'Fluent')],
    [],
    [t('prop', 'hobbies'), t('punct', ':')],
    [t('plain', '  - '), t('str', 'Building software')],
    [t('plain', '  - '), t('str', 'Volleyball')]
  ];

  const skillsReaderData = {
    title: 'Skills, Tools & Languages',
    subtitle: 'Capability-first overview of how I build software',
    badge: 'Arabic (Native) · English (Fluent)',
    sections: [
      {
        kind: 'cards',
        heading: 'Core Engineering Capabilities',
        cards: [
          {
            title: 'Full-Stack Web & Desktop Engineering',
            description: 'Designing and shipping web apps, APIs, databases, and offline-capable desktop clients.',
            tags: ['Python', 'Django', 'Flask', 'FastAPI', 'TypeScript', 'JavaScript', 'React', 'Electron', '.NET/C#', 'SQL/PostgreSQL/SQLite', 'HTML/CSS', 'Tailwind CSS']
          },
          {
            title: 'AI, Machine Learning & RAG Systems',
            description: 'Customizing enterprise retrieval platforms, Arabic search/localization, real-time voice interfaces, and ML/AI tooling.',
            tags: ['RAGFlow', 'Arabic NLP & Search', 'OpenAI Realtime & Agents SDK', 'Hugging Face', 'PyTorch/TensorFlow/Keras', 'Gradio']
          },
          {
            title: 'Agentic & AI-Native Development',
            description: 'Using AI coding agents and modern IDE workflows for planning, implementation, debugging, and verification.',
            tags: ['Claude Code', 'Google Antigravity', 'GitHub Copilot']
          },
          {
            title: 'Enterprise Integration & Low-Code',
            description: 'Connecting on-premises SharePoint repositories and building custom business UI components.',
            tags: ['SharePoint 2019 Webhooks & REST', 'Power Platform / PCF Controls', 'Fluent UI', 'Azure Pipelines']
          },
          {
            title: 'Cloud, Containers & Testing',
            description: 'Packaging, CI/CD, E2E/unit testing, and deploying across cloud platforms.',
            tags: ['Git/GitHub', 'Docker', 'Cloudflare Pages', 'Vercel', 'Render', 'Neon Postgres', 'Playwright', 'Vitest/pytest', 'Linux/Bash']
          }
        ]
      },
      {
        kind: 'list',
        heading: 'Spoken Languages',
        items: [
          { title: 'Arabic', value: 'Native' },
          { title: 'English', value: 'Fluent' }
        ]
      },
      {
        kind: 'list',
        heading: 'Outside of Work',
        items: [
          { title: 'Building software', value: 'Exploring side projects & AI tools' },
          { title: 'Volleyball', value: 'Team sport & weekly matches' }
        ]
      }
    ]
  };

  // 4. projects.py (Python, reader-friendly dicts/lists without dataclass boilerplate)
  const projectsLines = [
    [t('cmt', '# 8 Live Personal & Academic Web Apps (*.moe.is-a.dev)')],
    [t('var', 'live_projects'), t('op', ' = '), t('punct', '[')],
    [t('plain', '    {')],
    [t('plain', '        '), t('str', '"name"'), t('punct', ': '), t('str', '"Broom"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"what_it_does"'), t('punct', ': '), t('str', '"Device care & repair services platform"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"link"'), t('punct', ': '), t('str', '"'), t('link', 'https://broom.moe.is-a.dev', 'https://broom.moe.is-a.dev'), t('str', '"')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '        '), t('str', '"name"'), t('punct', ': '), t('str', '"Search"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"what_it_does"'), t('punct', ': '), t('str', '"Clean Google-style search interface"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"link"'), t('punct', ': '), t('str', '"'), t('link', 'https://search.moe.is-a.dev', 'https://search.moe.is-a.dev'), t('str', '"')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '        '), t('str', '"name"'), t('punct', ': '), t('str', '"Wiki"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"what_it_does"'), t('punct', ': '), t('str', '"Markdown-powered encyclopedia"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"link"'), t('punct', ': '), t('str', '"'), t('link', 'https://wiki.moe.is-a.dev', 'https://wiki.moe.is-a.dev'), t('str', '"')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '        '), t('str', '"name"'), t('punct', ': '), t('str', '"Commerce"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"what_it_does"'), t('punct', ': '), t('str', '"Real-time auction & bidding web app"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"link"'), t('punct', ': '), t('str', '"'), t('link', 'https://auctions.moe.is-a.dev', 'https://auctions.moe.is-a.dev'), t('str', '"')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '        '), t('str', '"name"'), t('punct', ': '), t('str', '"Mail"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"what_it_does"'), t('punct', ': '), t('str', '"Single-page email client sandbox"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"link"'), t('punct', ': '), t('str', '"'), t('link', 'https://mail.moe.is-a.dev', 'https://mail.moe.is-a.dev'), t('str', '"')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '        '), t('str', '"name"'), t('punct', ': '), t('str', '"AOU Connect"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"what_it_does"'), t('punct', ': '), t('str', '"University student social network"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"link"'), t('punct', ': '), t('str', '"'), t('link', 'https://aou.moe.is-a.dev', 'https://aou.moe.is-a.dev'), t('str', '"')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '        '), t('str', '"name"'), t('punct', ': '), t('str', '"FuseDocs"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"what_it_does"'), t('punct', ': '), t('str', '"Hierarchical content authoring with rich-text, media, and LaTeX"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"link"'), t('punct', ': '), t('str', '"'), t('link', 'https://fusedocs.moe.is-a.dev', 'https://fusedocs.moe.is-a.dev'), t('str', '"')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '        '), t('str', '"name"'), t('punct', ': '), t('str', '"CS50AI Hub"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"what_it_does"'), t('punct', ': '), t('str', '"Interactive multi-tab showcase of 12 Harvard CS50AI projects"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"link"'), t('punct', ': '), t('str', '"'), t('link', 'https://ai.moe.is-a.dev', 'https://ai.moe.is-a.dev'), t('str', '"')],
    [t('plain', '    }')],
    [t('punct', ']')],
    [],
    [t('cmt', '# AX Advisory Group Delivery Projects (internal — no public URL)')],
    [t('var', 'work_projects'), t('op', ' = '), t('punct', '[')],
    [t('plain', '    {')],
    [t('plain', '        '), t('str', '"name"'), t('punct', ': '), t('str', '"SPARK"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"what_it_does"'), t('punct', ': '), t('str', '"RAGFlow Arabic UI & search highlight + SharePoint 2019 webhook/.NET sync"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"link"'), t('punct', ': '), t('kw', 'None')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '        '), t('str', '"name"'), t('punct', ': '), t('str', '"Moallem AI"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"what_it_does"'), t('punct', ': '), t('str', '"Real-time voice & AI tutoring (Django, FastAPI, React/TS, Web Audio)"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"link"'), t('punct', ': '), t('kw', 'None')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '        '), t('str', '"name"'), t('punct', ': '), t('str', '"CorAeroExam"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"what_it_does"'), t('punct', ': '), t('str', '"Exam & assessment platform supporting structured aviation training"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"link"'), t('punct', ': '), t('kw', 'None')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '        '), t('str', '"name"'), t('punct', ': '), t('str', '"LmsApp"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"what_it_does"'), t('punct', ': '), t('str', '"Offline-capable Electron + React/TS desktop learning app"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"link"'), t('punct', ': '), t('kw', 'None')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '        '), t('str', '"name"'), t('punct', ': '), t('str', '"Assessment & Analytics Controls"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"what_it_does"'), t('punct', ': '), t('str', '"Custom PowerApps PCF (Fluent UI) question, grading & analytics controls"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"link"'), t('punct', ': '), t('kw', 'None')],
    [t('plain', '    },')],
    [t('plain', '    {')],
    [t('plain', '        '), t('str', '"name"'), t('punct', ': '), t('str', '"Interactive Aviation & Math Widgets"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"what_it_does"'), t('punct', ': '), t('str', '"Browser-based flight-computer, weight-and-balance & math calculators"'), t('punct', ',')],
    [t('plain', '        '), t('str', '"link"'), t('punct', ': '), t('kw', 'None')],
    [t('plain', '    }')],
    [t('punct', ']')]
  ];

  const projectsReaderData = {
    title: 'Projects & Delivery Work',
    subtitle: '8 live personal web applications + 6 sanitized AX Advisory Group projects',
    badge: '14 Projects Featured',
    sections: [
      {
        kind: 'cards',
        heading: 'Live Personal & Academic Web Apps (*.moe.is-a.dev)',
        cards: [
          {
            title: 'Broom',
            subtitle: 'Live Web App',
            description: 'Device care & repair services platform.',
            tags: ['Web App', 'Full-Stack'],
            href: 'https://broom.moe.is-a.dev',
            linkLabel: 'Visit broom.moe.is-a.dev'
          },
          {
            title: 'Search',
            subtitle: 'Live Web App',
            description: 'Clean Google-style search interface.',
            tags: ['Frontend', 'UI'],
            href: 'https://search.moe.is-a.dev',
            linkLabel: 'Visit search.moe.is-a.dev'
          },
          {
            title: 'Wiki',
            subtitle: 'Live Web App',
            description: 'Markdown-powered encyclopedia.',
            tags: ['Django', 'Markdown'],
            href: 'https://wiki.moe.is-a.dev',
            linkLabel: 'Visit wiki.moe.is-a.dev'
          },
          {
            title: 'Commerce',
            subtitle: 'Live Web App',
            description: 'Real-time auction & bidding web app.',
            tags: ['Django', 'Auctions'],
            href: 'https://auctions.moe.is-a.dev',
            linkLabel: 'Visit auctions.moe.is-a.dev'
          },
          {
            title: 'Mail',
            subtitle: 'Live Web App',
            description: 'Single-page email client sandbox.',
            tags: ['JavaScript', 'SPA'],
            href: 'https://mail.moe.is-a.dev',
            linkLabel: 'Visit mail.moe.is-a.dev'
          },
          {
            title: 'AOU Connect',
            subtitle: 'Live Web App',
            description: 'University student social network.',
            tags: ['Full-Stack', 'Community'],
            href: 'https://aou.moe.is-a.dev',
            linkLabel: 'Visit aou.moe.is-a.dev'
          },
          {
            title: 'FuseDocs',
            subtitle: 'Live Web App',
            description: 'Hierarchical content authoring tool with rich-text, media, and LaTeX.',
            tags: ['Authoring', 'LaTeX', 'Rich Text'],
            href: 'https://fusedocs.moe.is-a.dev',
            linkLabel: 'Visit fusedocs.moe.is-a.dev'
          },
          {
            title: 'CS50AI Hub',
            subtitle: 'Live Web App',
            description: 'Interactive multi-tab showcase of 12 Harvard CS50AI projects.',
            tags: ['AI', 'Python', 'Gradio'],
            href: 'https://ai.moe.is-a.dev',
            linkLabel: 'Visit ai.moe.is-a.dev'
          }
        ]
      },
      {
        kind: 'cards',
        heading: 'AX Advisory Group Delivery Projects (Internal)',
        cards: [
          {
            title: 'SPARK',
            subtitle: 'Enterprise Knowledge Search',
            meta: 'Internal · No public URL',
            description: 'Enterprise knowledge search customization on RAGFlow — full Arabic UI localization and Arabic search/highlight formatting, plus a SharePoint 2019 webhook POC & .NET change-harvesting service.',
            tags: ['RAGFlow', 'Arabic Localization', 'SharePoint 2019', '.NET']
          },
          {
            title: 'Moallem AI',
            subtitle: 'Real-Time Voice & AI Tutoring',
            meta: 'Internal · No public URL',
            description: 'Real-time voice & AI tutoring web platform built with Django, FastAPI, React/TypeScript, Web Audio streaming, and Playwright/Vitest tests.',
            tags: ['Django', 'FastAPI', 'React/TS', 'Web Audio', 'Playwright', 'Vitest']
          },
          {
            title: 'CorAeroExam',
            subtitle: 'Assessment Platform',
            meta: 'Internal · No public URL',
            description: 'Exam & assessment platform contribution supporting structured aviation training assessments.',
            tags: ['Assessment', 'Aviation Training']
          },
          {
            title: 'LmsApp',
            subtitle: 'Offline-Capable Desktop Learning App',
            meta: 'Internal · No public URL',
            description: 'Offline-capable cross-platform desktop learning app (Electron + React/TypeScript) with secure lesson rendering and study panels.',
            tags: ['Electron', 'React', 'TypeScript', 'Offline-First']
          },
          {
            title: 'Assessment & Analytics Controls',
            subtitle: 'PowerApps PCF Component Suite',
            meta: 'Internal · No public URL',
            description: 'Custom PowerApps PCF (Fluent UI) question editors, grading workflows, and performance analytics controls with CI.',
            tags: ['PowerApps PCF', 'Fluent UI', 'TypeScript', 'CI']
          },
          {
            title: 'Interactive Aviation & Math Widgets',
            subtitle: 'Browser-Based Calculators',
            meta: 'Internal · No public URL',
            description: 'Browser-based interactive flight-computer, weight-and-balance, and performance calculation tools.',
            tags: ['JavaScript', 'HTML/CSS', 'Interactive Math']
          }
        ]
      }
    ]
  };

  // 5. education.sql (SQL, reader-friendly queries/records without CREATE TABLE DDL)
  const educationLines = [
    [t('cmt', '-- Academic Background')],
    [t('kw', 'SELECT '), t('prop', 'institution'), t('punct', ', '), t('prop', 'credential'), t('punct', ', '), t('prop', 'period'), t('punct', ', '), t('prop', 'outcome')],
    [t('kw', 'FROM '), t('type', 'education_history')],
    [t('kw', 'ORDER BY '), t('prop', 'graduation_year '), t('kw', 'DESC'), t('punct', ';')],
    [],
    [t('kw', 'INSERT INTO '), t('type', 'education_history'), t('plain', ' '), t('kw', 'VALUES')],
    [t('plain', '  (')],
    [t('plain', '    '), t('str', "'Arab Open University (Saudi Arabia Branch)'"), t('punct', ',')],
    [t('plain', '    '), t('str', "'B.Sc. in Computer Science (Faculty of Computer Studies)'"), t('punct', ',')],
    [t('plain', '    '), t('str', "'08/2021 – 06/2025'"), t('punct', ',')],
    [t('plain', '    '), t('str', "'Graduated · Cumulative GPA: 3.81 / 4.00 (131 credits)'")],
    [t('plain', '  ),')],
    [t('plain', '  (')],
    [t('plain', '    '), t('str', "'High School (Scientific Track)'"), t('punct', ',')],
    [t('plain', '    '), t('str', "'Secondary School Certificate'"), t('punct', ',')],
    [t('plain', '    '), t('kw', 'NULL'), t('punct', ',')],
    [t('plain', '    '), t('str', "'Graduated · 99.78%'")],
    [t('plain', '  );')],
    [],
    [t('cmt', '-- Verified Certifications (7 total)')],
    [t('kw', 'INSERT INTO '), t('type', 'certifications'), t('plain', ' '), t('kw', 'VALUES')],
    [t('plain', '  (')],
    [t('plain', '    '), t('str', "'CS50AI (2026)'"), t('punct', ', '), t('str', "'HarvardX'"), t('punct', ',')],
    [t('plain', '    '), t('str', "\"CS50's Introduction to Artificial Intelligence with Python\""), t('punct', ',')],
    [t('plain', '    '), t('str', "'"), t('link', 'https://cs50.harvard.edu/certificates/b8a90b45-795d-4b8f-9280-09372ef19728', 'https://cs50.harvard.edu/certificates/b8a90b45-795d-4b8f-9280-09372ef19728'), t('str', "'")],
    [t('plain', '  ),')],
    [t('plain', '  (')],
    [t('plain', '    '), t('str', "'CS50W (2026)'"), t('punct', ', '), t('str', "'HarvardX'"), t('punct', ',')],
    [t('plain', '    '), t('str', "\"CS50's Web Programming with Python and JavaScript\""), t('punct', ',')],
    [t('plain', '    '), t('str', "'"), t('link', 'https://cs50.harvard.edu/certificates/2e0c0048-ae43-4d11-a9c1-bd21c38c91a5', 'https://cs50.harvard.edu/certificates/2e0c0048-ae43-4d11-a9c1-bd21c38c91a5'), t('str', "'")],
    [t('plain', '  ),')],
    [t('plain', '  (')],
    [t('plain', '    '), t('str', "'CS50x (2022)'"), t('punct', ', '), t('str', "'HarvardX'"), t('punct', ',')],
    [t('plain', '    '), t('str', "\"CS50's Introduction to Computer Science\""), t('punct', ',')],
    [t('plain', '    '), t('str', "'"), t('link', 'https://cs50.harvard.edu/certificates/2b7e2e2f-398a-4945-9944-f7ee59d0bc77', 'https://cs50.harvard.edu/certificates/2b7e2e2f-398a-4945-9944-f7ee59d0bc77'), t('str', "'")],
    [t('plain', '  ),')],
    [t('plain', '  (')],
    [t('plain', '    '), t('str', "'Hugging Face Audio Course'"), t('punct', ', '), t('str', "'Hugging Face'"), t('punct', ',')],
    [t('plain', '    '), t('str', "'Completed curriculum (platform certificate service outage)'"), t('punct', ',')],
    [t('plain', '    '), t('kw', 'NULL')],
    [t('plain', '  ),')],
    [t('plain', '  (')],
    [t('plain', '    '), t('str', "'McKinsey Forward Program'"), t('punct', ', '), t('str', "'McKinsey & Company'"), t('punct', ',')],
    [t('plain', '    '), t('str', "'Completed 30/07/2024'"), t('punct', ',')],
    [t('plain', '    '), t('kw', 'NULL')],
    [t('plain', '  ),')],
    [t('plain', '  (')],
    [t('plain', '    '), t('str', "'Microsoft Certified: Power Platform Fundamentals (PL-900)'"), t('punct', ',')],
    [t('plain', '    '), t('str', "'Microsoft'"), t('punct', ', '), t('str', "'Score 907 / 1000'"), t('punct', ', '), t('kw', 'NULL')],
    [t('plain', '  ),')],
    [t('plain', '  (')],
    [t('plain', '    '), t('str', "'Microsoft Hour of Code (2020)'"), t('punct', ', '), t('str', "'Microsoft'"), t('punct', ',')],
    [t('plain', '    '), t('str', "'Certificate of Completion'"), t('punct', ', '), t('kw', 'NULL')],
    [t('plain', '  );')]
  ];

  const educationReaderData = {
    title: 'Education & Certifications',
    subtitle: 'B.Sc. in Computer Science (3.81 / 4.00 GPA) · 7 Verified Certifications',
    badge: 'Graduated 06/2025 · 131 Credits',
    sections: [
      {
        kind: 'cards',
        heading: 'Academic Background',
        cards: [
          {
            title: 'Arab Open University (Saudi Arabia Branch)',
            subtitle: 'B.Sc. in Computer Science (Faculty of Computer Studies)',
            meta: '08/2021 – 06/2025',
            description: 'Graduated · Cumulative GPA: 3.81 / 4.00 (131 credits). Active contributor to the AI Club and Computer Club.',
            tags: ['Computer Science', '3.81 / 4.00 GPA', '131 Credits']
          },
          {
            title: 'High School (Scientific Track)',
            subtitle: 'Secondary Education',
            description: 'Graduated · 99.78%.',
            tags: ['Scientific Track', '99.78%']
          }
        ]
      },
      {
        kind: 'list',
        heading: 'Certifications',
        items: [
          {
            title: 'CS50AI (2026) — HarvardX',
            value: "CS50's Introduction to Artificial Intelligence with Python",
            href: 'https://cs50.harvard.edu/certificates/b8a90b45-795d-4b8f-9280-09372ef19728'
          },
          {
            title: 'CS50W (2026) — HarvardX',
            value: "CS50's Web Programming with Python and JavaScript",
            href: 'https://cs50.harvard.edu/certificates/2e0c0048-ae43-4d11-a9c1-bd21c38c91a5'
          },
          {
            title: 'CS50x (2022) — HarvardX',
            value: "CS50's Introduction to Computer Science",
            href: 'https://cs50.harvard.edu/certificates/2b7e2e2f-398a-4945-9944-f7ee59d0bc77'
          },
          {
            title: 'Hugging Face Audio Course — Hugging Face',
            value: 'Completed curriculum (certificate unavailable due to platform certificate service outage)'
          },
          {
            title: 'McKinsey Forward Program — McKinsey & Company',
            value: 'Completed 30/07/2024'
          },
          {
            title: 'Microsoft Certified: Power Platform Fundamentals (PL-900) — Microsoft',
            value: 'Score 907 / 1000'
          },
          {
            title: 'Microsoft Hour of Code (2020) — Microsoft',
            value: 'Certificate of Completion'
          }
        ]
      }
    ]
  };

  // Hidden dotfiles for `ls -a` / `cat`
  const bashrcPlain = [
    '# ~/.bashrc — Mohammad Daleen Portfolio Shell',
    'export PS1="Mohammad@Moe MINGW64 ~/portfolio (deploy/pages)\\n$ "',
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
      modified: spec.modified || '2026-12-17 17:55',
      lines: spec.lines || [],
      plainLines: plainLines,
      plainText: plainText,
      readerData: spec.readerData || null,
      src: spec.src || null,
      caption: spec.caption !== undefined ? spec.caption : null
    };
  }

  const FILES = [
    buildFile({
      name: 'README.md',
      language: 'markdown',
      modeLabel: 'Markdown',
      iconType: 'md',
      lines: readmeLines,
      readerData: readmeReaderData,
      modified: '2026-12-17 17:55'
    }),
    buildFile({
      name: 'experience.ts',
      language: 'typescript',
      modeLabel: 'TypeScript',
      iconType: 'ts',
      lines: experienceLines,
      readerData: experienceReaderData,
      modified: '2026-12-17 17:55'
    }),
    buildFile({
      name: 'skills.yaml',
      language: 'yaml',
      modeLabel: 'YAML',
      iconType: 'yaml',
      lines: skillsLines,
      readerData: skillsReaderData,
      modified: '2026-12-17 17:55'
    }),
    buildFile({
      name: 'projects.py',
      language: 'python',
      modeLabel: 'Python',
      iconType: 'py',
      lines: projectsLines,
      readerData: projectsReaderData,
      modified: '2026-12-17 17:55'
    }),
    buildFile({
      name: 'education.sql',
      language: 'sql',
      modeLabel: 'SQL',
      iconType: 'sql',
      lines: educationLines,
      readerData: educationReaderData,
      modified: '2026-12-17 17:55'
    }),
    buildFile({
      name: 'profile.png',
      language: 'image',
      modeLabel: 'PNG Image',
      iconType: 'img',
      type: 'image',
      size: 610217,
      src: './profile.png',
      caption: null,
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
      modified: '2026-12-17 17:55'
    }),
    buildFile({
      name: '.gitconfig',
      language: 'ini',
      modeLabel: 'Git Config',
      iconType: 'cfg',
      hidden: true,
      plainLines: gitconfigPlain,
      modified: '2026-12-17 17:55'
    })
  ];

  const FILE_MAP = {};
  FILES.forEach(function (file) {
    FILE_MAP[file.name] = file;
  });

  const VISIBLE_FILES = FILES.filter(function (f) { return !f.hidden; });

  const GIT_LOG = [
    { hash: 'c4f9e21', ref: 'HEAD -> deploy/pages', date: '2026-12-17', msg: 'feat(ui): Floating Islands VS Code shell, Reader View & MINGW64 prompt' },
    { hash: 'a8f3d12', ref: '', date: '2026-12-17', msg: 'docs(projects): add SPARK, Moallem AI, CorAeroExam, LmsApp & widgets' },
    { hash: '7c4e910', ref: '', date: '2026-12-17', msg: 'feat(projects): publish 8 live web apps under *.moe.is-a.dev' },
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
    'spark': null,
    'moallem-ai': null,
    'lmsapp': null,
    'coraeroexam': null
  };

  const FORTUNES = [
    'Ship clean interfaces, keep secrets out of git, and verify in the browser.',
    'Arabic UI localization and SharePoint webhooks turn search into something teams actually use.',
    'GPA 3.81 / 4.00 at AOU + CS50x + CS50W + CS50AI = still learning every day.',
    'Reader-friendly code is code that respects whoever reads it next.',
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
