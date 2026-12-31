// ==========================================
// KONTEN WEBSITE
// Edit isi di file ini; tampilan ada di page.tsx
// ==========================================

export interface ExternalLink {
  label: string;
  url: string;
}

export interface BadgeConfig {
  text: string;
  type?: 'blue' | 'purple' | 'emerald' | 'neutral';
}

export interface BulletGroup {
  heading: string;
  items: string[];
}

export interface LogoConfig {
  src: string;
  width: number; // Ukuran asli file, agar ruangnya sudah disiapkan sebelum gambar dimuat
  height: number;
}

export interface PortfolioItemData {
  id: string;
  title: string;
  subtitle?: string;
  date?: string;
  description?: string;
  bullets?: string[];
  bulletGroups?: BulletGroup[]; // Daftar bullet dengan sub-judul (mis. mata kuliah per semester)
  badge?: BadgeConfig;
  links?: ExternalLink[];
  images?: string[]; // Foto pertama dipakai sebagai thumbnail kartu
  logo?: LogoConfig; // Logo institusi, tampil di atas judul
}

export const PROFILE = {
  name: "Naufal Hartono",
  photo: "/profile.jpg",
  tagline: "Quantum computing · Computer science",
  headline:
    "Computer Science undergraduate at Universiti Putra Malaysia and undergraduate researcher at the Research Center for Quantum Physics, BRIN.",
  about:
    "I am a Computer Science undergraduate at Universiti Putra Malaysia and an undergraduate researcher in the Quantum Information and Computation group at the Research Center for Quantum Physics, BRIN (National Research and Innovation Agency, Indonesia). My current work studies the Quantum Approximate Optimization Algorithm (QAOA) for the MaxCut problem. Before joining BRIN, I completed an exchange semester in informatics and mathematics at OTH Regensburg, Germany.",
  interests: [
    "Quantum computing",
    "Quantum algorithms",
    "Graph theory",
    "Theoretical computer science",
    "Machine learning",
  ],
  now: [
    "Undergraduate Researcher, BRIN (since Aug. 2026)",
    "Semester 5, B.Sc. Computer Science, UPM",
    "Dean's List, 2nd and 3rd semesters",
  ],
  email: "naufalhartono@ieee.org",
  github: "https://github.com/naufalhart",
  linkedin: "https://www.linkedin.com/in/naufal-hartono-805a9b2a7/",
  cv: "/cv.pdf",
  lastUpdate: "1 Jan. 2027",
};

export const RESEARCH: PortfolioItemData[] = [
  {
    id: 'res-brin',
    logo: { src: "/logo-brin.png", width: 800, height: 276 },
    badge: { text: "Research Position", type: "blue" },
    title: "Undergraduate Researcher",
    subtitle: "Research Center for Quantum Physics, BRIN · Serpong, Indonesia",
    date: "Aug. 2026 – Present",
    description: "Member of the Quantum Information and Computation group at Indonesia's National Research and Innovation Agency (BRIN).",
    bullets: [
      "Undergraduate researcher at the Research Center for Quantum Physics, part of BRIN's Research Organization for Nanotechnology and Materials.",
      "Member of the Quantum Information and Computation research group in Serpong, Banten.",
      "Research project (Sep. 2026 – Present): solving the MaxCut problem with the Quantum Approximate Optimization Algorithm (QAOA).",
      "Simulated QAOA circuits on an ideal quantum simulator using PennyLane, comparing ansatz configurations across different types of graphs to benchmark the optimal expectation value of each ansatz.",
      "Analysed results and produced figures in Python with NumPy and Matplotlib.",
      "Presents research progress at the group's weekly research meeting.",
    ],
    images: ["/brin1.jpg"],
  },
];

export const EDUCATION: PortfolioItemData[] = [
  {
    id: 'upm',
    logo: { src: "/logo-upm.png", width: 569, height: 263 },
    title: "Universiti Putra Malaysia",
    subtitle: "Bachelor of Computer Science with Honours",
    date: "Oct. 2024 – Present · Expected graduation 2028",
    description: "CGPA 3.740 / 4.00 after three semesters. Faculty of Computer Science and Information Technology, Serdang. Semester 4 was spent on exchange at OTH Regensburg, Germany.",
    bulletGroups: [
      {
        heading: "Completed computer science courses (grade point)",
        items: [
          "CCS3003 Discrete Structures (4.00 / 4.00)",
          "CCS3100 Problem Solving and Programming Concepts (4.00 / 4.00)",
          "CCS3101 Object-Oriented Programming (4.00 / 4.00)",
          "CCS3200 Computer Organization and Architecture (3.50 / 4.00)",
          "CND3200 Computer Network and Communication (4.00 / 4.00)",
          "SSW4202 Ethics in Computing (4.00 / 4.00)",
          "CCS3104 Advanced Programming (4.00 / 4.00)",
          "CCS3202 Data Structures and Algorithms (3.50 / 4.00)",
          "CCS3300 Operating Systems (4.00 / 4.00)",
          "CCS3400 Database Principles (4.00 / 4.00)",
          "SSW3001 Software Engineering (4.00 / 4.00)",
        ],
      },
      {
        heading: "Currently enrolled · Semester 5",
        items: [
          "CCS3402 Database Application Development",
          "CCS3600 Artificial Intelligence",
          "CCS3700 Embedded System Programming",
          "CCS4202 Design and Analysis of Algorithm",
          "CCS4500 Computer Security",
          "MTS3100 Calculus",
        ],
      },
    ],
    images: ["/upm3.jpg", "/upm2.JPEG", "/upm1.JPEG"],
  },
  {
    id: 'oth',
    logo: { src: "/logo-oth.svg", width: 568, height: 100 },
    title: "OTH Regensburg, Germany",
    subtitle: "Exchange Semester in Informatics and Mathematics",
    date: "Mar. 2026 – Jul. 2026",
    description: "20 ECTS: Quantum Computing, Information Security, Mathematics for Engineers 2, Web Technology Project.",
    bullets: [
      "Quantum Computing: mathematical foundations, quantum gates, superposition, entanglement, and circuit design principles.",
      "Information Security: symmetric and asymmetric encryption protocols and elliptic-curve cryptography.",
      "Mathematics for Engineers 2: linear algebra and calculus, including the vector-space foundations used in quantum theory.",
      "Web Technology Project: a hands-on web development project.",
    ],
    images: ["/oth3.jpeg", "/oth4.jpg", "/oth5.jpg", "/oth1.JPEG", "/oth2.JPEG"],
  },
];

export const TEACHING: PortfolioItemData[] = [
  {
    id: 'teach-discrete',
    badge: { text: "Volunteer", type: "emerald" },
    title: "Volunteer Tutor, CCS3003 Discrete Structure",
    subtitle: "Universiti Putra Malaysia",
    date: "Jan. 2026",
    description: "Led an intensive final-exam review session for first-year students covering mathematical induction proofs, state diagrams, and graph theory.",
    bullets: [
      "Revisited propositional logic, logic gate circuits, and mathematical induction.",
      "Worked through problems on graphs, permutations, combinatorics, and state diagrams.",
    ],
    images: ["/teaching1.jpeg", "/teaching2.JPEG"],
  },
];

export const ORGANIZATIONS: PortfolioItemData[] = [
  {
    id: 'org-ieee',
    badge: { text: "Membership", type: "neutral" },
    title: "Undergraduate Member",
    subtitle: "IEEE Computer Society",
    date: "Jun. 2025 – Present",
    description: "Undergraduate member of the IEEE Computer Society.",
  },
];

export const HONORS: PortfolioItemData[] = [
  {
    id: 'hon-deans-3',
    title: "Dean's List Award",
    subtitle: "3rd Semester (GPA: 3.833)",
    date: "Awarded Mar. 2026 · Received Dec. 2026",
    description: "Awarded by the Faculty of Computer Science and Information Technology, Universiti Putra Malaysia, for academic excellence in the third semester.",
    images: ["/deanslist3.jpg"],
  },
  {
    id: 'hon-deans-2',
    title: "Dean's List Award",
    subtitle: "2nd Semester (GPA: 3.805)",
    date: "Awarded Sep. 2025 · Received Nov. 2026",
    description: "Awarded by the Faculty of Computer Science and Information Technology, Universiti Putra Malaysia, for academic excellence in the second semester.",
    images: ["/upm1.JPEG"],
  },
];

export const SKILLS = [
  { title: "Programming", tech: "Python, Java" },
  { title: "Quantum", tech: "Qiskit, PennyLane" },
  { title: "Scientific Computing", tech: "MATLAB, NumPy, Matplotlib" },
  { title: "Tools", tech: "Git, LaTeX" },
  { title: "Web", tech: "TypeScript, React, Next.js, Tailwind CSS" },
  { title: "Spoken Languages", tech: "Indonesian, English, German" },
];
