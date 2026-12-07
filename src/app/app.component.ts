import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_CONFIG } from './core/config/portfolio.config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="topbar">
      <a class="brand" href="#home" aria-label="Go to home"><span class="brand-mark">✦</span> {{ config.identity.name }}</a>
      <nav aria-label="Main navigation">
        <a href="#about">About</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#projects">Projects</a>
      </nav>
      <a class="nav-cta" href="#contact">Let's talk <span>↗</span></a>
    </header>

    <main>
      <section class="hero section-shell" id="home">
        <div class="hero-copy">
          <div class="eyebrow"><span class="status-dot"></span>{{ config.identity.availability }}</div>
          <p class="overline">HELLO, I'M</p>
          <h1>{{ config.identity.name }}<br><span> {{ config.identity.role }}.</span></h1>
          <p class="hero-intro">{{ config.identity.headline }} I work across modern frontend, backend, and cloud platforms to deliver thoughtful software.</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#projects">Explore my work <span>↗</span></a>
            <a class="button button-quiet" href="#contact">Get in touch</a>
          </div>
          <div class="hero-meta"><span><strong>{{ config.identity.experienceYears }}</strong> years experience</span><i></i><span>{{ config.identity.location }}</span></div>
        </div>
        <div class="hero-art" aria-label="Abstract technology illustration">
          <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
          <div class="art-core"><span> &lt;/&gt; </span><small>BUILD · SHIP · IMPROVE</small></div>
          <div class="float-card card-top"><span class="mini-icon">⌘</span><div><b>Clean code</b><small>Built to scale</small></div></div>
          <div class="float-card card-bottom"><span class="mini-icon purple">✧</span><div><b>Cloud ready</b><small>From dev to deploy</small></div></div>
          <span class="spark spark-one">✳</span><span class="spark spark-two">✦</span>
        </div>
      </section>

      <section class="stats section-shell">
        <div><strong>{{ config.identity.experienceYears }}</strong><span>Years of experience</span></div>
        <div><strong>Full Stack</strong><span>Product development</span></div>
        <div><strong>Cloud</strong><span>Deployment & delivery</span></div>
        <div><strong>Quality</strong><span>Reliable engineering</span></div>
      </section>

      <section class="content-section section-shell" id="about">
        <div class="section-kicker">01 / ABOUT</div><div class="section-heading"><h2>Engineering with<br><span>purpose.</span></h2><p>I enjoy turning complex requirements into maintainable, user-friendly applications. My approach combines clear architecture, practical problem-solving, and continuous improvement.</p></div>
        <div class="about-grid"><article class="about-card"><span>01</span><h3>Think in systems</h3><p>Designing clean APIs, modular applications, and maintainable solutions.</p></article><article class="about-card"><span>02</span><h3>Build for people</h3><p>Creating accessible, responsive experiences with attention to detail.</p></article><article class="about-card"><span>03</span><h3>Ship with confidence</h3><p>Applying testing, automation, and cloud practices to deliver reliably.</p></article></div>
      </section>

      <section class="content-section section-shell" id="skills">
        <div class="section-kicker">02 / EXPERTISE</div><div class="section-heading"><h2>Tools of the<br><span>trade.</span></h2><p>A practical toolkit across frontend, backend, data, and cloud engineering. Update this list to reflect your verified skills.</p></div>
        <div class="skill-groups">
          <div class="skill-group"><h3>Frontend</h3><div class="chips"><span>Angular</span><span>React</span><span>TypeScript</span><span>JavaScript</span><span>HTML</span><span>SCSS</span></div></div>
          <div class="skill-group"><h3>Backend</h3><div class="chips"><span>C#</span><span>.NET</span><span>ASP.NET Core</span><span>Web API</span><span>Microservices</span></div></div>
          <div class="skill-group"><h3>Data & Cloud</h3><div class="chips"><span>SQL Server</span><span>BigQuery</span><span>Azure</span><span>Google Cloud</span><span>Docker</span><span>CI/CD</span></div></div>
        </div>
      </section>

      <section class="content-section section-shell" id="experience">
        <div class="section-kicker">03 / EXPERIENCE</div><div class="section-heading"><h2>Experience that<br><span>moves things forward.</span></h2><p>Add your verified employers, dates, responsibilities, and measurable outcomes here.</p></div>
        <div class="timeline"><div class="timeline-line"></div><article class="timeline-item"><span class="timeline-dot"></span><div><small>PROFESSIONAL EXPERIENCE</small><h3>Full Stack Engineer</h3><p class="muted">Company name · Employment dates</p><p>Replace this placeholder with your real role summary, key contributions, and business impact.</p></div></article></div>
      </section>

      <section class="content-section section-shell" id="projects">
        <div class="section-kicker">04 / SELECTED WORK</div><div class="section-heading"><h2>Projects built to<br><span>solve real problems.</span></h2><p>A selection of engineering work. Add repository links, screenshots, and verified project outcomes.</p></div>
        <div class="project-grid">
          <article class="project-card"><div class="project-visual visual-one"><span>01</span><div class="mock-window"><i></i><i></i><i></i><b>Restaurant<br>Management</b><small>ORDERS · INVENTORY · INSIGHTS</small></div></div><div class="project-info"><div><h3>Restaurant Management System</h3><p>Management platform for restaurant operations, orders, inventory, and dashboards.</p></div><span class="project-arrow">↗</span></div><div class="project-tags"><span>.NET</span><span>Angular / React</span><span>SQL Server</span></div></article>
          <article class="project-card"><div class="project-visual visual-two"><span>02</span><div class="architecture"><b>API</b><i></i><b>Cloud</b><i></i><b>Data</b></div></div><div class="project-info"><div><h3>Cloud-ready API Platform</h3><p>Placeholder for a real API, integration, or cloud deployment project.</p></div><span class="project-arrow">↗</span></div><div class="project-tags"><span>ASP.NET Core</span><span>Azure</span><span>CI/CD</span></div></article>
        </div>
      </section>

      <section class="contact-section" id="contact"><div class="section-shell contact-inner"><div><div class="section-kicker">05 / CONTACT</div><h2>Have a good idea?<br><span>Let's build it.</span></h2><p>I'm open to discussing engineering opportunities and interesting projects.</p></div><div class="contact-links"><a [href]="'mailto:' + config.contact.email">{{ config.contact.email }} <span>↗</span></a><a [href]="config.social.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn <span>↗</span></a><a [href]="config.social.github" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a></div></div></section>
    </main>
    <footer class="footer section-shell"><span>© {{ year }} {{ config.identity.name }}. Built with care.</span><a href="#home">Back to top ↑</a></footer>
  `,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly config = PORTFOLIO_CONFIG;
  readonly year = new Date().getFullYear();
}
