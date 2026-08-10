export type Social = { label: string; href: string };

export type Project = {
  name: string;
  description: string;
  href: string | null;
  note?: string;
};

export type Role = {
  company: string;
  title: string;
  dates: string;
  summary: string;
};

export const site: {
  name: string;
  title: string;
  description: string;
  email: string;
  bio: string;
  socials: Social[];
  experience: Role[];
  projects: Project[];
} = {
  name: 'Hardik Modi',
  title: 'Hardik Modi — hardikm.com',
  description:
    'Software Engineer @ PwC. Building enterprise AI agents for Adobe.',
  email: 'hardikm5199@gmail.com',
  bio: 'Software Engineer @ PwC. Building enterprise AI agents for Adobe.',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/hardikm-5199',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/hardikmodi5/',
    },
    {
      label: 'X',
      href: 'https://x.com/hardikse',
    },
  ],
  experience: [
    {
      company: 'PwC',
      title: 'Senior Associate',
      dates: 'Apr 2026 – Present',
      summary: 'Enterprise AI agents for Adobe — Python, FastAPI, LangChain, MCP.',
    },
    {
      company: 'Encora',
      title: 'Senior Software Engineer',
      dates: 'May 2025 – Nov 2025',
      summary: 'Automation platforms with Node.js and React; cut ticket backlogs heavily.',
    },
    {
      company: 'Accenture',
      title: 'Application Development Analyst',
      dates: 'Feb 2021 – May 2025',
      summary:
        'Enterprise apps with React, SharePoint, .NET; Teams bot and intranet work.',
    },
  ],
  projects: [
    {
      name: 'presage(open source)',
      description: 'OpenTelemetry-native observability on ClickHouse',
      href: 'https://github.com/hardikm-5199/presage',
    },
    {
      name: 'indieappshub',
      description: 'Hub for discovering indie apps (under development)',
      href: 'https://indieappshub.com',
    },
    {
      name: 'SnipCat',
      description: 'Floating text highlighter for saving lines while browsing',
      href: 'https://chromewebstore.google.com/detail/aoakkonjjeeoggpkmdchkdelbhdiamcf?utm_source=item-share-cb',
      note: 'Public — built for my girlfriend',
    },
    {
      name: 'CycleSync',
      description: 'Personal cycle tracking companion',
      href: null,
      note: 'Private — built for my girlfriend',
    },
    {
      name: 'salon-booking-system',
      description: 'Salon scheduling and booking',
      href: 'https://github.com/hardikm-5199/salon-booking-system',
    },
    {
      name: 'journalai',
      description: 'AI journal that listens and talks about your day',
      href: 'https://github.com/hardikm-5199/journalai',
      note: 'Abandoned',
    },
    {
      name: 'research_agent',
      description: 'Multi-agent research with CrewAI / AgentStack',
      href: 'https://github.com/hardikm-5199/research_agent',
      note: 'Introductory learning project',
    },
    {
      name: 'Fitness-Agent',
      description: 'Workout, nutrition, and motivation companion',
      href: 'https://github.com/hardikm-5199/Fitness-Agent',
      note: 'Introductory learning project',
    },
  ],
};
