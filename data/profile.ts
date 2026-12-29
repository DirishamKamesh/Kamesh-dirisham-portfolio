export interface ProfileConfig {
  fullName: string;
  initials: string;
  roleTitle: string;
  positioning: string;
  heroHeadline: string;
  heroSupportingCopy: string;
  location: {
    city: string;
    state: string;
    country: string;
    display: string;
  };
  education: {
    degree: string;
    field: string;
    institution: string;
    institutionShort: string;
    currentYear: string;
    expectedGraduation: number;
    summary: string;
  };
  contact: {
    email: string;
    github: string;
    githubUrl: string;
    githubUsername: string;
    linkedin: string;
    linkedinUrl: string;
    linkedinHandle: string;
    leetcodeUrl: string;
    leetcodeHandle: string;
    codechefUrl: string;
    codechefHandle: string;
    instagramUrl: string;
    instagramHandle: string;
  };
  resume: {
    available: boolean;
    url: string;
    fileName: string;
    statusNote: string;
  };
  certifications: {
    title: string;
    status: string;
    coursework: string;
  }[];
  achievements: {
    label: string;
    title: string;
    detail: string;
  }[];
  siteUrl: string;
  aboutNarrative: {
    lead: string;
    paragraphs: string[];
    longTermDirection: string[];
  };
  engineeringProcess: {
    step: string;
    title: string;
    summary: string;
    deliverable: string;
  }[];
}

export const RESUME_PDF_URL =
  '/assets/aistudio/Dirisham_Kamesh___Frontend_Developer_Intern_Resume__1__9dca12ff.pdf';
export const RESUME_PDF_FILENAME =
  'Dirisham_Kamesh_Frontend_Developer_Intern_Resume.pdf';

export const profileData: ProfileConfig = {
  fullName: 'Dirisham Kamesh',
  initials: 'DK',
  roleTitle: 'Frontend Developer Intern Candidate',
  positioning: 'Frontend Development · React.js & JavaScript · CS Undergraduate',
  heroHeadline: 'Clean interfaces engineered for real-world software.',
  heroSupportingCopy:
    "Computer Science Engineering undergraduate at Vignan's Institute of Information Technology building responsive web applications with HTML5, CSS3, JavaScript, and React.js, supported by foundational Data Structures and Algorithms in Java and C. Seeking a paid Frontend Developer Internship to contribute clean UI code and build production software.",
  location: {
    city: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    country: 'India',
    display: 'Visakhapatnam, Andhra Pradesh, India',
  },
  education: {
    degree: 'B.Tech',
    field: 'Computer Science and Engineering',
    institution: "Vignan's Institute of Information Technology (VIIT)",
    institutionShort: 'VIIT · Duvvada, Visakhapatnam',
    currentYear: 'Undergraduate',
    expectedGraduation: 2029,
    summary:
      "B.Tech CSE, Vignan's Institute of Information Technology (VIIT) · Expected 2029",
  },
  contact: {
    email: 'kameshdirisham@gmail.com',
    github: 'https://github.com/DirishamKamesh',
    githubUrl: 'https://github.com/DirishamKamesh',
    githubUsername: 'DirishamKamesh',
    linkedin: 'https://www.linkedin.com/in/dirishamkamesh/',
    linkedinUrl: 'https://www.linkedin.com/in/dirishamkamesh/',
    linkedinHandle: 'in/dirishamkamesh',
    leetcodeUrl: 'https://leetcode.com/u/Kamesh_1/',
    leetcodeHandle: 'Kamesh_1',
    codechefUrl: 'https://www.codechef.com/users/kaamesh_1',
    codechefHandle: 'kaamesh_1',
    instagramUrl: 'https://www.instagram.com/kamesh.246/',
    instagramHandle: 'kamesh.246',
  },
  resume: {
    available: true,
    url: RESUME_PDF_URL,
    fileName: RESUME_PDF_FILENAME,
    statusNote:
      'Updated 1-page Frontend Developer Intern resume covering HTML5, CSS3, JavaScript, React.js, Java, C, C++, Python, Git/GitHub, DSA fundamentals, HackMate, Repo-Riddle, PGDCA certification, and 5 hackathons.',
  },
  certifications: [
    {
      title: 'Post Graduate Diploma in Computer Applications (PGDCA)',
      status: 'Completed',
      coursework: 'C, C++, Java, Python',
    },
  ],
  achievements: [
    {
      label: 'Hackathons',
      title: 'Participated in 5 Hackathons',
      detail:
        'Collaborated in teams to build and present functional software prototypes under time constraints.',
    },
  ],
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://kameshdirisham.vercel.app',
  aboutNarrative: {
    lead: 'Building responsive frontend interfaces grounded in computer science fundamentals.',
    paragraphs: [
      "I am a Computer Science and Engineering undergraduate at Vignan's Institute of Information Technology (VIIT) in Duvvada, Visakhapatnam (Expected 2029). I focus on building responsive web applications with HTML5, CSS3, JavaScript, and React.js—and am seeking a paid Frontend Developer Internship to contribute clean UI code to production software.",
      'Through projects like HackMate (a live hackathon collaboration and role-compatibility platform) and Repo-Riddle (an interactive codebase exploration workspace), I focus on clear component structure, maintainable state management, responsive layouts, and accessible interactions.',
      'Beyond frontend engineering, I hold a Post Graduate Diploma in Computer Applications (PGDCA) covering C, C++, Java, and Python, practice foundational Data Structures and Algorithms (Arrays, Strings, Searching, Sorting) on LeetCode and CodeChef, and have participated in 5 hackathons.',
    ],
    longTermDirection: [
      'Production Frontend Engineering (HTML5, CSS3, JavaScript, React.js)',
      'Component Architecture & Responsive UI Systems',
      'Data Structures & Algorithms (Arrays, Strings, Searching, Sorting)',
      'Collaborative Software Delivery & Codebase Exploration Tools',
    ],
  },
  engineeringProcess: [
    {
      step: '01',
      title: 'Understand the problem and user flow',
      summary:
        'Clarify core user requirements, target devices, content hierarchy, and technical constraints before writing UI code.',
      deliverable: 'Scope & user flow notes',
    },
    {
      step: '02',
      title: 'Plan the layout and component structure',
      summary:
        'Define typographic scale, responsive grid rules, design tokens, and component boundaries so logic and UI stay maintainable.',
      deliverable: 'Component hierarchy & tokens',
    },
    {
      step: '03',
      title: 'Build modular, semantic interfaces',
      summary:
        'Implement clean HTML5, CSS3, JavaScript, and React components with predictable state, clear props, and resilient empty states.',
      deliverable: 'Reusable UI components',
    },
    {
      step: '04',
      title: 'Add purposeful feedback and interactions',
      summary:
        'Layer clear hover, focus, active, and transition states with reduced-motion support rather than distracting decoration.',
      deliverable: 'Interactive state feedback',
    },
    {
      step: '05',
      title: 'Check responsiveness and accessibility',
      summary:
        'Test across narrow mobile viewports through wide desktops, verifying keyboard navigation, focus rings, contrast, and validation.',
      deliverable: 'Responsive & WCAG check',
    },
    {
      step: '06',
      title: 'Review, refine, and ship',
      summary:
        'Remove dead code, verify production builds, double-check Git history and documentation, and deliver clean pull-ready code.',
      deliverable: 'Verified build & README',
    },
  ],
};
