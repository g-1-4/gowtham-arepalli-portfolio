import { Link } from "react-router-dom";
import { FiArrowLeft, FiCalendar, FiLayers } from "react-icons/fi";
import Card from "../components/ui/card";

const projects = [
  {
    title: "Predictive Maintenance API",
    date: "May 2025",
    organization: "Personal",
    tech: [
      "Python",
      "FastAPI",
      "Scikit-learn",
      "Docker",
      "Supabase PostgreSQL",
      "GitHub Actions",
      "Trivy",
      "Render",
    ],
    description:
      "Developed and deployed a machine learning-powered predictive maintenance API to provide real-time equipment failure predictions.",
    contributions: [
      "Developed a machine learning inference API using FastAPI to accept input data and generate equipment failure predictions.",
      "Integrated Supabase PostgreSQL to log model predictions and maintain an inference history for monitoring and analysis.",
      "Containerized the application using Docker to ensure consistent deployment across environments.",
      "Designed a CI/CD pipeline using GitHub Actions to automate Docker builds, testing, vulnerability scanning using Trivy, and image publishing.",
      "Deployed the containerized application on Render, enabling external access to the prediction service.",
      "Addressed class imbalance during model development using balanced logistic regression.",
    ],
  },
  {
    title: "QR Code Ticket Verification System",
    date: "February 2025",
    organization: "Personal",
    tech: ["HTML", "CSS", "JavaScript", "Supabase"],
    description:
      "Developed and deployed a real-time QR code-based ticket verification system for event entry management, designed to streamline attendee check-ins and eliminate manual ticket verification.",
    contributions: [
      "Implemented QR code-based ticket scanning and verification to validate attendee entries in real time.",
      "Integrated Supabase for ticket data management and tracking of attendee check-ins.",
      "Developed an administrative dashboard to monitor entry statistics and visualize attendance trends through charts and pie-chart representations.",
      "Implemented real-time tracking of scanned tickets to prevent duplicate check-ins.",
      "Successfully handled more than 5,000 attendees during the event.",
      "Reduced attendee check-in time by over 70% compared to the manual verification process.",
    ],
  },
  {
    title: "Land Parcel Management Application",
    date: "December 2024",
    organization: "Personal",
    tech: [
      "React.js",
      "Node.js",
      "PostgreSQL",
      "PostGIS",
      "Google Maps API",
      "REST APIs",
    ],
    description:
      "Developed a GIS-based web application for managing land parcel information, enabling users to visualize geographical boundaries, create and manage land polygons, and perform geospatial calculations.",
    contributions: [
      "Developed an interactive map interface using React.js and Google Maps API for visualizing geographical information.",
      "Implemented polygon drawing functionality to define and manage land parcel boundaries.",
      "Integrated PostgreSQL with PostGIS for storing and managing geospatial data.",
      "Implemented area and perimeter calculations for user-defined land parcels.",
      "Developed RESTful APIs using Node.js to support CRUD operations on land parcel records.",
      "Implemented polygon retrieval to fetch and render previously stored geographical boundaries.",
      "Presented the project at an international research conference, with the associated paper submitted for peer review.",
    ],
  },
  {
    title: "Release Candidate Automation & Automated Test Execution",
    date: "September 2025 – Present",
    organization: "Vertiv",
    tech: [
      "Python",
      "GitLab CI/CD",
      "Linux",
      "GitLab Repositories",
      "Automated Testing",
    ],
    description:
      "Developed an automation workflow to streamline software release validation by automatically identifying and downloading the latest Release Candidate artifacts, executing the associated automated test suite, and distributing test reports to relevant stakeholders.",
    contributions: [
      "Implemented an automated process to periodically check the repository for the latest Release Candidate version.",
      "Automated downloading of the Release Candidate artifact, distributed as a ZIP package.",
      "Implemented recursive artifact extraction to handle nested archive structures and locate the required application executable and associated files.",
      "Automated the transfer and organization of extracted application artifacts in the designated repository.",
      "Integrated automated test suite execution against the downloaded application.",
      "Implemented test report collection and automated email notifications to relevant stakeholders upon test completion.",
      "Streamlined the release validation workflow, reducing manual effort involved in artifact retrieval, extraction, test execution, and report distribution.",
    ],
  },
  {
    title: "Natural Language-Based Multiple Monitoring Card Configurator",
    date: "Vertiv – Ongoing/Completed",
    organization: "Vertiv",
    tech: [
      "Python",
      "Large Language Models (LLMs)",
      "Rule-Based Processing",
      "REST APIs",
      "Linux",
      "IP Networking",
    ],
    description:
      "Contributed to the development of a natural language-based monitoring card configurator that simplifies device discovery and configuration by allowing users to interact with monitoring cards through natural language instructions.",
    services: [
      {
        name: "Monitoring Card Discovery",
        items: [
          "Implemented an IP range scanning service to identify reachable monitoring cards within a user-specified network range.",
          "Developed device identification and information retrieval functionality using the monitoring card's `/api/sys` REST endpoint.",
        ],
      },
      {
        name: "Natural Language Intent Processing",
        items: [
          "Developed an intent-processing service that interprets natural language requests using a combination of LLM-based interpretation and rule-based processing.",
          "Implemented intent identification to determine the operation requested by the user.",
          "Designed an intent-to-API mapping mechanism using an intent document, where each intent maps to its corresponding device API endpoint.",
          "Translated user instructions into executable device operations, such as `/add/user`, enabling natural language-driven device configuration.",
          "Integrated the intent-processing workflow with the corresponding device API operations.",
        ],
      },
    ],
  },
  {
    title: "Federated Edge AI Platform",
    date: "Vertiv – Ongoing",
    organization: "Vertiv",
    tech: [
      "Python",
      "C/C++",
      "Linux",
      "REST APIs",
      "GitLab CI/CD",
      "Federated Learning",
      "Edge Computing",
    ],
    description:
      "Contributing to the development of a Federated Edge AI Platform designed to enable distributed machine learning workflows across connected edge devices.",
    detail:
      "The platform enables device and equipment teams to configure machine learning models and associated data workflows, which are subsequently delivered to ML runtimes deployed on Linux-based embedded devices.",
    contributions: [
      "Contributing to the development of the platform architecture, components, and associated workflows.",
      "Working across multiple platform components to support model configuration and management.",
      "Developing platform workflows that facilitate the configuration and delivery of machine learning models to edge devices.",
      "Contributing to integration between the central platform and ML runtimes deployed on Linux-based embedded hardware.",
      "Working with distributed machine learning and federated learning concepts to support collaborative model development across edge devices.",
      "Addressing platform and deployment considerations associated with resource-constrained embedded environments.",
      "Contributing to the development of a scalable platform that bridges centralized model management with distributed edge execution.",
    ],
  },
  {
    title: "Cardiovascular Disease Prediction – Machine Learning Research",
    date: "May 2024 – July 2024",
    organization: "National Institute of Technology, Warangal",
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "TensorFlow",
      "Machine Learning",
      "Deep Learning",
    ],
    description:
      "Worked as a Research Intern at NIT Warangal, contributing to a bioinformatics research project focused on cardiovascular disease prediction using machine learning and deep learning techniques.",
    contributions: [
      "Performed data analysis and preprocessing on cardiovascular disease datasets.",
      "Explored machine learning and deep learning approaches for cardiovascular disease prediction.",
      "Contributed to the development and evaluation of predictive models.",
      "Worked with algorithms including LightGBM and LSTM-based deep learning approaches.",
      "Participated in comparative model evaluation and research analysis.",
      "Co-authored a research paper under the guidance of an Associate Professor.",
    ],
  },
];

export default function ProjectsPage({ themeColor }) {
  return (
    <section
      className="min-h-[calc(100vh-4rem)] pb-10"
      style={{ "--projects-accent": themeColor }}
    >
      <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            to="/"
            className="mb-5 inline-flex h-[52.2px] min-w-[93.6px] items-center justify-center rounded-[10.8px] border-2 border-[var(--projects-accent)] bg-[#09090B] px-5 text-base font-semibold text-white shadow-[2.7px_2.7px_0_var(--projects-accent)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--projects-accent)]"
          >
            Back
          </Link>
          <p className="text-xs uppercase tracking-[0.28em] text-[var(--projects-accent)]">
            Selected work
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Projects
          </h1>
        </div>
        <p className="hidden max-w-sm text-right text-sm leading-6 text-zinc-500 sm:block">
          Applied systems, automation, machine learning, GIS, and edge AI work.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <Card key={project.title} className="overflow-hidden p-6 sm:p-7">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[var(--projects-accent)] opacity-70" />

            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3.6px] border border-zinc-700 bg-zinc-950/50 text-[var(--projects-accent)]">
                <FiLayers aria-hidden="true" />
              </div>
              <span className="rounded-full border border-zinc-700 px-3 py-1 text-[9px] uppercase tracking-[0.18em] text-zinc-400">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h2 className="text-xl font-semibold leading-snug text-white">
              {project.title}
            </h2>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-2">
                <FiCalendar aria-hidden="true" />
                {project.date}
              </span>
              {project.organization && <span>{project.organization}</span>}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((technology) => (
                <span
                  key={technology}
                  className="rounded-[2.7px] border border-zinc-800 bg-zinc-950/40 px-2.5 py-1 text-[9.9px] text-zinc-300"
                >
                  {technology}
                </span>
              ))}
            </div>

            <p className="mt-5 text-sm leading-6 text-zinc-300">
              {project.description}
            </p>
            {project.detail && (
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                {project.detail}
              </p>
            )}

            {project.services ? (
              <div className="mt-5 space-y-5">
                {project.services.map((service) => (
                  <div key={service.name}>
                    <h3 className="text-sm font-semibold text-white">
                      {service.name}
                    </h3>
                    <ul className="mt-2 space-y-2">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-6 text-zinc-400"
                        >
                          <span className="mt-[0.65rem] h-1 w-1 shrink-0 rounded-full bg-[var(--projects-accent)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="mt-5 space-y-2">
                {project.contributions.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-6 text-zinc-400"
                  >
                    <span className="mt-[0.65rem] h-1 w-1 shrink-0 rounded-full bg-[var(--projects-accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        ))}
      </div>

    </section>
  );
}
