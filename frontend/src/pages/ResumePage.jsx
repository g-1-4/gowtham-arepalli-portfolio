import { Link } from "react-router-dom";
import { FiChevronDown } from "react-icons/fi";
import Card from "../components/ui/Card";

const skillGroups = [
  {
    label: "Programming languages",
    items: ["Python", "Java", "C", "C++", "SQL", "JavaScript"],
  },
  {
    label: "AI, machine learning & data",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Federated Learning",
      "TensorFlow",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Power BI",
    ],
  },
  {
    label: "Development & APIs",
    items: ["React", "FastAPI", "REST APIs", "HTML", "CSS"],
  },
  {
    label: "Systems, databases & tools",
    items: [
      "Linux",
      "Edge Computing",
      "Docker",
      "Git",
      "GitHub Actions",
      "GitLab CI/CD",
      "PostgreSQL",
      "PostGIS",
      "MongoDB",
    ],
  },
];

function ResumeSection({ title, children }) {
  return (
    <details className="group border-b border-zinc-800 last:border-b-0">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold text-white marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--resume-accent)] [&::-webkit-details-marker]:hidden">
        {title}
        <FiChevronDown
          aria-hidden="true"
          className="shrink-0 text-[var(--resume-accent)] transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div className="space-y-6 pb-6 text-sm leading-6 text-zinc-300">
        {children}
      </div>
    </details>
  );
}

function ResumeEntry({ title, meta, children }) {
  return (
    <article className="border-l-2 border-[var(--resume-accent)]/70 pl-4">
      <h3 className="font-semibold text-white">{title}</h3>
      {meta && <p className="mt-1 text-xs text-zinc-500">{meta}</p>}
      <div className="mt-2">{children}</div>
    </article>
  );
}

function BulletList({ items }) {
  return (
    <ul className="mt-2 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-[0.65rem] h-1 w-1 shrink-0 rounded-full bg-[var(--resume-accent)]"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ResumePage({ themeColor }) {
  return (
    <section
      className="mx-auto min-h-[calc(100vh-4rem)] max-w-4xl pb-10"
      style={{ "--resume-accent": themeColor }}
    >
      <header className="mb-8">
        <Link
          to="/"
          className="mb-5 inline-flex h-[52.2px] min-w-[93.6px] items-center justify-center rounded-[10.8px] border-2 border-[var(--resume-accent)] bg-[#09090B] px-5 text-base font-semibold text-white shadow-[2.7px_2.7px_0_var(--resume-accent)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--resume-accent)]"
        >
          Back
        </Link>
        <p className="text-xs uppercase tracking-[0.28em] text-[var(--resume-accent)]">
          Career snapshot
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          My Resume
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
          Associate Engineer at Vertiv working across AI engineering, software
          development, automation, and systems. I enjoy building practical
          technology that connects intelligent software with real-world
          platforms.
        </p>
      </header>

      <Card className="overflow-hidden px-5 sm:px-7">
        <ResumeSection title="Work Experience">
          <ResumeEntry title="Associate Engineer — Vertiv" meta="Current role">
            <p>
              Contributing to software and AI platform development, with work
              spanning automation, natural-language device configuration, and
              federated edge AI.
            </p>
            <BulletList
              items={[
                "Developed release-candidate automation to retrieve software artifacts, run automated tests, and distribute reports.",
                "Contributed to a natural-language monitoring-card configurator combining LLM-based interpretation, rule-based processing, and REST APIs.",
                "Contributing to a Federated Edge AI Platform for configuring and delivering machine-learning workflows to Linux-based edge devices.",
              ]}
            />
          </ResumeEntry>

          <ResumeEntry
            title="Research Intern — National Institute of Technology, Warangal"
            meta="May 2024 – July 2024"
          >
            <p>
              Worked on cardiovascular disease prediction using bioinformatics
              data and machine-learning and deep-learning techniques.
            </p>
            <BulletList
              items={[
                "Analyzed and prepared datasets and contributed to model development and comparative evaluation.",
                "Worked with approaches including LightGBM and LSTM-based models.",
                "Co-authored a research paper under the guidance of an Associate Professor.",
              ]}
            />
          </ResumeEntry>
        </ResumeSection>

        <ResumeSection title="Education">
          <ResumeEntry
            title="GITAM University"
            meta="B.Tech in Computer Science and Engineering · Class of 2025"
          >
            <p>Cumulative GPA: 8.5</p>
          </ResumeEntry>
          <ResumeEntry
            title="Narayana Junior College"
            meta="Intermediate Education · Class of 2021"
          >
            <p>Percentage: 95.8%</p>
          </ResumeEntry>
          <ResumeEntry
            title="Narayana High School"
            meta="High School · Class of 2019"
          >
            <p>Cumulative GPA: 10</p>
          </ResumeEntry>
        </ResumeSection>

        <ResumeSection title="Selected Projects">
          <ResumeEntry
            title="Release Candidate Automation & Automated Test Execution"
            meta="Vertiv · September 2025 – Present"
          >
            <p>
              Automated release artifact retrieval, extraction, test execution,
              report collection, and stakeholder notifications to streamline
              software release validation.
            </p>
          </ResumeEntry>
          <ResumeEntry title="Federated Edge AI Platform" meta="Vertiv">
            <p>
              Contributing to platform workflows that configure and deliver
              machine-learning models to runtimes on Linux-based embedded
              devices.
            </p>
          </ResumeEntry>
          <ResumeEntry
            title="Land Parcel Management Application"
            meta="December 2024 · Research project"
          >
            <p>
              Built a GIS-based application for land parcel visualization and
              management using React, PostgreSQL, PostGIS, and Google Maps API.
              Presented the associated research at an international conference.
            </p>
          </ResumeEntry>
          <p>
            See more on the{" "}
            <Link
              to="/projects"
              className="font-semibold text-[var(--resume-accent)] underline decoration-[var(--resume-accent)]/40 underline-offset-4 hover:decoration-[var(--resume-accent)]"
            >
              Projects page
            </Link>
            .
          </p>
        </ResumeSection>

        <ResumeSection title="Extracurriculars">
          <BulletList
            items={[
              "Presented GIS project research at an international conference hosted by Aditya University, Andhra Pradesh.",
              "Member of Kalakriti, GITAM University’s cultural club.",
              "Member of The Debate Society at GITAM University.",
            ]}
          />
        </ResumeSection>

        <ResumeSection title="Skills">
          <div className="grid gap-5 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <section key={group.label}>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-zinc-700 bg-zinc-950/60 px-3 py-1 text-xs text-zinc-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </ResumeSection>
      </Card>
    </section>
  );
}
