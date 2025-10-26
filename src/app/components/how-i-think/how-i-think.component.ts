import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-how-i-think',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="thinking" class="section how-i-think">
      <div class="section-header">
        <h2 class="section-title">How I Think</h2>
        <p class="section-subtitle">My approach to building software that matters</p>
      </div>

      <div class="thinking-grid">
        <div class="thinking-card">
          <div class="thinking-icon">💡</div>
          <h3>What I Care About</h3>
          <ul>
            <li>
              <strong>User experience first:</strong> Every technical decision starts with "How does this make life better for the user?"
            </li>
            <li>
              <strong>Clean, maintainable code:</strong> Code is read 10x more than it's written. I optimize for clarity and future developers (including future me).
            </li>
            <li>
              <strong>Ship fast, iterate faster:</strong> Perfect is the enemy of shipped. I believe in getting MVPs out, gathering feedback, and improving rapidly.
            </li>
          </ul>
        </div>

        <div class="thinking-card">
          <div class="thinking-icon">🛠️</div>
          <h3>My Go-To Stack</h3>
          <ul>
            <li>
              <strong>Frontend:</strong> Angular with TypeScript for structure and scalability, especially in team environments where type safety prevents bugs.
            </li>
            <li>
              <strong>Styling:</strong> Tailwind CSS for rapid prototyping and consistency. The utility-first approach eliminates decision fatigue and keeps designs cohesive.
            </li>
            <li>
              <strong>Backend:</strong> Supabase for full-stack features (auth, database, real-time) without the overhead of managing infrastructure.
            </li>
            <li>
              <strong>State Management:</strong> RxJS and Angular Signals for reactive, predictable data flow that scales with application complexity.
            </li>
          </ul>
        </div>

        <div class="thinking-card">
          <div class="thinking-icon">🎯</div>
          <h3>What I Avoid</h3>
          <ul>
            <li>
              <strong>Premature optimization:</strong> I don't optimize until there's a real performance problem backed by data.
            </li>
            <li>
              <strong>Over-engineering:</strong> Simple solutions that work beat complex architectures that impress. YAGNI is my friend.
            </li>
            <li>
              <strong>Analysis paralysis:</strong> I'd rather build three quick prototypes than spend weeks planning the "perfect" solution.
            </li>
          </ul>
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

    .thinking-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }

    .thinking-card {
      background: white;
      border-radius: 1rem;
      padding: 2rem;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .thinking-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.12);
    }

    .thinking-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .thinking-card h3 {
      font-size: 1.5rem;
      font-weight: 700;
      color: #2d3748;
      margin-bottom: 1.5rem;
    }

    .thinking-card ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .thinking-card li {
      color: #4a5568;
      line-height: 1.8;
      margin-bottom: 1.25rem;
      padding-left: 1.5rem;
      position: relative;
    }

    .thinking-card li::before {
      content: '→';
      position: absolute;
      left: 0;
      color: #667eea;
      font-weight: 700;
    }

    .thinking-card li:last-child {
      margin-bottom: 0;
    }

    .thinking-card strong {
      color: #2d3748;
      font-weight: 600;
    }

    @media (max-width: 768px) {
      .thinking-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class HowIThinkComponent {}
