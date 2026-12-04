import {
  ArrowUpRight, Github, Linkedin, Mail, Code2, Layers3, Gauge,
  Smartphone, ExternalLink, BriefcaseBusiness, Download
} from "lucide-react";

const skills = [
  "React.js", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit",
  "Jotai", "Node.js", "Express.js", "Material UI", "Tailwind CSS",
  "Jest", "React Testing Library", "Webpack", "GraphQL"
];

const projects = [
  {
    number: "01",
    name: "ProShop",
    type: "Full-stack e-commerce application",
    description:
      "A MERN-stack commerce application with separate customer, admin, and delivery workflows. Customers can browse and order products, admins can manage product listings, and delivery agents can update delivery status.",
    stack: ["React", "Express.js", "Redux Toolkit", "Cloudinary", "OAuth2", "Stripe", "GraphQL"],
    highlights: ["Product listing and administration", "Customer ordering flow", "Password reset flow", "Delivery status management"],
    link: "https://github.com/utsavj06",
    linkLabel: "Explore GitHub",
    className: "project-blue"
  },
  {
    number: "02",
    name: "Calcmate",
    type: "Reusable React calculator library",
    description:
      "A reusable calculator library built to be integrated into React applications. The project demonstrates component reuse, package design, and publishing a developer-facing utility to npm.",
    stack: ["JavaScript", "React", "Node.js", "NPM"],
    highlights: ["Reusable library approach", "Designed for React integration", "Published package"],
    link: "https://www.npmjs.com/search?q=calcmate",
    linkLabel: "Find on npm",
    className: "project-violet"
  }
];

const experience = [
  { company: "Publicis Sapient", role: "Senior Experience Engineer", period: "Nov 2025 – Present", detail: "React UI engineering, Jest and React Testing Library, JavaScript-to-TypeScript migration, rendering optimization, and multi-country environment configuration." },
  { company: "Infosys", role: "Associate Consultant", period: "Dec 2024 – Nov 2025", detail: "Worked on insurance application modernization, employee dashboard development, reusable React components, performance improvements, and device integrations." },
  { company: "Global ITCombine", role: "Frontend Developer", period: "Jul 2024 – Dec 2024", detail: "Migrated admin and account interfaces from AngularJS/jQuery to React and worked with Redux, Material UI, Ant Design, and Webpack." },
  { company: "Wizie.com", role: "Frontend Developer", period: "Sep 2022 – Jun 2024", detail: "Built a flight-booking Progressive Web App and worked on responsive UI, offline access, and frontend performance." },
  { company: "ESSENTIA SoftServ", role: "Software Developer", period: "Jul 2021 – Mar 2022", detail: "Developed frontend modules using HTML, CSS, JavaScript, React, Tailwind CSS, and Redux in an Agile team." }
];

export default function Home() {
  return (
    <main>
      <nav className="nav container">
        <a className="brand" href="#home"><span className="brand-mark">UJ</span><span>Utsav Jaiswal</span></a>
        <div className="nav-links">
          <a href="#work">Projects</a><a href="#about">About</a><a href="#experience">Experience</a>
          <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15}/></a>
        </div>
      </nav>

      <section className="hero container" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR SELECT FREELANCE PROJECTS</div>
          <h1>Building thoughtful<br/><span>web experiences.</span></h1>
          <p className="hero-intro">
            I&apos;m Utsav, a frontend engineer specializing in React and Next.js.
            I build responsive interfaces, practical dashboards, and API-driven
            applications that help businesses move forward.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-secondary" href="#contact">Contact me <Mail size={16}/></a>
          </div>
          <div className="hero-meta">
            <span><Code2 size={16}/> 5 years of experience</span>
            <span><Layers3 size={16}/> React · Next.js · TypeScript</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Decorative code card">
          <div className="orb orb-one"/><div className="orb orb-two"/>
          <div className="code-window">
            <div className="window-top"><div><i/><i/><i/></div><span>portfolio.tsx</span><span>•••</span></div>
            <div className="code-content">
              <div><span className="line-no">01</span><span className="code-purple">const</span> developer = {"{"}</div>
              <div><span className="line-no">02</span>&nbsp;&nbsp;name: <span className="code-green">&quot;Utsav&quot;</span>,</div>
              <div><span className="line-no">03</span>&nbsp;&nbsp;role: <span className="code-green">&quot;Frontend Engineer&quot;</span>,</div>
              <div><span className="line-no">04</span>&nbsp;&nbsp;focus: [</div>
              <div><span className="line-no">05</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">&quot;React&quot;</span>,</div>
              <div><span className="line-no">06</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">&quot;Next.js&quot;</span>,</div>
              <div><span className="line-no">07</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">&quot;TypeScript&quot;</span></div>
              <div><span className="line-no">08</span>&nbsp;&nbsp;]</div>
              <div><span className="line-no">09</span>{"}"};</div>
              <div className="code-cursor"><span className="line-no">10</span><span className="code-purple">export default</span> developer;<b/></div>
            </div>
            <div className="window-footer"><span><i/> TypeScript</span><span>UTF-8&nbsp;&nbsp; LF</span></div>
          </div>
          <div className="floating-tag"><Gauge size={16}/> Performance-minded UI</div>
          <div className="floating-tag tag-bottom"><Smartphone size={16}/> Responsive by default</div>
        </div>
      </section>

      <section className="stats container">
        <div><strong>5<span>+</span></strong><small>Years building web apps</small></div>
        <div><strong>React</strong><small>Primary frontend stack</small></div>
        <div><strong>End-to-end</strong><small>From UI to API integration</small></div>
      </section>

      <section className="section container" id="work">
        <div className="section-heading">
          <div><div className="eyebrow">SELECTED PERSONAL WORK</div><h2>Projects I&apos;ve built<span>.</span></h2></div>
          <p>A couple of independent projects that show how I approach product features, reusable code, and full-stack development.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project-card ${project.className}`} key={project.name}>
              <div className="project-top"><span className="project-number">{project.number} / PERSONAL PROJECT</span><span className="project-icon"><Code2 size={20}/></span></div>
              <div className="project-art">
                {project.name === "ProShop" ? (
                  <div className="mock-store">
                    <div className="mock-nav"><b>pro<span>shop.</span></b><div>Products&nbsp;&nbsp; Orders&nbsp;&nbsp; Account</div><span className="mock-cart">Cart (2)</span></div>
                    <div className="mock-body"><div><small>FEATURED COLLECTION</small><h3>Find your<br/>everyday essentials.</h3><p>Discover products picked for you.</p><button>Explore products ↗</button></div><div className="mock-product"><div className="mock-product-shape"/></div></div>
                  </div>
                ) : (
                  <div className="mock-calc"><div className="calc-label">CALCMATE · REACT UTILITY</div><div className="calc-screen">128 <small>÷ 4</small></div><div className="calc-keys"><i>AC</i><i>±</i><i>%</i><i>÷</i><i>7</i><i>8</i><i>9</i><i>×</i><i>4</i><i>5</i><i>6</i><i>−</i><i>1</i><i>2</i><i>3</i><i>+</i><i className="zero">0</i><i>.</i><i className="equals">=</i></div></div>
                )}
              </div>
              <div className="project-info">
                <div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p>
                <ul>{project.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                <div className="tag-list">{project.stack.map((s) => <span key={s}>{s}</span>)}</div>
                <a className="text-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <ArrowUpRight size={16}/></a>
              </div>
            </article>
          ))}
        </div>
        <p className="project-note">Project descriptions are based on personal work listed in my CV. Links above point to my developer profile or package search; replace them with the exact repository and package URLs before publishing.</p>
      </section>

      <section className="about-section" id="about">
        <div className="container about-grid">
          <div><div className="eyebrow">A LITTLE ABOUT ME</div><h2>Clean code.<br/><span>Useful products.</span></h2></div>
          <div className="about-copy">
            <p>I&apos;m a frontend engineer with 5 years of experience building and improving web applications across e-commerce, insurance, and SaaS environments.</p>
            <p>I enjoy turning requirements into maintainable interfaces: reusable components, predictable state, accessible responsive layouts, and thoughtful performance improvements.</p>
            <div className="skill-cloud">{skills.map((s) => <span key={s}>{s}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="section container" id="experience">
        <div className="section-heading">
          <div><div className="eyebrow">PROFESSIONAL BACKGROUND</div><h2>Where I&apos;ve worked<span>.</span></h2></div>
          <p>Professional experience is shown separately from personal projects. Some client work may be confidential and is not presented as independently owned work.</p>
        </div>
        <div className="timeline">
          {experience.map((job) => <div className="timeline-item" key={job.company}>
            <div className="timeline-marker"/><div className="timeline-main"><div className="timeline-title"><h3>{job.company}</h3><span>{job.period}</span></div><strong>{job.role}</strong><p>{job.detail}</p></div>
          </div>)}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-inner">
          <div className="eyebrow">HAVE A PROJECT IN MIND?</div>
          <h2>Let&apos;s build something<br/><span>useful together.</span></h2>
          <p>Need help with a React interface, a Next.js website, or an existing frontend that needs attention? Tell me what you&apos;re working on.</p>
          <a className="button button-light" href="mailto:utsav96jaiswal@gmail.com?subject=React%20%2F%20Next.js%20Project%20Enquiry">Start a conversation <ArrowUpRight size={17}/></a>
          <div className="contact-links">
            <a href="mailto:utsav96jaiswal@gmail.com"><Mail size={16}/> utsav96jaiswal@gmail.com</a>
            <a href="https://github.com/utsavj06" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
            <a href="https://linkedin.com/in/utsav-jaiswal-a2200ab8" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>
          </div>
        </div>
      </section>
      <footer className="footer container"><span>© {new Date().getFullYear()} Utsav Jaiswal</span><span>Designed & built with Next.js</span><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}