import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_CONFIG } from './core/config/portfolio.config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="site-shell" [class.theme-system-light]="theme === 'system' && systemPrefersLight" [class.theme-dark]="theme === 'dark'">
    <header class="topbar">
      <a class="brand" href="#home" aria-label="Go to home"><span class="brand-mark">✦</span>{{ config.identity.name }}</a>
      <button class="menu-toggle" type="button" (click)="menuOpen = !menuOpen" [attr.aria-expanded]="menuOpen" aria-controls="main-navigation">
        <span></span><span></span><span class="sr-only">Toggle navigation</span>
      </button>
      <nav id="main-navigation" [class.is-open]="menuOpen" aria-label="Main navigation">
        <a href="#about" (click)="navigateToSection($event, 'about')">About</a>
        <a href="#skills" (click)="navigateToSection($event, 'skills')">Skills</a>
        <a href="#experience" (click)="navigateToSection($event, 'experience')">Experience</a>
        <a href="#projects" (click)="navigateToSection($event, 'projects')">Projects</a>
        <a href="#contact" class="mobile-contact" (click)="navigateToSection($event, 'contact')">Contact</a>
        <div class="theme-menu" aria-label="Theme options">
          <span class="theme-menu-label">Theme</span>
          <div class="theme-switcher" role="group" aria-label="Choose theme">
            <button type="button" class="theme-choice" [class.selected]="theme === 'system'" [attr.aria-pressed]="theme === 'system'" (click)="setTheme('system')">System</button>
            <button type="button" class="theme-choice" [class.selected]="theme === 'default'" [attr.aria-pressed]="theme === 'default'" (click)="setTheme('default')">Default</button>
            <button type="button" class="theme-choice" [class.selected]="theme === 'dark'" [attr.aria-pressed]="theme === 'dark'" (click)="setTheme('dark')">Dark</button>
          </div>
        </div>
      </nav>
      <a class="nav-cta" href="#contact">Let's talk <span>↗</span></a>
    </header>

    <main>
      <section class="hero section-shell" id="home">
        <div class="hero-copy">
          <div class="eyebrow"><span class="status-dot"></span>{{ config.identity.availability }}</div>
          <p class="overline">HELLO, I'M</p>
          <h1>{{ config.identity.name }}<br><span>{{ config.identity.role }}.</span></h1>
          <p class="hero-intro">{{ config.identity.headline }} I work across frontend, backend, and cloud technologies to build dependable digital products.</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#projects">Explore my work <span>↗</span></a>
            <a class="button button-quiet" href="#contact">Get in touch</a>
          </div>
          <div class="hero-meta"><span><strong>{{ config.identity.experienceYears }}</strong> years experience</span><i></i><span>{{ config.identity.location }}</span></div>
        </div>
        <div class="hero-art" aria-label="Faizan Ali profile and software engineering illustration">
          <img class="profile-photo" src="https://avatars.githubusercontent.com/u/317511295?v=4" alt="Faizan Ali profile photo" referrerpolicy="no-referrer">
          <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
          <div class="art-core"><span>&lt;/&gt;</span><small>BUILD · SHIP · IMPROVE</small></div>
          <div class="float-card card-top"><span class="mini-icon">⌘</span><div><b>Clean code</b><small>Built to scale</small></div></div>
          <div class="float-card card-bottom"><span class="mini-icon purple">✧</span><div><b>Cloud ready</b><small>From dev to deploy</small></div></div>
          <span class="spark spark-one">✳</span><span class="spark spark-two">✦</span>
        </div>
      </section>

      <section class="stats section-shell" aria-label="Professional highlights">
        <div><strong>{{ config.identity.experienceYears }}</strong><span>Years of experience</span></div>
        <div><strong>Full Stack</strong><span>Application development</span></div>
        <div><strong>Cloud</strong><span>Deployment & delivery</span></div>
        <div><strong>Quality</strong><span>Reliable engineering</span></div>
      </section>

      <section class="content-section section-shell" id="about">
        <div class="section-kicker">01 / ABOUT</div>
        <div class="section-heading"><h2>Engineering with<br><span>purpose.</span></h2><p>I enjoy turning complex requirements into maintainable, user-friendly applications. My approach combines practical problem-solving, thoughtful architecture, and continuous improvement.</p></div>
        <div class="about-grid">
          <article class="about-card"><span>01</span><h3>Think in systems</h3><p>Designing modular applications, clear APIs, and maintainable solutions.</p></article>
          <article class="about-card"><span>02</span><h3>Build for people</h3><p>Creating responsive user experiences with attention to usability and detail.</p></article>
          <article class="about-card"><span>03</span><h3>Deliver with confidence</h3><p>Using testing, automation, and cloud practices to support reliable delivery.</p></article>
        </div>
      </section>

      <section class="content-section section-shell" id="skills">
        <div class="section-kicker">02 / EXPERTISE</div>
        <div class="section-heading"><h2>Tools of the<br><span>trade.</span></h2><p>A practical toolkit across frontend, backend, data, and cloud engineering. The final skill list can be tailored to verified hands-on experience.</p></div>
        <div class="skill-groups">
          <article class="skill-group"><div class="group-icon">◈</div><h3>Frontend</h3><div class="chips"><span>Angular</span><span>React</span><span>TypeScript</span><span>JavaScript</span><span>HTML5</span><span>SCSS</span></div></article>
          <article class="skill-group"><div class="group-icon">⌘</div><h3>Backend</h3><div class="chips"><span>C#</span><span>.NET</span><span>ASP.NET Core</span><span>REST API</span><span>Microservices</span></div></article>
          <article class="skill-group"><div class="group-icon">☁</div><h3>Data & Cloud</h3><div class="chips"><span>SQL Server</span><span>BigQuery</span><span>Azure</span><span>Google Cloud</span><span>Docker</span><span>CI/CD</span></div></article>
        </div>
      </section>

      <section class="content-section section-shell" id="experience">
        <div class="section-kicker">03 / EXPERIENCE</div>
        <div class="section-heading"><h2>Experience that<br><span>moves things forward.</span></h2><p>A concise view of professional experience, responsibilities, and outcomes. Employer names and dates will be added after confirmation.</p></div>
        <div class="timeline">
          <div class="timeline-line"></div>
          <article class="timeline-item"><span class="timeline-dot"></span><div class="timeline-content"><small>PROFESSIONAL EXPERIENCE</small><h3>Full Stack Engineer</h3><p class="muted">Company name · Employment dates to be added</p><p>Experience summary, key contributions, technologies, and measurable business impact will be added here.</p></div></article>
        </div>
      </section>

      <section class="content-section section-shell" id="projects">
        <div class="section-kicker">04 / SELECTED WORK</div>
        <div class="section-heading"><h2>Projects built to<br><span>solve real problems.</span></h2><p>Selected work that demonstrates application development, backend engineering, and cloud delivery. Project details and live links will be verified before publishing.</p></div>
        <div class="project-grid">
          <article class="project-card">
            <div class="project-visual visual-one"><span>01</span><div class="mock-window"><i></i><i></i><i></i><b>Restaurant<br>Management</b><small>ORDERS · INVENTORY · INSIGHTS</small></div></div>
            <div class="project-info"><div><h3>Restaurant Management System</h3><p>A platform concept for restaurant operations, order management, inventory, and dashboards.</p></div><span class="project-arrow">↗</span></div>
            <div class="project-tags"><span>.NET</span><span>Angular</span><span>SQL Server</span><span>Azure</span></div>
          </article>
          <article class="project-card">
            <div class="project-visual visual-two"><span>02</span><div class="architecture"><b>API</b><i></i><b>Cloud</b><i></i><b>Data</b></div></div>
            <div class="project-info"><div><h3>.NET Web API & Cloud Architecture</h3><p>Showcase card for REST API design, microservices concepts, SQL data access, and cloud deployment practices.</p></div><span class="project-arrow">↗</span></div>
            <div class="project-tags"><span>ASP.NET Core</span><span>REST API</span><span>Azure</span><span>CI/CD</span></div>
          </article>
        </div>
      </section>

      <section class="content-section section-shell" id="architecture">
        <div class="section-kicker">05 / HOW I BUILD</div>
        <div class="section-heading"><h2>From idea to<br><span>production.</span></h2><p>Engineering practices that help turn requirements into maintainable software and dependable releases.</p></div>
        <div class="process-grid">
          <article><span>01</span><h3>Understand</h3><p>Clarify requirements, user journeys, and technical constraints.</p></article>
          <article><span>02</span><h3>Architect</h3><p>Separate responsibilities across UI, services, APIs, and data.</p></article>
          <article><span>03</span><h3>Build & verify</h3><p>Develop iteratively with code quality, testing, and observability in mind.</p></article>
          <article><span>04</span><h3>Deploy & improve</h3><p>Use CI/CD and cloud practices to release and continuously improve.</p></article>
        </div>
      </section>

      <section class="content-section section-shell" id="learning">
        <div class="section-kicker">06 / CONTINUOUS LEARNING</div>
        <div class="learning-panel"><div><p class="overline">EXPLORING WHAT'S NEXT</p><h2>Learning, building,<br><span>evolving.</span></h2></div><div><p>Currently exploring Python, Generative AI, retrieval-augmented generation, and agentic AI concepts through structured learning and hands-on practice.</p><div class="learning-tags"><span>Python</span><span>Generative AI</span><span>RAG</span><span>Agentic AI</span></div></div></div>
      </section>

      <section class="contact-section" id="contact"><div class="section-shell contact-inner"><div><div class="section-kicker">07 / CONTACT</div><h2>Have a good idea?<br><span>Let's build it.</span></h2><p>Open to discussing engineering opportunities and interesting software projects.</p></div><div class="contact-links"><a [href]="'mailto:' + config.contact.email">{{ config.contact.email }} <span>↗</span></a><a [href]="config.social.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn <span>↗</span></a><a [href]="config.social.github" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a></div></div></section>
    </main>
    <footer class="footer section-shell"><span>© {{ year }} {{ config.identity.name }}. Built with care.</span><a href="#home">Back to top ↑</a></footer>
    </div>
  `,
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {
  readonly config = PORTFOLIO_CONFIG;
  readonly year = new Date().getFullYear();
  menuOpen = false;
  theme: 'system' | 'default' | 'dark' = this.readSavedTheme();
  systemPrefersLight = false;
  private systemThemeQuery?: MediaQueryList;
  private readonly onSystemThemeChange = (event: MediaQueryListEvent): void => {
    this.systemPrefersLight = !event.matches;
  };

  ngOnInit(): void {
    if (typeof window !== 'undefined' && window.matchMedia) {
      this.systemThemeQuery = window.matchMedia('(prefers-color-scheme: light)');
      this.systemPrefersLight = this.systemThemeQuery.matches;
      this.systemThemeQuery.addEventListener('change', this.onSystemThemeChange);
    }
  }

  ngOnDestroy(): void {
    this.systemThemeQuery?.removeEventListener('change', this.onSystemThemeChange);
  }

  navigateToSection(event: MouseEvent, sectionId: string): void {
    event.preventDefault();
    this.menuOpen = false;
    const target = document.getElementById(sectionId);
    const headerHeight = document.querySelector('.topbar')?.getBoundingClientRect().height ?? 82;
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 18;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      history.replaceState(null, '', '#' + sectionId);
    }
  }

  setTheme(theme: 'system' | 'default' | 'dark'): void {
    this.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Theme still works for this visit. */ }
  }

  private readSavedTheme(): 'system' | 'default' | 'dark' {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      return saved === 'system' || saved === 'dark' ? saved : 'default';
    } catch {
      return 'default';
    }
  }
}
