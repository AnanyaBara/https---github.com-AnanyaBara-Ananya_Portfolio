import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-snapshot',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="snapshot" class="section snapshot">
      <!-- <div class="badge">TL;DR</div> -->
      <h2 class="title">Hi, I'm Ananya</h2>
      <p class="intro">
        A passionate full-stack developer who transforms ideas into elegant, user-friendly web applications
        with clean code and thoughtful design.
      </p>
      <div class="looking-for">
        <div class="looking-header">
          <span class="icon">🔍</span>
          <h3>What I'm Looking For</h3>
        </div>
        <p>
          I'm looking for a frontend or full-stack role at an early-stage startup where I can own features
          end-to-end, work closely with a design team, and ship fast.
        </p>
      </div>
    </section>
  `,
  styles: [`
    .section {
      padding: 4rem 0;
    }

    .snapshot {
      text-align: center;
      padding-top: 6rem;
    }

    .badge {
      display: inline-block;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 0.5rem 1.5rem;
      border-radius: 2rem;
      font-weight: 600;
      font-size: 0.875rem;
      margin-bottom: 2rem;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }

    .title {
      font-size: 3.5rem;
      font-weight: 800;
      color: #2d3748;
      margin-bottom: 1.5rem;
      line-height: 1.2;
    }

    .intro {
      font-size: 1.5rem;
      color: #4a5568;
      max-width: 800px;
      margin: 0 auto 3rem;
      line-height: 1.8;
    }

    .looking-for {
      background: white;
      border-radius: 1rem;
      padding: 2rem;
      max-width: 700px;
      margin: 0 auto;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
      text-align: left;
      border-left: 4px solid #667eea;
    }

    .looking-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }

    .icon {
      font-size: 1.5rem;
    }

    .looking-header h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: #2d3748;
      margin: 0;
    }

    .looking-for p {
      color: #4a5568;
      line-height: 1.8;
      margin: 0;
    }

    @media (max-width: 768px) {
      .snapshot {
        padding-top: 3rem;
      }

      .title {
        font-size: 2.5rem;
      }

      .intro {
        font-size: 1.25rem;
      }

      .looking-for {
        padding: 1.5rem;
      }
    }
  `]
})
export class SnapshotComponent {}
