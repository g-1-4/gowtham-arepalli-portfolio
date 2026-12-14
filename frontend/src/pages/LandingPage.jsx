import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import Card from "../components/ui/card";
import ContactCard from "../components/Contact/ContactCard";
import PatternCard from "../components/PatternCard/PatternCard";
import ThemeSwitcher from "../components/ThemeSwitcher/ThemeSwitcher";
import TimeCard from "../components/TimeCard/TimeCard";

function parseThemeColor(color) {
  const hexMatch = color.match(/^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i);
  if (hexMatch) {
    let hex = hexMatch[1];
    if (hex.length <= 4) {
      hex = hex
        .slice(0, 3)
        .split("")
        .map((digit) => digit + digit)
        .join("");
    } else {
      hex = hex.slice(0, 6);
    }

    return [0, 2, 4].map((index) =>
      Number.parseInt(hex.slice(index, index + 2), 16),
    );
  }

  const rgbMatch = color.match(/^rgba?\((.*)\)$/i);
  const components = rgbMatch?.[1].match(/-?(?:\d+\.?\d*|\.\d+)%?/g);
  if (components?.length >= 3) {
    return components.slice(0, 3).map((component) => {
      const value = Number.parseFloat(component);
      return Math.max(
        0,
        Math.min(255, component.endsWith("%") ? (value / 100) * 255 : value),
      );
    });
  }

  throw new Error(`Unsupported theme color: ${color}`);
}

function createAvatarColorStops(themeColor) {
  return parseThemeColor(themeColor).map((channel) =>
    [
      channel * 0.08,
      channel * 0.22,
      channel,
      channel * 0.45 + 255 * 0.55,
      channel * 0.15 + 255 * 0.85,
    ]
      .map((value) => (value / 255).toFixed(3))
      .join(" "),
  );
}

const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "Java", "C", "SQL", "JavaScript"],
  },
  {
    label: "AI / Machine Learning",
    items: [
      "Machine Learning",
      "Deep Learning",
      "TensorFlow",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "LLM Integration",
      "Federated Learning",
    ],
  },
  { label: "Frontend", items: ["React", "HTML", "CSS"] },
  {
    label: "Backend & APIs",
    items: ["FastAPI", "REST APIs"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MongoDB"],
  },
  {
    label: "DevOps & Automation",
    items: ["Docker", "Git", "GitLab CI/CD", "GitHub Actions"],
  },
  {
    label: "Data Analytics & Visualization",
    items: ["Power BI", "Matplotlib", "Seaborn", "Data Analysis"],
  },
];

export default function LandingPage({
  activeTheme,
  themeColor,
  onThemeChange,
}) {
  const [redStops, greenStops, blueStops] = createAvatarColorStops(themeColor);

  return (
    <section className="grid min-h-[100vh] grid-cols-1 gap-4 xl:grid-cols-12 xl:gap-6">
      {/* ================= LEFT SIDE ================= */}

      <div className="grid min-w-0 grid-cols-1 gap-4 xl:col-span-9 xl:grid-rows-[6fr_5fr] xl:gap-6">
        {/* About + Image */}
        <Card className="min-w-0 overflow-hidden xl:h-full">
          <div className="grid min-w-0 grid-cols-1 gap-4 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(162px,34%)] sm:items-center sm:px-6 sm:py-5 xl:h-full xl:min-h-0">
            <div className="min-w-0">
              <p className="text-[11.7px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Welcome
              </p>
              <h1 className="mt-1 text-[clamp(19.8px,2.4vw,28.8px)] font-bold leading-tight text-white">
                Hi, I&apos;m{" "}
                <span className="sr-only">Gowtham Arepalli</span>
                <span
                  aria-hidden="true"
                  className="group inline-flex whitespace-nowrap"
                >
                  <span>Gowtham</span>
                  <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-[max-width,opacity,margin-left] duration-300 ease-out group-hover:ml-[0.25em] group-hover:max-w-[7ch] group-hover:opacity-100 motion-reduce:transition-none">
                    Sriram
                  </span>
                  <span className="ml-[0.25em]">Arepalli</span>
                </span>
              </h1>
              <div className="mt-3 space-y-2 text-[clamp(13.5px,1.25vw,16.2px)] leading-[1.45] text-zinc-300 max-md:mt-2 max-md:text-[11.7px]">
                <p>
                  I&apos;m an Associate Engineer at Vertiv with an interest in
                  AI engineering, software development, and emerging
                  technologies.
                </p>
                <p>
                  I&apos;m particularly interested in the intersection of AI,
                  software, and systems engineering, and enjoy exploring how
                  technology can solve real-world problems.
                </p>
                <p>
                  Outside of code, I&apos;m into football, cricket, playing
                  guitar, and following global geopolitics. I also enjoy
                  exploring new technologies and continuously learning something
                  new.
                </p>
                <p>
                  If you&apos;d like to collaborate, discuss an idea, or just
                  say hello, feel free to reach out!
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-4 max-sm:mt-3 max-sm:gap-3">
                <a
                  href="https://www.linkedin.com/in/gowtham-sriram-arepalli-71b79223a/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="inline-flex h-14 w-[68.4px] items-center justify-center rounded-[10.8px] border-2 bg-[#09090B] text-zinc-100 transition-transform hover:-translate-y-0.5"
                  style={{
                    borderColor: "var(--theme-color)",
                    boxShadow: "2.7px 2.7px 0 var(--theme-color)",
                  }}
                >
                  <FaLinkedinIn aria-hidden="true" size={16.2} />
                </a>
                <a
                  href="https://github.com/g-1-4"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="inline-flex h-14 w-[68.4px] items-center justify-center rounded-[10.8px] border-2 bg-[#09090B] text-zinc-100 transition-transform hover:-translate-y-0.5"
                  style={{
                    borderColor: "var(--theme-color)",
                    boxShadow: "2.7px 2.7px 0 var(--theme-color)",
                  }}
                >
                  <FaGithub aria-hidden="true" size={16.2} />
                </a>
              </div>
            </div>

            <div className="flex h-[234px] min-h-0 min-w-0 items-center justify-center overflow-hidden sm:h-[288px] xl:h-full">
              <svg
                role="img"
                aria-label="Pixel art avatar of Gowtham waving with a guitar case"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1203 1308"
                width="1203"
                height="1308"
                className="h-full w-full min-h-0 min-w-0 max-h-full max-w-full scale-100 sm:scale-[1.2] xl:scale-[1.35]"
              >
                <defs>
                  <filter
                    id="avatar-theme-color"
                    colorInterpolationFilters="sRGB"
                  >
                    <feColorMatrix
                      type="saturate"
                      values="0"
                      result="avatar-grayscale"
                    />
                    <feComponentTransfer in="avatar-grayscale">
                      <feFuncR type="table" tableValues={redStops} />
                      <feFuncG type="table" tableValues={greenStops} />
                      <feFuncB type="table" tableValues={blueStops} />
                      <feFuncA type="identity" />
                    </feComponentTransfer>
                  </filter>
                </defs>
                <image
                  href="/Grayscale%20Guitarist%20Waving%20Sprite.png"
                  width="1203"
                  height="1308"
                  preserveAspectRatio="xMidYMid meet"
                  imageRendering="pixelated"
                  filter="url(#avatar-theme-color)"
                />
              </svg>
            </div>
          </div>
        </Card>

        {/* Bottom */}
        <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-12 xl:gap-6">
          {/* Contact */}
          <Card className="min-w-0 md:col-span-12 xl:col-span-8">
            <ContactCard themeColor={themeColor} />
          </Card>

          {/* Right Utility Cards */}
          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-12 xl:col-span-4 xl:grid-cols-1 xl:grid-rows-4 xl:gap-4">
            <Link to="/resume" className="h-full min-h-24">
              <PatternCard
                type="circles"
                title="Resume"
                themeColor={themeColor}
              />
            </Link>

            <Link to="/projects" className="h-full min-h-24">
              <PatternCard
                type="projects"
                title="Projects"
                themeColor={themeColor}
              />
            </Link>

            <Link to="/photos" className="h-full min-h-24">
              <PatternCard
                type="media"
                title="Photos / Media"
                themeColor={themeColor}
              />
            </Link>
            {/* Colors */}
            <Card className="h-full min-h-20">
              <ThemeSwitcher
                activeTheme={activeTheme}
                onThemeChange={onThemeChange}
              />
            </Card>
          </div>
        </div>
      </div>

      {/* ================= RIGHT SIDE ================= */}

      <div className="grid min-w-0 grid-cols-1 gap-4 xl:col-span-3 xl:min-h-0 xl:grid-rows-[2.7fr_1.3fr] xl:gap-6">
        {/* Skills */}
        <Card className="min-w-0 overflow-hidden xl:h-full xl:min-h-0">
          <div className="relative z-10 min-w-0 px-4 py-3 xl:h-full xl:min-h-0">
            <h2 className="mb-3 text-[20px] font-semibold leading-none text-white">
              Stack &amp; Tools
            </h2>

            <div className="grid gap-2">
              {skillGroups.map((group) => (
                <section key={group.label}>
                  <h3 className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="skill-pill rounded-full border border-zinc-700/80 bg-zinc-950/55 px-2.5 py-[4.5px] text-[12px] font-semibold leading-none text-zinc-100 shadow-[inset_0_-1px_0_rgba(255,255,255,0.03)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </Card>

        {/* Time + footer */}
        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:min-h-0 xl:grid-cols-1 xl:grid-rows-[2fr_1fr]">
          <Card className="min-h-[198px] min-w-0 overflow-hidden xl:h-full xl:min-h-0">
            <TimeCard compact />
          </Card>

          <Card className="min-h-[108px] min-w-0 overflow-hidden xl:h-full xl:min-h-0">
            <div className="flex h-full items-center justify-center px-4 text-center">
              <p className="text-[10.8px] leading-5 text-zinc-300">
                © 2026 Gowtham Arepalli
                <span className="mt-1 block text-[9px] leading-4 text-zinc-400">
                  created with reference{" "}
                  <a
                    href="https://gianmarcocavallo.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2 transition-colors hover:text-[var(--theme-color)]"
                  >
                    gianmarcocavallo.com
                  </a>
                </span>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
