import {
  ArrowDown,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Rocket,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import aiTrafficImage from '../file/AI_Trafic_control.png';
import agriSenseImage from '../file/Agrisense.png';
import cvUrl from "../file/Sifat's CV v-6.pdf";
import profileImage from '../file/sifat.jpg';
import safeVaultImage from '../file/safevault.png';
import sendFlowImage from '../file/SendFlow.png';

const githubUrl = 'https://github.com/fksifat';
const linkedInUrl = 'https://www.linkedin.com/in/farhankabirsifat/';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const workingOn = [
  'LoRaMPP Communication Protocol',
  'AI-Based Agriculture Platform',
  'IoT Smart Weather Station',
  'AI Traffic Management System',
];

const skillGroups = [
  {
    title: 'Programming Languages',
    skills: ['Python', 'C', 'R', 'SQL', 'Dart', 'Arduino C'],
  },
  {
    title: 'Machine Learning',
    skills: ['Scikit-Learn', 'TensorFlow', 'PyTorch', 'Optuna'],
  },
  {
    title: 'Data Science',
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
  {
    title: 'Backend & Apps',
    skills: ['FastAPI', 'Flask', 'PyQt', 'Firebase'],
  },
  {
    title: 'Databases & Tools',
    skills: ['MySQL', 'PostgreSQL', 'Git', 'GitHub', 'VS Code', 'Kaggle', 'Google Colab'],
  },
  {
    title: 'Engineering',
    skills: ['OOP', 'Data Structures', 'Algorithms', 'System Design', 'SDLC', 'ESP32', 'Arduino'],
  },
];

const experiences = [
  {
    role: 'Mentor',
    organization: 'World Robotics Olympiad Bangladesh',
    duration: 'June 2025 - Present',
    summary:
      'Mentoring robotics teams, supporting STEM education, guiding robot design and programming, and preparing students for competitions.',
    tags: ['Leadership', 'Mentorship', 'Robotics', 'Communication'],
  },
  {
    role: 'President',
    organization: 'NITER Computer Club',
    duration: 'Leadership Role',
    summary:
      'Leading club operations, organizing workshops and technical events, managing teams, and promoting innovation among students.',
    tags: ['Team Management', 'Events', 'Community'],
  },
  {
    role: 'Research Assistant',
    organization: 'Research Ustad',
    duration: 'Research Role',
    summary:
      'Assisting research activities, conducting literature reviews, supporting technical implementations, and exploring AI technologies.',
    tags: ['Research', 'AI', 'Technical Writing'],
  },
  {
    role: 'AI/ML Self-Learning & Practice',
    organization: 'Independent Development',
    duration: 'January 2024 - Present',
    summary:
      'Building ML models, preparing data pipelines, optimizing model performance, deploying APIs, and developing AI applications.',
    tags: ['ML Models', 'API Deployment', 'Optimization'],
  },
];

type Project = {
  name: string;
  subtitle: string;
  status: string;
  stack: string[];
  features: string[];
  image: string;
  github?: string;
  demo?: string;
};

const projects: Project[] = [
  {
    name: 'AgriSense',
    subtitle: 'Machine Learning Powered Crop & Fertilizer Guidance Platform',
    status: 'Completed',
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'FastAPI', 'Optuna'],
    features: ['Crop recommendation', 'Fertilizer recommendation', 'Data analysis', 'Model deployment'],
    image: agriSenseImage,
    github: 'https://github.com/fksifat/hyperparameters-main',
  },
  {
    name: 'SendFlow',
    subtitle: 'Bulk Email Automation System',
    status: 'Completed',
    stack: ['Python', 'PyQt', 'SMTP', 'Inno Setup'],
    features: ['Bulk email sending', 'User-friendly GUI', 'Windows installer support'],
    image: sendFlowImage,
    github: 'https://github.com/fksifat/SendFlow-main',
  },
  {
    name: 'AI Traffic Management System',
    subtitle: 'Computer vision based smart traffic platform',
    status: 'Development',
    stack: ['YOLO', 'OpenCV', 'ESP32', 'Blockchain', 'SDN'],
    features: ['Smart traffic control', 'Emergency vehicle prioritization', 'Congestion reduction'],
    image: aiTrafficImage,
    github: 'https://github.com/fksifat/hyperparameters-main',
  },
  {
    name: 'SafeVault',
    subtitle: 'Cross-Platform Backup Application',
    status: 'MVP Completed',
    stack: ['Python', 'PyQt', 'SQLite', 'Multithreading', 'ZIP Compression', 'AES-256 Encryption'],
    features: ['Backup job management', 'Source and destination setup', 'Custom backup settings'],
    image: safeVaultImage,
    github: 'https://github.com/fksifat/SafeVault',
  },
];

const researchInterests = [
  'Artificial Intelligence',
  'Machine Learning',
  'Deep Learning',
  'Internet of Things',
  'Wireless Communication',
  'LoRa Networks',
  'Bioinformatics',
  'Smart Agriculture',
  'Computer Vision',
  'Embedded Systems',
  'System Design',
];

const achievements = [
  'Participated in ITSS-IoE 2025 Conference.',
  'Secured 4th Place in BUBT Artificial Intelligence Conquest 2025.',
  'Secured 2nd Place in AI Hackathon 2025.',
  'Mentor at World Robotics Olympiad Bangladesh.',
  'President of NITER Computer Club.',
  'Research Assistant at Research Ustad.',
];

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-secondary">{eyebrow}</p>
      <h2 className="text-3xl font-bold text-paper md:text-4xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-7 text-slate-300">{text}</p> : null}
    </div>
  );
}

function PlaceholderMedia({ label }: { label: string }) {
  return (
    <div className="flex aspect-[16/10] min-h-44 w-full items-center justify-center rounded-lg border border-dashed border-slate-500/70 bg-slate-900/70 text-center text-sm font-medium text-slate-400">
      {label}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-ink text-paper">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/86 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <a href="#home" className="flex items-center gap-3 font-semibold">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-sm">
              FK
            </span>
            <span>Farhan Kabir Sifat</span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="rounded-md border border-white/10 p-2 text-slate-200 md:hidden"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {menuOpen ? (
          <div className="border-t border-white/10 bg-ink px-5 py-4 md:hidden">
            <div className="mx-auto grid max-w-7xl gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-3 text-sm text-slate-200 hover:bg-white/10"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main>
        <section id="home" className="relative overflow-hidden pt-28">
          <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />
          <div className="relative z-10 mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-5 pb-16 pt-10 lg:grid-cols-[1.08fr_0.92fr]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-2 text-sm font-medium text-secondary">
                <Sparkles size={16} />
                AI & Machine Learning Developer
              </p>
              <h1 className="max-w-4xl text-5xl font-bold leading-tight text-paper md:text-7xl">
                Farhan Kabir Sifat
              </h1>
              <p className="mt-5 max-w-2xl text-xl font-semibold text-slate-200">
                AI & Machine Learning Developer | Robotics Mentor | Research
                Enthusiast | Project Manager
              </p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                Building intelligent solutions through Artificial Intelligence,
                Machine Learning, IoT, and Software Engineering while mentoring
                the next generation of innovators.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  onClick={() => scrollToSection("projects")}
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-blue-500"
                >
                  View Projects
                  <ArrowDown size={18} />
                </a>
                <a
                  href={cvUrl}
                  download="Farhan-Kabir-Sifat-CV.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Download Resume
                  <Download size={18} />
                </a>
                <a
                  href="#contact"
                  onClick={() => scrollToSection("contact")}
                  className="inline-flex items-center gap-2 rounded-md border border-secondary/40 px-5 py-3 text-sm font-semibold text-secondary transition hover:bg-secondary/10"
                >
                  Contact Me
                  <Mail size={18} />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative"
            >
              <div className="rounded-lg border border-white/10 bg-slate-900/70 p-4 shadow-glow backdrop-blur">
                <img
                  src={profileImage}
                  alt="Farhan Kabir Sifat professional portrait"
                  className="aspect-[16/10] min-h-44 w-full rounded-lg object-cover object-center"
                />
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-md bg-white/5 p-4">
                    <p className="text-2xl font-bold text-secondary">AI/ML</p>
                    <p className="text-sm text-slate-400">Primary Focus</p>
                  </div>
                  <div className="rounded-md bg-white/5 p-4">
                    <p className="text-2xl font-bold text-accent">5+</p>
                    <p className="text-sm text-slate-400">Featured Projects</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-slate-950/60 py-12">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mb-6 flex items-center gap-3">
              <Rocket className="text-secondary" size={24} />
              <h2 className="text-2xl font-bold">Currently Working On</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {workingOn.map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-5 text-sm font-medium text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section-pad">
          <div className="mx-auto max-w-7xl px-5">
            <SectionHeading
              eyebrow="About Me"
              title="Research-minded CSE student building practical intelligent systems."
              text="I enjoy transforming ideas into useful products and exploring technologies that can solve real-world problems."
            />
            <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
                <p className="leading-8 text-slate-300">
                  I am a Computer Science and Engineering student at the
                  National Institute of Textile Engineering and Research (NITER)
                  is a constituent institute of the University of Dhaka,
                  passionate about Artificial Intelligence, Machine Learning,
                  Software Development, IoT Systems, and Research.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
                  <span className="inline-flex items-center gap-2 rounded-md bg-white/5 px-3 py-2">
                    <MapPin size={16} /> Bangladesh
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-md bg-white/5 px-3 py-2">
                    <BookOpen size={16} /> CSE Student
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-md bg-white/5 px-3 py-2">
                    <Code2 size={16} /> AI/ML Practice
                  </span>
                </div>
              </div>
              <div className="grid gap-4">
                <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
                  <GraduationCap className="mb-4 text-secondary" size={28} />
                  <h3 className="text-xl font-semibold">
                    B.Sc. in Computer Science & Engineering
                  </h3>
                  <p className="mt-2 text-slate-300">
                    National Institute of Textile Engineering and Research
                    (NITER)
                  </p>
                  <p className="mt-2 text-sm text-slate-400">2022 - 2027</p>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
                  <GraduationCap className="mb-4 text-accent" size={28} />
                  <h3 className="text-xl font-semibold">
                    Higher Secondary Certificate
                  </h3>
                  <p className="mt-2 text-slate-300">
                    Mohammadpur Preparatory School & College
                  </p>
                  <p className="mt-2 text-sm text-slate-400">2021</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-pad bg-slate-950/60">
          <div className="mx-auto max-w-7xl px-5">
            <SectionHeading
              eyebrow="Skills"
              title="Technical stack across AI, software, data, and embedded systems."
            />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-6"
                >
                  <h3 className="mb-4 text-lg font-semibold">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-slate-800 px-3 py-2 text-sm text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section-pad">
          <div className="mx-auto max-w-7xl px-5">
            <SectionHeading
              eyebrow="Experience"
              title="Leadership, mentorship, research, and practice."
            />
            <div className="grid gap-5 lg:grid-cols-2">
              {experiences.map((item) => (
                <article
                  key={`${item.role}-${item.organization}`}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-6"
                >
                  <div className="mb-4 flex items-start gap-4">
                    <div className="rounded-md bg-primary/15 p-3 text-secondary">
                      <BriefcaseBusiness size={22} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{item.role}</h3>
                      <p className="text-slate-300">{item.organization}</p>
                      <p className="mt-1 text-sm text-slate-500">
                        {item.duration}
                      </p>
                    </div>
                  </div>
                  <p className="leading-7 text-slate-300">{item.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section-pad bg-slate-950/60">
          <div className="mx-auto max-w-7xl px-5">
            <SectionHeading
              eyebrow="Projects"
              title="Featured work ready for screenshots, demos, and repository links."
              text="Each project includes space for final repository and demo links when they are ready."
            />
            <div className="grid gap-6 lg:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.name}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-5"
                >
                  <img
                    src={project.image}
                    alt={`${project.name} project preview`}
                    className="aspect-[16/10] min-h-44 w-full rounded-lg border border-white/10 bg-slate-900 object-cover object-top"
                  />
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-bold">{project.name}</h3>
                      <p className="mt-1 text-slate-300">{project.subtitle}</p>
                    </div>
                    <span className="rounded-md border border-secondary/30 bg-secondary/10 px-3 py-1.5 text-sm font-medium text-secondary">
                      {project.status}
                    </span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-slate-800 px-3 py-1.5 text-xs text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-5 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex gap-3">
                    <a
                      href={project.github ?? "#projects"}
                      target={project.github ? "_blank" : undefined}
                      rel={project.github ? "noreferrer" : undefined}
                      aria-disabled={!project.github}
                      className={`inline-flex items-center gap-2 rounded-md border border-white/15 px-4 py-2 text-sm font-semibold text-slate-100 ${project.github ? "hover:bg-white/10" : "cursor-not-allowed opacity-55"}`}
                    >
                      GitHub
                      <Github size={17} />
                    </a>
                    <a
                      href={project.demo ?? "#projects"}
                      target={project.demo ? "_blank" : undefined}
                      rel={project.demo ? "noreferrer" : undefined}
                      aria-disabled={!project.demo}
                      className={`inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white ${project.demo ? "hover:bg-blue-500" : "cursor-not-allowed opacity-55"}`}
                    >
                      Demo
                      <ExternalLink size={17} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading
                eyebrow="Research"
                title="Research interests and future goals."
              />
              <div className="flex flex-wrap gap-2">
                {researchInterests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <SectionHeading
                eyebrow="Achievements"
                title="Competitions, conferences, and recognition."
              />
              <div className="grid gap-3">
                {achievements.map((achievement) => (
                  <div
                    key={achievement}
                    className="flex gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4 text-slate-300"
                  >
                    <Award className="mt-0.5 shrink-0 text-accent" size={20} />
                    <span>{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-slate-950/60 py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
                Resume
              </p>
              <h2 className="text-3xl font-bold">
                Resume preview and download placeholder
              </h2>
              <p className="mt-3 max-w-2xl text-slate-300">
                Download the latest CV for a quick overview of education,
                experience, skills, and projects.
              </p>
            </div>
            <a
              href={cvUrl}
              download
              className="inline-flex w-fit items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500"
            >
              Download Resume
              <Download size={18} />
            </a>
          </div>
        </section>

        <section id="contact" className="section-pad">
          <div className="mx-auto max-w-7xl px-5">
            <SectionHeading
              eyebrow="Contact"
              title="Open for internships, research collaborations, and professional networking."
            />
            <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
                <h3 className="text-xl font-semibold">Contact Information</h3>
                <div className="mt-6 grid gap-4 text-slate-300">
                  <a
                    className="flex items-center gap-3 hover:text-white"
                    href="mailto:fksifat12@gmail.com"
                  >
                    <Mail className="text-secondary" size={20} />
                    fksifat12@gmail.com
                  </a>
                  <a
                    className="flex items-center gap-3 hover:text-white"
                    href="tel:+8801718360044"
                  >
                    <Phone className="text-secondary" size={20} />
                    +8801718360044
                  </a>
                  <a
                    className="flex items-center gap-3 hover:text-white"
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github className="text-secondary" size={20} />
                    github.com/fksifat
                  </a>
                  <a
                    className="flex items-center gap-3 hover:text-white"
                    href={linkedInUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Linkedin className="text-secondary" size={20} />
                    linkedin.com/in/farhankabirsifat
                  </a>
                </div>
              </div>
              <form className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-medium text-slate-300">
                    Name
                    <input
                      className="field"
                      type="text"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-medium text-slate-300">
                    Email
                    <input
                      className="field"
                      type="email"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                <label className="mt-4 grid gap-2 text-sm font-medium text-slate-300">
                  Subject
                  <input
                    className="field"
                    type="text"
                    placeholder="Project, opportunity, or collaboration"
                  />
                </label>
                <label className="mt-4 grid gap-2 text-sm font-medium text-slate-300">
                  Message
                  <textarea
                    className="field min-h-36 resize-y"
                    placeholder="Write your message"
                  />
                </label>
                <button
                  type="button"
                  className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500"
                >
                  Send Message
                  <Send size={18} />
                </button>
                <p className="mt-3 text-sm text-slate-500">
                  Form submission placeholder. A service such as Formspree,
                  EmailJS, or a backend endpoint can be connected later.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>Copyright 2026 Farhan Kabir Sifat. All rights reserved.</p>
          <div className="flex gap-3">
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-md border border-white/10 p-2 hover:bg-white/10"
            >
              <Github size={18} />
            </a>
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-md border border-white/10 p-2 hover:bg-white/10"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:fksifat12@gmail.com"
              aria-label="Email"
              className="rounded-md border border-white/10 p-2 hover:bg-white/10"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
