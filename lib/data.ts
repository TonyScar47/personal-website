export const social = {
  github: 'https://github.com/TonyScar47',
  linkedin: 'https://www.linkedin.com/in/anthony-scarano',
  credly: 'https://www.credly.com/users/antonio-scarano',
  email: 'scaranoantonio2004@gmail.com',
};

export const roles = [
  'CTF player',
  'CS & Automation Eng @ PoliBa',
  'National Finalist @ CINI CyberChallenge.IT 2026',
  'Linux ricer',
];

export const skills = {
  core: ['C / C++', 'Python', 'Bash', 'Git'],
  security: ['Web', 'Network', 'Pwn / bin-exp', 'Access control', 'OSINT'],
};

export type Project = {
  name: string;
  featured?: boolean;
  desc: string;
  tags: string[];
  href: string;
};

export const projects: Project[] = [
  {
    name: 'Cyb3rChall3ng3',
    featured: true,
    desc: 'CTF writeups from my CyberChallenge.IT training, covering web, network, access control and OSINT challenges. Each one walks through the methodology step by step.',
    tags: ['CTF', 'writeups', 'web', 'OSINT'],
    href: 'https://github.com/TonyScar47/Cyb3rChall3ng3',
  },
  {
    name: 'arch-hypr-rice',
    desc: 'Automated Arch Linux setup built around Hyprland and themed with Catppuccin Mocha. Dotfiles are deployed with GNU Stow, with an optional CTF toolchain.',
    tags: ['Linux', 'Hyprland', 'dotfiles'],
    href: 'https://github.com/TonyScar47/arch-hypr-rice',
  },
  {
    name: 'Windows_11_AutoCustomizer',
    desc: 'Scripts that configure and debloat a fresh Windows 11 install so it is ready to use.',
    tags: ['automation', 'Windows', 'scripting'],
    href: 'https://github.com/TonyScar47/Windows_11_AutoCustomizer',
  },
];

export type Credential = {
  name: string;
  issuer: string;
  image: string;
  date?: string;
};

export const certificates: Credential[] = [
  {
    name: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    image: '/certificates/ccna-intro-to-networks.png',
    date: 'Apr 29, 2021',
  },
  {
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    image: '/certificates/intro-to-cybersecurity.png',
    date: 'Dec 6, 2020',
  },
  {
    name: 'Cybersecurity Fundamentals',
    issuer: 'IBM SkillsBuild',
    image: '/certificates/cybersecurity-fundamentals.png',
    date: 'Aug 5, 2026',
  },
  {
    name: 'Vulnerability Management',
    issuer: 'IBM SkillsBuild',
    image: '/certificates/vulnerability-management.png',
  },
  {
    name: 'Governance, Risk, Compliance, and Data Privacy',
    issuer: 'IBM SkillsBuild',
    image: '/certificates/grc-data-privacy.png',
  },
  {
    name: 'System and Network Security',
    issuer: 'IBM SkillsBuild',
    image: '/certificates/system-network-security.png',
  },
  {
    name: 'Cloud Security',
    issuer: 'IBM SkillsBuild',
    image: '/certificates/cloud-security.png',
  },
  {
    name: 'Incident Response and Systems Forensics',
    issuer: 'IBM SkillsBuild',
    image: '/certificates/incident-response-forensics.png',
  },
];

export const courses: Credential[] = [
  {
    name: 'Turn Ideas Into Prototypes With Vibe Coding',
    issuer: 'IBM SkillsBuild',
    image: '/certificates/vibe-coding.png',
  },
];
