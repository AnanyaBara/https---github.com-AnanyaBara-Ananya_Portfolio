import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  problem: string;
  approach: string;
  techStack: {
    name: string;
    reason: string;
  }[];
  demoUrl?: string;
  outcome: string;
  tags: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="section projects">
      <div class="section-header">
        <h2 class="section-title">Top 2 Projects</h2>
        <p class="section-subtitle">Proof that I can build something real</p>
      </div>

      <div class="projects-grid">
        <div *ngFor="let project of projects; let i = index" class="project-card">
          <div class="project-number">{{ i + 1 }}</div>

          <h3 class="project-title">{{ project.title }}</h3>
          <p class="project-description">{{ project.description }}</p>

          <div class="project-section">
            <h4 class="project-section-title">Problem It Solves</h4>
            <p>{{ project.problem }}</p>
          </div>

          <div class="project-section">
            <h4 class="project-section-title">How I Approached It</h4>
            <p>{{ project.approach }}</p>
          </div>

          <div class="project-section">
            <h4 class="project-section-title">Tech Stack & Decisions</h4>
            <div class="tech-stack">
              <div *ngFor="let tech of project.techStack" class="tech-item">
                <div class="tech-name">{{ tech.name }}</div>
                <div class="tech-reason">{{ tech.reason }}</div>
              </div>
            </div>
          </div>

          <div *ngIf="project.demoUrl" class="project-section">
            <h4 class="project-section-title">Demo</h4>
            <div class="demo-placeholder">
              <span class="demo-icon">🎥</span>
              <p>Video demo: <a [href]="project.demoUrl" target="_blank">Watch here</a></p>
              <small>Add your Loom or screen recording link</small>
            </div>
          </div>

          <div class="project-section">
            <h4 class="project-section-title">Outcome</h4>
            <p>{{ project.outcome }}</p>
          </div>

          <div class="project-tags">
            <span *ngFor="let tag of project.tags" class="tag">{{ tag }}</span>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .section {
      padding: 4rem 0;
    }

    .section-header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 700;
      color: #2d3748;
      margin-bottom: 0.5rem;
    }

    .section-subtitle {
      color: #718096;
      font-size: 1.125rem;
    }

    .projects-grid {
      display: grid;
      gap: 3rem;
    }

    .project-card {
      background: white;
      border-radius: 1rem;
      padding: 2.5rem;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
      position: relative;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .project-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.12);
    }

    .project-number {
      position: absolute;
      top: 1.5rem;
      right: 1.5rem;
      width: 3rem;
      height: 3rem;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 1.25rem;
    }

    .project-title {
      font-size: 2rem;
      font-weight: 700;
      color: #2d3748;
      margin-bottom: 1rem;
    }

    .project-description {
      font-size: 1.125rem;
      color: #4a5568;
      line-height: 1.8;
      margin-bottom: 2rem;
    }

    .project-section {
      margin-bottom: 2rem;
    }

    .project-section-title {
      font-size: 1rem;
      font-weight: 600;
      color: #667eea;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 0.75rem;
    }

    .project-section p {
      color: #4a5568;
      line-height: 1.8;
    }

    .tech-stack {
      display: grid;
      gap: 1rem;
    }

    .tech-item {
      background: #f7fafc;
      padding: 1rem;
      border-radius: 0.5rem;
      border-left: 3px solid #667eea;
    }

    .tech-name {
      font-weight: 600;
      color: #2d3748;
      margin-bottom: 0.25rem;
    }

    .tech-reason {
      color: #718096;
      font-size: 0.875rem;
      line-height: 1.6;
    }

    .demo-placeholder {
      background: #f7fafc;
      padding: 2rem;
      border-radius: 0.5rem;
      text-align: center;
      border: 2px dashed #cbd5e0;
    }

    .demo-icon {
      font-size: 3rem;
      display: block;
      margin-bottom: 1rem;
    }

    .demo-placeholder p {
      margin: 0.5rem 0;
    }

    .demo-placeholder a {
      color: #667eea;
      font-weight: 600;
      text-decoration: none;
    }

    .demo-placeholder a:hover {
      text-decoration: underline;
    }

    .demo-placeholder small {
      color: #a0aec0;
      display: block;
      margin-top: 0.5rem;
    }

    .project-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid #e2e8f0;
    }

    .tag {
      background: #edf2f7;
      color: #4a5568;
      padding: 0.375rem 0.875rem;
      border-radius: 1rem;
      font-size: 0.875rem;
      font-weight: 500;
    }

    @media (max-width: 768px) {
      .project-card {
        padding: 2rem 1.5rem;
      }

      .project-title {
        font-size: 1.5rem;
        padding-right: 3rem;
      }
    }
  `]
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Project Name 1',
      description: 'A platform that helps developers find and collaborate on open source projects.',
      problem: 'New developers struggle to find beginner-friendly open source projects to contribute to, and maintainers struggle to attract contributors.',
      approach: 'Built a matching algorithm that pairs developers with projects based on their skills and interests. Implemented real-time notifications and integrated with GitHub API for seamless project discovery.',
      techStack: [
        {
          name: 'Angular 19',
          reason: 'Chose Angular for its robust TypeScript support, built-in dependency injection, and strong architectural patterns that scale well with team growth. The new signals feature improved performance significantly.'
        },
        {
          name: 'RxJS',
          reason: 'Perfect for handling complex async operations like real-time updates and API calls. Preferred over Promises for better composability and cancellation support.'
        },
        {
          name: 'Tailwind CSS',
          reason: 'Selected over traditional CSS frameworks for rapid prototyping and consistent design. Utility-first approach eliminated the need for custom CSS and reduced bundle size by 40%.'
        }
      ],
      demoUrl: '#',
      outcome: 'Successfully matched 250+ developers with projects in first month. Average time to first contribution decreased from 2 weeks to 3 days. Received positive feedback from 15+ maintainers.',
      tags: ['Angular', 'TypeScript', 'RxJS', 'REST API', 'GitHub API']
    },
    {
      title: 'Project Name 2',
      description: 'A productivity app that helps remote teams stay connected and productive.',
      problem: 'Remote teams lose context and connection without spontaneous office interactions, leading to decreased collaboration and team morale.',
      approach: 'Created virtual "water cooler" spaces with scheduled casual meetups and async standup features. Built smart scheduling that respects time zones and work preferences.',
      techStack: [
        {
          name: 'Angular Signals',
          reason: 'Leveraged the new signals API for fine-grained reactivity, reducing unnecessary re-renders by 60%. This was crucial for real-time features without compromising performance.'
        },
        {
          name: 'WebSockets',
          reason: 'Chose WebSockets over polling for real-time updates to reduce server load and provide instant feedback. Implemented reconnection logic and message queuing for reliability.'
        },
        {
          name: 'Supabase',
          reason: 'Selected Supabase over Firebase for better PostgreSQL support and easier data modeling. Real-time subscriptions worked seamlessly with Angular, and row-level security simplified auth.'
        }
      ],
      demoUrl: '#',
      outcome: 'Deployed to 5 teams (50+ users). 85% reported feeling more connected to teammates. Average daily team interactions increased 3x. Featured in a remote work newsletter with 10k+ subscribers.',
      tags: ['Angular', 'WebSockets', 'Supabase', 'Real-time', 'PWA']
    }
  ];
}
