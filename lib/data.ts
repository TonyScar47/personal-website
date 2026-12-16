export const site = {
  url: 'https://tonyscar47.pages.dev',
  name: 'Antonio Scarano',
  handle: 'TonyScar47',
};

export const social = {
  github: 'https://github.com/TonyScar47',
  linkedin: 'https://www.linkedin.com/in/anthony-scarano',
  credly: 'https://www.credly.com/users/antonio-scarano',
  email: 'scaranoantonio2004@gmail.com',
};

const writeups =
  'https://github.com/TonyScar47/Cyb3rChall3ng3/blob/main/Challenges/Training%20Challenges';

export const skills = [
  { label: 'Languages', items: ['C / C++', 'Python', 'Bash'] },
  { label: 'Security', items: ['Web', 'Network', 'Access control', 'Pwn / bin-exp', 'OSINT'] },
  { label: 'Tools', items: ['Git', 'Wireshark', 'nmap', 'Insomnia', 'Docker'] },
];

export type Challenge = {
  name: string;
  category: string;
  story: string[];
  board?: boolean;
  href: string;
};

export const challenges: Challenge[] = [
  {
    name: 'Dreamliner',
    category: 'Network',
    story: [
      'A packet capture of someone landing a plane in a browser game. I replayed the game on the live server and could not get the plane onto the runway.',
      'Then I did the maths. Every command moves the plane by an odd number of cells, and ten odd moves always add up to an even number. Plane on 23, runway on 0: that board cannot be won.',
      'I asked the server for a new board until the two cells had the same parity, and landed.',
    ],
    board: true,
    href: `${writeups}/NetworkSecurity1/NS_1.07_Dreamliner.md`,
  },
  {
    name: 'Undocumented instruction',
    category: 'Hardware',
    story: [
      'The processor manual lists 17 instructions. The control unit decodes 18.',
      'The names in the VHDL were scrambled on purpose, so I identified each instruction by its control word. The extra one looks like an ordinary branch, but it jumps to an address taken from a register.',
    ],
    href: `${writeups}/HardwareSecurity1/HW_1.03_UndocumentedInstruction.md`,
  },
  {
    name: '302camo',
    category: 'Web',
    story: [
      'An image proxy signs every URL, so I could not point it at localhost myself.',
      'I gave it a URL on my own server, which it signed, and my server answered with a redirect to localhost. The proxy checked the signature once and followed the redirect without asking again.',
    ],
    href: `${writeups}/WebSecurity1/WS_1.06_302camo.md`,
  },
];

export type Project = {
  name: string;
  summary: string;
  details: string[];
  href: string;
  screenshot?: boolean;
};

export const projects: Project[] = [
  {
    name: 'Cyb3rChall3ng3',
    summary: 'My CyberChallenge.IT training, written up one challenge at a time.',
    details: [
      'It covers web, network, hardware, access control and OSINT. Only the challenges I solved are there, so the numbering has gaps.',
      'Each training writeup goes from the first look at the target to the exploit, and ends with what I learned.',
    ],
    href: 'https://github.com/TonyScar47/Cyb3rChall3ng3',
  },
  {
    name: 'Windows 11 AutoCustomizer',
    summary: 'A step-by-step guide to theming Windows 11 with Catppuccin.',
    details: [
      'Cursors, File Explorer blur, system theme and Spotify, each section independent from the others. Despite the name it is still a manual guide: automating parts of it is the long-term plan.',
    ],
    href: 'https://github.com/TonyScar47/Windows_11_AutoCustomizer',
  },
  {
    name: 'arch-hypr-rice',
    summary: 'The scripts that set up my Arch Linux desktop on top of a base install.',
    details: [
      'Two Bash scripts: one installs Hyprland, Waybar and the rest of the desktop, the other adds the CTF tools. They can be run again on a system that already has them.',
      'The dotfiles are linked with GNU Stow, so a change on my machine is already a change in the repository.',
    ],
    href: 'https://github.com/TonyScar47/arch-hypr-rice',
    screenshot: true,
  },
];

export type Credential = {
  name: string;
  image: string;
  date?: string;
};

export type Issuer = {
  name: string;
  items: Credential[];
};

export const certificates: Issuer[] = [
  {
    name: 'IBM SkillsBuild',
    items: [
      {
        name: 'Cybersecurity Fundamentals',
        image: '/certificates/cybersecurity-fundamentals.webp',
        date: 'Aug 5, 2026',
      },
      {
        name: 'Vulnerability Management',
        image: '/certificates/vulnerability-management.webp',
      },
      {
        name: 'Governance, Risk, Compliance, and Data Privacy',
        image: '/certificates/grc-data-privacy.webp',
      },
      {
        name: 'System and Network Security',
        image: '/certificates/system-network-security.webp',
      },
      {
        name: 'Cloud Security',
        image: '/certificates/cloud-security.webp',
      },
      {
        name: 'Incident Response and Systems Forensics',
        image: '/certificates/incident-response-forensics.webp',
      },
    ],
  },
  {
    name: 'Cisco Networking Academy',
    items: [
      {
        name: 'CCNA: Introduction to Networks',
        image: '/certificates/ccna-intro-to-networks.webp',
        date: 'Apr 29, 2021',
      },
      {
        name: 'Introduction to Cybersecurity',
        image: '/certificates/intro-to-cybersecurity.webp',
        date: 'Dec 6, 2020',
      },
    ],
  },
];

export const courses: Issuer[] = [
  {
    name: 'IBM SkillsBuild',
    items: [
      {
        name: 'Turn Ideas Into Prototypes With Vibe Coding',
        image: '/certificates/vibe-coding.webp',
      },
    ],
  },
];
