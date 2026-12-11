export const profile = {
  email: 'basakarnab666@gmail.com',
  github: 'https://github.com/arnabbasak01',
  linkedin: 'https://www.linkedin.com/in/arnab-basak-10b806321/',
};

interface Project {
  name: string;
  category: string;
  theme: 'stack' | 'editor' | 'pilot';
  summary: string;
  tags: string[];
  live?: string;
  source?: string;
}

export const projects: Project[] = [
  {
    name: 'AscelStack',
    category: 'Company & marketing',
    theme: 'stack',
    summary: 'I serve as Chief Marketing Officer at AscelStack, helping the team communicate its work and build its presence with clients and partners.',
    tags: ['Marketing', 'Brand strategy'],
    live: 'https://ascelstack.com',
  },
  {
    name: 'Kernel Base',
    category: 'Developer tools',
    theme: 'editor',
    summary: 'A macOS code editor that brings AI-assisted development, terminal access, and Git into a single workspace.',
    tags: ['Electron', 'React', 'TypeScript', 'Monaco Editor'],
    source: 'https://github.com/arnabbasak01/KERNELBASE',
  },
  {
    name: 'GigPilot AI',
    category: 'AI product',
    theme: 'pilot',
    summary: 'An AI toolkit for freelancers that helps draft proposals, improve gig listings, and research pricing.',
    tags: ['Astro', 'Starlight', 'OpenAPI'],
    source: 'https://github.com/arnabbasak01/GigPilotAi-DOCS',
  },
];