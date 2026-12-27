// TODO(confirm): confirm "Three hackathon awards" wording (vs "Three hackathon wins").
export const profile =
  'Product Systems Engineer. I make sensors, models, and services work as one system, and ship them end to end: autonomy and embedded stacks, data pipelines, and production web platforms. Three hackathon awards, a Canada-Wide Science Fair medal, two internships, and a Linux distribution with 1,300+ downloads.'

export const links = [
  { label: 'malekhammoud.com', href: 'https://malekhammoud.com', primary: true },
  { label: 'linkedin.com/in/malekhammoud', href: 'https://www.linkedin.com/in/malekhammoud/' },
  { label: 'github.com/malekhammoud', href: 'https://github.com/malekhammoud' },
  { label: 'devpost.com/malekhammoud', href: 'https://devpost.com/malekhammoud' },
]

export const skills = [
  {
    label: 'Languages',
    items: [
      'Python',
      'C++',
      'Java',
      'TypeScript',
      'JavaScript',
      'SQL (PostgreSQL)',
      'Bash',
      'HTML/CSS',
    ],
  },
  {
    label: 'Systems & Embedded',
    items: [
      'Linux (Arch/Debian)',
      'QNX/RTOS',
      'ROS2',
      'ArduPilot/MAVLink',
      'Gazebo',
      'Raspberry Pi',
      'Pixhawk',
    ],
  },
  {
    label: 'Full-Stack & Backend',
    items: [
      'React',
      'React Native',
      'Node.js',
      'Express',
      'FastAPI',
      'REST APIs',
      'Web Scraping Pipelines',
      'Storybook',
    ],
  },
  {
    label: 'AI & Machine Learning',
    items: [
      'Computer Vision (YOLOv5, PyTorch, TensorFlow Lite)',
      'Multimodal LLMs',
      'Local LLM Inference (MLX-LM)',
      'Scikit-learn',
      'Pandas',
    ],
  },
  {
    label: 'Cloud, Security & Tooling',
    items: [
      'Docker',
      'Azure',
      'Git',
      'AppSec (RBAC/Auth)',
      'Bugcrowd (VRT/CVSS 3.1)',
    ],
  },
]

export const experience = [
  {
    company: 'Outley.ai',
    location: 'Remote',
    title: 'Technical Co-founder & Lead Engineer',
    dates: 'Ended Sep 2026',
    notes: [
      'Owned architecture, infrastructure, and the production pipeline for an autonomous go-to-market agent (buyer identification, outreach, video-ad creative, meeting booking), including a self-hosted LLM inference stack (MLX-LM behind a custom Python router with auth, model management, and crash recovery).',
      'Built the outbound layer: multi-tenant Smartlead integration, self-hosted SMTP verification (Reacher) across multi-IP hosting, and DKIM-authenticated mailbox provisioning.',
      "Shut down in Sep 2026 with no customers. The product promised to do your marketing but couldn't market itself: emails were delivered and read, but nobody converted. Lessons: autonomous sales needs a human in the loop, and distribution has to be proven before you build.",
    ],
  },
  {
    company: 'Playtoon IT, Inc.',
    location: 'Remote',
    title: 'Full-Stack Developer Intern',
    start: 'Mar 2025',
    end: 'Aug 2025',
    notes: [
      'Shipped production features for an interactive web platform on a 15-member team, from spec through code review to release.',
      'Redesigned UI state workflows to cut redundant re-renders and streamline the feature-release feedback loop for the team.',
      'Built secure, automated media upload pipelines with real-time profanity filtering, replacing manual moderation.',
    ],
  },
  {
    company: 'Bryck Technologies',
    location: 'Remote',
    title: 'Software Developer Intern',
    start: 'Sep 2024',
    end: 'Jan 2025',
    notes: [
      'Owned a full-stack internal enterprise web application end-to-end, from design through production deployment, becoming the team’s primary point of contact for the system post-launch.',
      'Architected a reusable React component library in Storybook, cutting duplicate UI work across features and standardizing front-end patterns for the rest of the team.',
      'Managed PostgreSQL schema migrations in an Agile workflow, keeping releases backward-compatible with zero downtime.',
    ],
  },
]

export const projects = [
  {
    group: 'Autonomous & Embedded Systems',
    name: 'Shadow Stalker',
    accolade: '1st Place (Sponsor Track), Hack the North 2026',
    role: 'Lead, Infrastructure & Integration',
    stack: 'Python, ArduPilot, MAVLink, Gazebo, PyTorch',
    start: 'Sep 2026',
    end: null,
    href: 'https://github.com/malekhammoud/Drone-Sim',
    hrefLabel: 'Source',
    notes: [
      'Led infrastructure and integration for a 4-person team (Dominion Dynamics sponsor track winner) building a fleet-wide search system that autonomously located a moving vessel in a live Gazebo/ArduPilot Arctic simulation.',
      'Built arcticlib, a shared telemetry/vision abstraction over MAVLink with one synchronized simulation clock, letting three teammates build detection, tracking, and planning in parallel with zero integration conflicts.',
      'Engineered pixel-to-GPS geolocation via camera-ray trigonometry and WGS84 geodesics, calibrating sensor mount angle to cut median localization error from 79m to 38m, then to 12.4m (2.2m best) after a fixed-wing-to-quadcopter handoff.',
    ],
  },
  {
    group: 'Autonomous & Embedded Systems',
    name: 'Drone Litter Mapping & Recovery System',
    // TODO(confirm): confirm whether the litter paper was published anywhere and name the venue.
    accolade: 'Research Paper',
    role: 'Creator & Lead Developer',
    stack: 'ArduPilot, Pixhawk, YOLOv5, Postgres, React Native, ROS2',
    start: '2025',
    end: null,
    href: '/projects/litter-detection',
    hrefLabel: 'Case study',
    notes: [
      'Built a full-stack autonomy pipeline: an ArduPilot/Pixhawk F450 quadcopter flying GPS waypoint surveys, a YOLOv5 detector reaching 90% field accuracy, and a Postgres API rendering GPS-tagged litter on a React Native map.',
      'Held ~1 m loiter and landing accuracy with a 500 g payload, and designed a separate ROS2 walking robot for recovery (prototype, not integrated).',
    ],
  },
  {
    group: 'Autonomous & Embedded Systems',
    name: 'GreenGuardian',
    accolade: 'Bronze Medal, Canada-Wide Science Fair 2024',
    role: 'Creator',
    stack: 'TensorFlow Lite, Computer Vision, Robotics',
    start: '2024',
    end: null,
    href: '/projects/greenguardian',
    hrefLabel: 'Case study',
    notes: [
      'Built an autonomous rover that finds invasive weeds with on-device TensorFlow Lite vision and spot-sprays only the weed.',
    ],
  },
  {
    group: 'Autonomous & Embedded Systems',
    name: 'Basil Home AI (Smart Appliance Prototype)',
    accolade: 'Hack the 6ix Winner',
    role: 'Co-Creator & Embedded/AI Developer',
    stack: 'QNX RTOS, YOLOv5, Multimodal LLMs',
    start: 'Jul 2025',
    end: null,
    href: 'https://basilhome.ca/',
    hrefLabel: 'basilhome.ca',
    notes: [
      'Engineered an AI smart appliance system on QNX RTOS/Raspberry Pi, training YOLOv5 vision models for real-time inventory tracking and integrating multimodal LLM pipelines for expiry-ranked recipe generation.',
      'Awarded Deloitte’s “Best Use of AI for Green” at Hack the 6ix for embedded resource efficiency and practical utility.',
    ],
  },
  {
    group: 'Software Platforms & Data',
    name: 'IsMyTripSafe',
    accolade: 'Full-Stack / Automated Data Pipeline',
    role: 'Creator & Lead Developer',
    stack: 'Python, Web Scraping, Programmatic SEO',
    start: '2026',
    end: null,
    href: 'https://ismytripsafe.com',
    hrefLabel: 'ismytripsafe.com',
    notes: [
      'Built a destination-safety platform serving 2,000+ monthly users that scores 1,000+ cities from 0 to 100 using government advisories and live web research.',
      'Built automated pipelines that pull government datasets and travel advisories, generate each city report with a single model call, and feed a programmatic SEO layer that drives organic traffic.',
    ],
  },
  {
    group: 'Software Platforms & Data',
    name: 'Flow Arch (Linux OS)',
    accolade: 'SourceForge Rising Star Award',
    role: 'Lead Developer & Maintainer',
    stack: 'Arch Linux, Calamares, Shell Scripting',
    start: 'Dec 2025',
    end: 'Present',
    href: 'https://flowarch-os.github.io/',
    hrefLabel: 'flowarch-os.github.io',
    notes: [
      'Engineered a custom Arch Linux distribution with 1,300+ downloads, built with Arch ISO tooling and the Calamares installer and designed around enforced focus at the compositor level rather than an app-level timer.',
      'Awarded the SourceForge Rising Star Award for rapid open-source community adoption and distribution stability.',
    ],
  },
  {
    group: 'Software Platforms & Data',
    name: 'PANCAKESS',
    // TODO(confirm): add one sentence naming Malek's specific part on PANCAKESS (team of 4).
    accolade: '3rd Place, Sheridan Datathon 2026',
    role: 'Co-Creator, team of 4',
    stack: 'Python, scikit-learn, IBM Granite, FastAPI, React',
    start: 'Nov 2026',
    end: null,
    href: 'https://devpost.com/software/x-c90m7s',
    hrefLabel: 'devpost',
    notes: [
      'Co-built a CVE exploit-likelihood ranker (time-safe gradient-boosted model plus IBM Granite text embeddings) scoring 72,670 CVEs; in a 2025 backtest it reached AUC 0.874 against 0.707–0.768 for CVSS and EPSS baselines.',
      'Audited the data for leakage (NVD fields that gave away exploited CVEs) and validated with shuffled-label controls near chance, so reported results reflect only what a security team would have known at the time.',
    ],
  },
]

export const securityResearch = [
  'Independently run authorized Bugcrowd engagements against AI agents, MCP servers, and production APIs, applying VRT/CVSS 3.1 methodology in human-written disclosure reports.',
  'Intercom (Fin AI): zero-click PII exfiltration via indirect prompt injection in markdown rendering; triaged and awarded.',
  'LaunchDarkly: independently found a broken-access-control flaw exposing webhook signing secrets to low-privileged roles.',
  'Recorded Future MCP: prompt-injection chain into privileged write operations; active engagement.',
]

export const teams = [
  {
    org: 'MAC Formula Electric',
    location: 'McMaster University',
    role: 'Software Subteam Member',
    start: '2026',
    end: 'Present',
    notes: [
      'Leading the software-in-the-loop (SiL) testing effort for the team’s vehicle software, with CI/CD as the planned next step.',
    ],
  },
]

export const education = [
  {
    school: 'McMaster University',
    location: 'Hamilton, ON',
    programme: 'Honours Bachelor of Science in Computer Science (Co-op)',
    start: 'Sep 2026',
    end: 'Apr 2030 (Expected)',
    notes: [
      'Core Focus: Data Structures & Algorithms, Systems Programming, Software Engineering Methodologies.',
    ],
  },
]

export const awards = [
  {
    label: 'Hackathons & Industry',
    items: [
      '1st Place, Dominion Dynamics Track, Hack the North 2026',
      'Finalist (Top 32 of 250+), Hack the North 2025',
      '3rd Place, Sheridan Datathon 2026',
      'Winner, Deloitte “Best Use of AI for Green”, Hack the 6ix 2025',
      'Rising Star Award, SourceForge (Flow Arch)',
    ],
  },
  {
    label: 'Academic & Scientific',
    items: ['Bronze Medal, Canada-Wide Science Fair 2024'],
  },
]
