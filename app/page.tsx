import React from 'react';
import Link from 'next/link';
import PortfolioCard from "./components/PortfolioCard";

export default function AcademicPortfolio() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800 antialiased font-sans selection:bg-blue-50 selection:text-blue-700">
      {/* Top ambient glow decorator */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-40 bg-gradient-to-b from-blue-50/40 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 py-12 md:py-20">
        
        {/* HEADER SECTION */}
        <header className="border-b border-neutral-200 pb-8 mb-12">
          <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-4">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-neutral-900">Naufal Hartono</h1>
              <p className="text-lg text-neutral-600 mt-2 font-mono">Computer Science Undergraduate</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-600 font-mono">
              <a href="mailto:naufalhartono@ieee.org" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors group">
                <svg className="w-4 h-4 text-neutral-400 group-hover:text-blue-600 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>
                naufalhartono@ieee.org
              </a>
              <a href="https://github.com/naufalhart" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors group">
                <svg className="w-4 h-4 text-neutral-400 group-hover:text-blue-600 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
                </svg>
                github.com/naufalhart
              </a>
              <a href="https://linkedin.com/in/naufalhartono" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors group">
                <svg className="w-4 h-4 text-neutral-400 group-hover:text-blue-600 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                </svg>
                LinkedIn: Naufal Hartono
              </a>
              <a 
                href="/cv.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-1.5 hover:text-blue-600 transition-colors group"
              >
              {/* Icon SVG bergaya Dokumen/CV Resmi */}
              <svg 
                className="w-4 h-4 text-neutral-400 group-hover:text-blue-600 transition-colors" 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                strokeWidth="2" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" 
                />
              </svg>
              <span>Curriculum Vitae</span>
            </a>
            </div>
          </div>

          {/* Research Interests Brief */}
          <div className="group mt-8 bg-white p-4 rounded-xl border border-purple-200/80 shadow-xs hover:border-neutral-300 hover:shadow-md transition-all duration-200 cursor-default">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 font-mono mb-2 flex items-center gap-2 group-hover:text-purple-600 transition-colors">
              <svg className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75 2.25 12l4.179 2.25m-4.179-2.25 8.179-4.417m-8.179 4.417 8.179 4.417m11.572-4.417-4.179-2.25m4.179 2.25-4.179 2.25m4.179-2.25-8.179-4.417m8.179 4.417-8.179 4.417M12 4.958 19.82 9.18 12 13.403 4.18 9.18 12 4.958Zm0 8.445 7.82 4.222L12 21.847 4.18 17.625l7.82-4.222Z" />
              </svg>
              Research Interests
            </h2>
            <p className="text-neutral-700 leading-relaxed text-sm md:text-base">
              Quantum computing, quantum information theory, and theoretical computer science.
            </p>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="space-y-12">
          
          {/* EDUCATION SECTION */}
          <section>
            <h2 className="text-lg font-medium text-neutral-900 mb-6 flex items-center gap-2 border-b border-neutral-200 pb-2">
              <svg className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
              </svg>
              Education
            </h2>
            <div className="grid grid-cols-1 gap-4">
              <PortfolioCard
                href="/education/upm"
                title="Universiti Putra Malaysia"
                subtitle="B.Sc. in Computer Science"
                date="Oct. 2024 - Present"
                description="CGPA: 3.740"
              />

              <PortfolioCard
  href="/education/oth"
  title="OTH Regensburg, Germany"
  subtitle="Semester Exchange in Informatics and Mathematics"
  date="Mar. 2026 – Jul. 2026"
  description="Courses taken: Quantum Computing, Linear Algebra, Calculus II, Cryptography."
/>
            </div>
          </section>

          {/* PUBLICATIONS SECTION */}
          <section>
            <h2 className="text-lg font-medium text-neutral-900 mb-6 flex items-center gap-2 border-b border-neutral-200 pb-2">
              <svg className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
              </svg>
              Publications
            </h2>
            <div className="grid grid-cols-1 gap-4">
              <Link href="/publications/quantum-entanglement" className="group block p-5 bg-white rounded-xl border border-neutral-200/80 shadow-xs hover:border-neutral-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md font-mono">
                      Independent Article
                    </span>
                    <h3 className="font-medium text-neutral-900 text-base group-hover:text-blue-600 transition-colors">
                      &ldquo;What does Quantum Entanglement do to Quantum Computing&rdquo;
                    </h3>
                    <p className="text-xs text-neutral-400 font-mono">N. Hartono &bull; Jul. 2026</p>
                  </div>
                  <span className="text-neutral-400 group-hover:text-blue-600 p-1.5 rounded-lg transition-all shrink-0 flex items-center gap-0.5 text-xs font-mono">
                    Detail 
                    <svg className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </span>
                </div>
              </Link>

              <Link href="/publications/telecommunication" className="group block p-5 bg-white rounded-xl border border-neutral-200/80 shadow-xs hover:border-neutral-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-purple-50 text-purple-700 px-2 py-0.5 rounded-md font-mono">
                      Independent Book
                    </span>
                    <h3 className="font-medium text-neutral-900 text-base group-hover:text-purple-600 transition-colors">
                      Telecommunication and Network Technology
                    </h3>
                    <p className="text-xs text-neutral-400 font-mono">N. Hartono &bull; 2026</p>
                  </div>
                  <span className="text-neutral-400 group-hover:text-purple-600 p-1.5 rounded-lg transition-all shrink-0 flex items-center gap-0.5 text-xs font-mono">
                    Detail 
                    <svg className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </span>
                </div>
              </Link>
            </div>
          </section>

          {/* RESEARCH EXPERIENCE SECTION */}
          <section>
            <h2 className="text-lg font-medium text-neutral-900 mb-6 flex items-center gap-2 border-b border-neutral-200 pb-2">
              <svg className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
              </svg>
              Research Experience
            </h2>
            <Link href="/research/bell-state" className="group block bg-white rounded-xl border border-neutral-200/80 shadow-xs p-6 hover:border-neutral-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              <div>
                <div className="space-y-1.5">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md font-mono">
                      Independent Research
                    </span>
                    <h3 className="font-medium text-neutral-900 text-base group-hover:text-blue-600 transition-colors">
                      Investigation of Bell State Fidelity using IBM Quantum Hardware
                    </h3>
                    <p className="text-xs text-neutral-400 font-mono">Jul. 2026</p>
                  </div>
              </div>
            </Link>
          </section>

          {/* TECHNICAL SKILLS (STATIC) */}
          <section>
            <h2 className="text-lg font-medium text-neutral-900 mb-6 flex items-center gap-2 border-b border-neutral-200 pb-2">
              <svg className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
              </svg>
              Technical Skills
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm font-mono">
              {[
                { title: "Languages", tech: "Java, Python" },
                { title: "Quantum", tech: "Qiskit" },
                { title: "Computing", tech: "Matlab" },
                { title: "Tools", tech: "Git, LaTeX" }
              ].map((item) => (
                <div key={item.title} className="group p-4 bg-white rounded-xl border border-neutral-200/80 shadow-xs hover:border-neutral-300 hover:shadow-md transition-all duration-200 cursor-default">
                  <span className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-0.5 group-hover:text-blue-600 transition-colors">{item.title}</span>
                  <p className="text-neutral-800">{item.tech}</p>
                </div>
              ))}
            </div>
          </section>

          {/* TEACHING EXPERIENCE */}
          <section>
            <h2 className="text-lg font-medium text-neutral-900 mb-6 flex items-center gap-2 border-b border-neutral-200 pb-2">
              <svg className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
              </svg>
              Teaching
            </h2>
            <Link href="/teaching/ccs3200" className="group block bg-white rounded-xl border border-neutral-200/80 shadow-xs p-5 hover:border-neutral-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              <div className="flex justify-between items-baseline">
                <h3 className="font-medium text-neutral-900 text-sm group-hover:text-blue-600 transition-colors">CCS3200 Discrete Structure</h3>
                  <span className="text-xs font-mono bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md">Volunteer</span>
              </div>
              <p className="text-xs text-neutral-400 font-mono mt-0.5">Jan. 2026</p>
              <p className="text-xs text-neutral-600 leading-relaxed mt-2">
                Conducted final exam review sessions for freshman students. Focused on foundational topics including logical gates, mathematical induction proofs, permutations, graphs, and state diagrams.
              </p>
            </Link>
          </section>

          {/* TWO COLUMN ROW: HONORS (LEFT) & ORGANIZATIONS (RIGHT) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* HONORS SECTION (LEFT) */}
            <section>
              <h2 className="text-lg font-medium text-neutral-900 mb-4 flex items-center gap-2 border-b border-neutral-200 pb-2">
                <svg className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 0 3-3V7.875a3 3 0 0 0-3-3h-9a3 3 0 0 0-3 3v7.875a3 3 0 0 0 3 3m9 0v-1.5m-9 1.5v-1.5m9 0h-9m9 0V22.5m-9-1.5V22.5m9-6v-3h3.375a1.125 1.125 0 0 1 1.125 1.125v1.5a1.125 1.125 0 0 1-1.125 1.125H16.5ZM7.5 16.5h-3.375A1.125 1.125 0 0 1 3 15.375v-1.5a1.125 1.125 0 0 1 1.125-1.125H7.5v3Zm2.25-10.5a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0ZM18.75 6a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0ZM12 12.75a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
                </svg>
                Honors
              </h2>
              <div className="flex flex-col gap-4">
                <Link href="/honors/deans-list" className="group block bg-white rounded-xl border border-neutral-200/80 shadow-xs p-5 hover:border-neutral-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 h-full">
                  <div className="flex items-start gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                    <div>
                      <p className="font-medium text-neutral-900 group-hover:text-blue-600 transition-colors">Dean&apos;s List Award</p>
                      <p className="text-xs text-neutral-500 mt-1">2nd & 3rd Semester</p>
                      <p className="text-[11px] text-neutral-400 font-mono mt-2">Universiti Putra Malaysia &bull; 2025</p>
                    </div>
                  </div>
                </Link>
              </div>
            </section>

            {/* ORGANIZATION SECTION (RIGHT) */}
            <section>
              <h2 className="text-lg font-medium text-neutral-900 mb-4 flex items-center gap-2 border-b border-neutral-200 pb-2">
                <svg className="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 0a9.015 9.015 0 0 1 8.716 6.747M12 3a9.015 9.015 0 0 0-8.716 6.747M12 9h.008v.008H12V9Zm6 0h.008v.008H18V9ZM6 9h.008v.008H6V9Z" />
                </svg>
                Organizations
              </h2>
              <div className="flex flex-col gap-4">
                <Link href="/organizations/ieee" className="group block bg-white rounded-xl border border-neutral-200/80 shadow-xs p-5 hover:border-neutral-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 h-full">
                  <div className="flex items-start gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                    <div>
                      <p className="font-medium text-neutral-900 group-hover:text-blue-600 transition-colors">Undergraduate Member</p>
                      <p className="text-xs text-neutral-500 mt-1">IEEE Computer Society</p>
                      <p className="text-[11px] text-neutral-400 font-mono mt-2">Jun. 2025 – Present</p>
                    </div>
                  </div>
                </Link>
              </div>
            </section>

          </div>

        </main>

        {/* FOOTER */}
        <footer className="mt-20 pt-6 border-t border-neutral-200 text-center text-xs font-mono text-neutral-400">
          <p>Curriculum Vitae &bull; Last update: 5 Jul. 2026</p>
        </footer>

      </div>
    </div>
  );
}