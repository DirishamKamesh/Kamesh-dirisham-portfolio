export type SkillTier = 'Used in projects' | 'Coursework & DSA';

export interface SkillItem {
  name: string;
  tier: SkillTier;
  context: string;
}

export interface SkillCategoryGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface FrontendToolkitItem {
  id: 'html5' | 'css3' | 'javascript' | 'react' | 'git';
  index: string;
  name: string;
  badge: string;
  role: string;
  description: string;
  verifiedIn: string[];
  accentColor: string;
}

export const frontendToolkitItems: FrontendToolkitItem[] = [
  {
    id: 'html5',
    index: '01',
    name: 'HTML5',
    badge: 'Markup',
    role: 'Semantic Page Structure',
    description:
      'Accessible, structured markup for responsive project listings, team-formation forms, and discussion interfaces.',
    verifiedIn: ['HackMate', 'My_FSD_journey'],
    accentColor: '#E63946',
  },
  {
    id: 'css3',
    index: '02',
    name: 'CSS3',
    badge: 'Styling',
    role: 'Responsive Layouts',
    description:
      'Clean styling, Flexbox/Grid layouts, and visual hierarchy that adapt smoothly across mobile and desktop screens.',
    verifiedIn: ['HackMate', 'My_FSD_journey'],
    accentColor: '#457B9D',
  },
  {
    id: 'javascript',
    index: '03',
    name: 'JavaScript',
    badge: 'Language',
    role: 'Interactivity & Logic',
    description:
      'DOM updates, event handling, filtering, and client-side role-compatibility scoring for interactive web apps.',
    verifiedIn: ['HackMate', 'My_FSD_journey'],
    accentColor: '#A8DADC',
  },
  {
    id: 'react',
    index: '04',
    name: 'React.js',
    badge: 'UI Library',
    role: 'Component Architecture',
    description:
      'Reusable components, hooks, and interactive workspace views for exploring codebases and engineering challenges.',
    verifiedIn: ['Repo-Riddle'],
    accentColor: '#A8DADC',
  },
  {
    id: 'git',
    index: '05',
    name: 'Git & GitHub',
    badge: 'Tools',
    role: 'Version Control',
    description:
      'Commit history, branching, public repository hosting, and collaborative workflows across hackathons and coursework.',
    verifiedIn: ['HackMate', 'Repo-Riddle'],
    accentColor: '#E63946',
  },
];

export const skillCategoryGroups: SkillCategoryGroup[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend',
    subtitle:
      'Core web technologies used to build responsive, accessible user interfaces.',
    skills: [
      {
        name: 'HTML5',
        tier: 'Used in projects',
        context:
          'Semantic page structure and responsive views across HackMate and web foundation exercises',
      },
      {
        name: 'CSS3',
        tier: 'Used in projects',
        context:
          'Responsive layouts, grid systems, and clean visual styling in HackMate and My_FSD_journey',
      },
      {
        name: 'JavaScript',
        tier: 'Used in projects',
        context:
          'Role-compatibility scoring, interactive team formation, and DOM logic in HackMate',
      },
      {
        name: 'React.js',
        tier: 'Used in projects',
        context:
          'Modular workspace components and interactive challenge UI in Repo-Riddle and FacuLynk',
      },
    ],
  },
  {
    id: 'programming-languages',
    index: '02',
    title: 'Programming Languages',
    subtitle:
      'Languages applied across web projects, PGDCA coursework, and Data Structures & Algorithms practice.',
    skills: [
      {
        name: 'JavaScript',
        tier: 'Used in projects',
        context:
          'Primary browser scripting language for HackMate and frontend web development',
      },
      {
        name: 'Java',
        tier: 'Coursework & DSA',
        context:
          'Foundational DSA in DSA_questions_java, LeetCode practice, and PGDCA coursework',
      },
      {
        name: 'C',
        tier: 'Coursework & DSA',
        context:
          'Foundational Data Structures & Algorithms practice and PGDCA coursework',
      },
      {
        name: 'C++',
        tier: 'Coursework & DSA',
        context: 'Programming coursework completed under PGDCA certification',
      },
      {
        name: 'Python',
        tier: 'Coursework & DSA',
        context: 'Programming coursework completed under PGDCA certification',
      },
    ],
  },
  {
    id: 'tools-cs-fundamentals',
    index: '03',
    title: 'Tools & CS Fundamentals',
    subtitle:
      'Version control workflows and foundational problem-solving topics supporting day-to-day engineering.',
    skills: [
      {
        name: 'Git',
        tier: 'Used in projects',
        context:
          'Source control, branching, and incremental commits across personal and hackathon projects',
      },
      {
        name: 'GitHub',
        tier: 'Used in projects',
        context:
          'Public repository hosting, collaboration, and SHA-based ingestion integration in Repo-Riddle',
      },
      {
        name: 'Data Structures & Algorithms',
        tier: 'Coursework & DSA',
        context:
          'Foundational practice covering Arrays, Strings, Searching, and Sorting in Java and C',
      },
    ],
  },
];
