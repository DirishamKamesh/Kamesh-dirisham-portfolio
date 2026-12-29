export type ProjectFilterCategory =
  | 'All Work'
  | 'Frontend & UI'
  | 'Developer Tooling';

export type ProjectVisualVariant = 'hackmate' | 'repo-riddle';

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  repoName: string;
  tagline: string;
  shortDescription: string;
  category: string;
  filterCategory: Exclude<ProjectFilterCategory, 'All Work'>;
  statusLabel: string;
  authenticityNote: string;
  year: string;
  repoUrl: string | null;
  liveDemoUrl: string | null;
  liveDemoLabel?: string;
  demoVerificationNote: string;
  visualVariant: ProjectVisualVariant;
  technologies: string[];
  purposeAndProblem: {
    overview: string;
    problemStatement: string;
  };
  contributionSummary: string;
  implementedFeatures: {
    title: string;
    detail: string;
    sourceEvidence: string;
  }[];
  plannedOrConceptualFeatures: string[];
  technicalArchitecture: {
    layer: string;
    stack: string;
    details: string;
  }[];
  engineeringDecisions: {
    decision: string;
    rationale: string;
  }[];
  limitationsAndNotes: string[];
  visualCaption: string;
}

export interface SecondaryRepository {
  name: string;
  title: string;
  category: string;
  locationOrPath: string;
  description: string;
  technologies: string[];
  repoUrl: string | null;
  liveDemoUrl?: string | null;
  liveDemoLabel?: string;
  statusNote: string;
}

export const featuredProjects: ProjectCaseStudy[] = [
  {
    slug: 'hackmate',
    index: '01',
    title: 'HackMate',
    subtitle: 'Hackathon Collaboration & Skill-Matching Platform',
    repoName: 'HackMate',
    tagline:
      'Student networking and team-formation web application featuring role-compatibility scoring to match hackathon teammates by skills and roles.',
    shortDescription:
      'Helps hackathon participants form balanced teams through role-compatibility scoring, alongside responsive interfaces for browsing project ideas, joining community discussions, and organizing teams.',
    category: 'Frontend & Student Collaboration',
    filterCategory: 'Frontend & UI',
    statusLabel: 'Live Web App · Public GitHub Repo',
    authenticityNote:
      'Deployed live on Netlify with public source code on GitHub; the widget below is a client-side UI simulation of the role-compatibility workflow.',
    year: '2026',
    repoUrl: 'https://github.com/DirishamKamesh/HackMate',
    liveDemoUrl: 'https://hackmatev1.netlify.app',
    liveDemoLabel: 'Live Demo',
    demoVerificationNote:
      'Live web application available at hackmatev1.netlify.app with full source published at github.com/DirishamKamesh/HackMate. The preview shown on this page is an interactive portfolio UI simulation.',
    visualVariant: 'hackmate',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    purposeAndProblem: {
      overview:
        'HackMate is a student networking and team-formation web application built to streamline how developers, designers, and problem-solvers find compatible hackathon teammates.',
      problemStatement:
        'Hackathon participants often lose valuable build hours searching across scattered chat groups for complementary roles. HackMate centralizes idea browsing, role-compatibility scoring, and team formation in a clean responsive interface.',
    },
    contributionSummary:
      'Developed the student networking and team-formation web application with role-compatibility scoring to match teammates by skills and roles, and built responsive frontend interfaces for browsing project ideas, participating in community discussions, and organizing hackathon teams.',
    implementedFeatures: [
      {
        title: 'Role-Compatibility Matching Workflow',
        detail:
          'Scores teammate compatibility based on complementary skills and desired hackathon roles to help students assemble balanced teams quickly.',
        sourceEvidence: 'Public HackMate repository · live deployment',
      },
      {
        title: 'Project Idea Discovery & Browsing',
        detail:
          'Responsive frontend views for exploring submitted hackathon project concepts and identifying teams looking for contributors.',
        sourceEvidence: 'HTML5, CSS3 & JavaScript UI views',
      },
      {
        title: 'Community Discussions & Team Organization',
        detail:
          'Interfaces supporting discussion threads and team coordination so members can align on roles and project scope early.',
        sourceEvidence: 'Live web app (hackmatev1.netlify.app)',
      },
    ],
    plannedOrConceptualFeatures: [
      'Expand role-filter presets and skill tagging across larger hackathon cohorts',
      'Add persistent real-time notifications for team invites and discussion replies',
      'Refine mobile ergonomics and keyboard navigation across team-formation cards',
    ],
    technicalArchitecture: [
      {
        layer: 'Markup & Semantics',
        stack: 'HTML5',
        details:
          'Accessible document structure for project listings, role profiles, and community discussion views.',
      },
      {
        layer: 'Layout & Responsive Styling',
        stack: 'CSS3',
        details:
          'Responsive grid and flex layouts adapting cleanly across laptop and mobile screens.',
      },
      {
        layer: 'Interaction & Matching Logic',
        stack: 'JavaScript',
        details:
          'Client-side role-compatibility scoring, interactive filters, and team organization state updates.',
      },
    ],
    engineeringDecisions: [
      {
        decision: 'Core web fundamentals (HTML5, CSS3, JavaScript)',
        rationale:
          'Keeping the live web app focused on clean semantic markup, CSS3 layouts, and vanilla JavaScript ensured fast loading and direct control over responsive interactions.',
      },
      {
        decision: 'Role-compatibility scoring over flat member directories',
        rationale:
          'Highlighting complementary skill coverage helps teams avoid duplicate roles and spot missing capabilities before a hackathon sprint starts.',
      },
    ],
    limitationsAndNotes: [
      'The interactive role matcher on this portfolio page is a client-side UI simulation illustrating the concept; visit the live demo for the full deployed web app.',
    ],
    visualCaption:
      'Interactive UI Simulation · Illustrates role-compatibility scoring and teammate matching',
  },
  {
    slug: 'repo-riddle',
    index: '02',
    title: 'Repo-Riddle',
    subtitle: 'Interactive Codebase Exploration Platform',
    repoName: 'Repo-Riddlle-',
    tagline:
      'Interactive codebase exploration platform combining GitHub ingestion, SHA-based caching, import-graph parsing, and evidence-verified engineering challenges.',
    shortDescription:
      'Maps repository dependencies with SHA-based caching, vendor-file filtering, and import-graph parsing—guiding users through interactive codebase challenges verified against pinned code evidence.',
    category: 'Developer Tooling & Code Intelligence',
    filterCategory: 'Developer Tooling',
    statusLabel: 'In Progress · Public GitHub Repo',
    authenticityNote:
      'Public repository available on GitHub; hosted backend deployment is the next milestone.',
    year: '2026',
    repoUrl: 'https://github.com/DirishamKamesh/Repo-Riddlle-',
    liveDemoUrl: null,
    demoVerificationNote:
      'Source code is published on GitHub. The widget on this page is an interactive UI simulation illustrating the ingestion, import-graph parsing, and evidence-verification workflow.',
    visualVariant: 'repo-riddle',
    technologies: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express'],
    purposeAndProblem: {
      overview:
        'Repo-Riddle is an interactive codebase exploration platform built to help developers investigate unfamiliar repositories and understand module dependencies.',
      problemStatement:
        'Standard text search returns isolated matches without showing how modules depend on one another. Repo-Riddle parses import graphs from ingested repositories and guides learners through structured challenges tied to pinned code evidence.',
    },
    contributionSummary:
      'Built the GitHub codebase ingestion workflow with SHA-based caching, vendor-file filtering, and import-graph parsing to map repository dependencies, and created interactive engineering challenges with a workspace UI that verifies solutions against pinned code evidence.',
    implementedFeatures: [
      {
        title: 'GitHub Ingestion, SHA Caching & Vendor Filtering',
        detail:
          'Fetches repository trees efficiently by caching snapshots using SHA identifiers and filtering out vendor or generated files before analysis.',
        sourceEvidence: 'Node.js & Express ingestion workflow',
      },
      {
        title: 'Import-Graph Parsing & Dependency Mapping',
        detail:
          'Parses import statements across source files to map how modules connect and help users trace dependencies cleanly.',
        sourceEvidence: 'Dependency parser & architecture workspace',
      },
      {
        title: 'Evidence-Verified Engineering Challenges',
        detail:
          'Workspace interface that guides users through codebase investigation tasks and validates answers directly against pinned code evidence.',
        sourceEvidence: 'React + TypeScript challenge workspace',
      },
    ],
    plannedOrConceptualFeatures: [
      'Publish a comprehensive root README covering local setup and environment variables',
      'Deploy the React + Vite frontend and Express backend to cloud hosting',
      'Expand challenge templates for additional project structures',
    ],
    technicalArchitecture: [
      {
        layer: 'Frontend Workspace',
        stack: 'React, TypeScript, Vite',
        details:
          'Interactive challenge interface, repository explorer, and pinned code evidence panels.',
      },
      {
        layer: 'Backend Ingestion Service',
        stack: 'Node.js, Express',
        details:
          'Handles GitHub repository ingestion, SHA-based caching, vendor-file filtering, and import-graph parsing.',
      },
      {
        layer: 'Verification Workflow',
        stack: 'Import Graph & Pinned Evidence',
        details:
          'Checks submitted investigation solutions against verified source references from the indexed repository.',
      },
    ],
    engineeringDecisions: [
      {
        decision: 'SHA-based caching and vendor-file filtering during ingestion',
        rationale:
          'Avoiding redundant fetches for unchanged commits and stripping noisy vendor directories keeps import-graph analysis fast and readable.',
      },
      {
        decision: 'Pinned code evidence for challenge verification',
        rationale:
          'Anchoring every challenge solution to concrete source lines encourages real codebase reading rather than guesswork.',
      },
    ],
    limitationsAndNotes: [
      'The public GitHub repository URL uses the spelling "Repo-Riddlle-" while the project title is "Repo-Riddle".',
      'Currently in active development without a public live deployment; the diagram on this portfolio is a frontend UI simulation.',
    ],
    visualCaption:
      'Interactive UI Simulation · Models GitHub ingestion, import-graph parsing, and pinned evidence checks',
  },
];

export const secondaryRepositories: SecondaryRepository[] = [
  {
    name: 'FacuLynk',
    title: 'FacuLynk — Faculty Workload Management Portal',
    category: 'Academic Workflow · Web Portal',
    locationOrPath: 'github.com/DirishamKamesh/FacuLynk',
    description:
      'Academic workflow web application designed to organize teaching credit allocations, departmental schedules, and faculty timetable notices with React, TypeScript, Recharts, and Firebase.',
    technologies: ['React', 'TypeScript', 'Vite', 'Recharts', 'Firebase'],
    repoUrl: 'https://github.com/DirishamKamesh/FacuLynk',
    statusNote: 'Public GitHub Repo',
  },
  {
    name: 'My_FSD_journey',
    title: 'My_FSD_journey — Full-Stack Engineering Logs',
    category: 'Continuous Practice · Web Foundations',
    locationOrPath: 'github.com/DirishamKamesh/My_FSD_journey',
    description:
      'Ongoing web development practice repository covering DOM manipulation exercises, responsive CSS layouts, and foundational JavaScript coursework.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    repoUrl: 'https://github.com/DirishamKamesh/My_FSD_journey',
    statusNote: 'Public GitHub Repo',
  },
  {
    name: 'DSA_questions_java',
    title: 'DSA_questions_java — Data Structures in Java',
    category: 'CS Fundamentals · OOP',
    locationOrPath: 'github.com/DirishamKamesh/DSA_questions_java',
    description:
      'Data structure implementations and problem-solving exercises in Java covering Arrays, Strings, Searching, Sorting, and core OOP patterns.',
    technologies: ['Java', 'OOP', 'Data Structures'],
    repoUrl: 'https://github.com/DirishamKamesh/DSA_questions_java',
    statusNote: 'Public GitHub Repo',
  },
  {
    name: 'neetcode-submissions',
    title: 'neetcode-submissions — Algorithmic Practice',
    category: 'Interview Problem Solving',
    locationOrPath: 'github.com/DirishamKamesh/neetcode-submissions',
    description:
      'LeetCode and NeetCode problem solutions practicing core algorithms, edge-case testing, and time/space complexity analysis in Java and C.',
    technologies: ['Java', 'C', 'Algorithms'],
    repoUrl: 'https://github.com/DirishamKamesh/neetcode-submissions',
    statusNote: 'Public GitHub Repo',
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return featuredProjects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectCaseStudy;
  next: ProjectCaseStudy;
} {
  const index = featuredProjects.findIndex((p) => p.slug === slug);
  const currentIdx = index === -1 ? 0 : index;
  const prevIdx = (currentIdx - 1 + featuredProjects.length) % featuredProjects.length;
  const nextIdx = (currentIdx + 1) % featuredProjects.length;
  return {
    prev: featuredProjects[prevIdx],
    next: featuredProjects[nextIdx],
  };
}
