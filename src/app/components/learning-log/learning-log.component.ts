import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface LearningItem {
  status: 'now' | 'why' | 'building';
  title: string;
  content: string;
  icon: string;
}

@Component({
  selector: 'app-learning-log',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="learning" class="section learning-log">
      <div class="section-header">
        <h2 class="section-title">Learning Log</h2>
        <p class="section-subtitle">A signal of momentum and curiosity</p>
      </div>

      <div class="learning-container">
        <div class="timeline">
          <div *ngFor="let item of learningItems" class="learning-item">
            <div class="item-badge" [class]="item.status">
              <span class="badge-icon">{{ item.icon }}</span>
              <span class="badge-label">{{ getStatusLabel(item.status) }}</span>
            </div>
            <div class="item-content">
              <h3 class="item-title">{{ item.title }}</h3>
              <p class="item-description">{{ item.content }}</p>
            </div>
          </div>
        </div>

        <div class="momentum-card">
          <div class="momentum-header">
            <span class="momentum-icon">📈</span>
            <h3>Current Focus</h3>
          </div>
          <p class="momentum-text">
            Right now I'm diving deep into advanced Angular patterns and exploring how signals
            can revolutionize state management in large-scale applications. I'm also experimenting
            with edge functions to build more performant full-stack apps.
          </p>
          <div class="progress-bar">
            <div class="progress-fill" style="width: 65%"></div>
          </div>
          <p class="progress-label">65% through my current learning sprint</p>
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

    .learning-container {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 3rem;
      align-items: start;
    }

    .timeline {
      background: white;
      border-radius: 1rem;
      padding: 2.5rem;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
    }

    .learning-item {
      display: flex;
      gap: 1.5rem;
      margin-bottom: 2rem;
      padding-bottom: 2rem;
      border-bottom: 1px solid #e2e8f0;
    }

    .learning-item:last-child {
      margin-bottom: 0;
      padding-bottom: 0;
      border-bottom: none;
    }

    .item-badge {
      flex-shrink: 0;
      width: 80px;
      height: 80px;
      border-radius: 1rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .item-badge.now {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .item-badge.why {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      color: white;
    }

    .item-badge.building {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
      color: white;
    }

    .badge-icon {
      font-size: 1.75rem;
      margin-bottom: 0.25rem;
    }

    .item-content {
      flex: 1;
    }

    .item-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: #2d3748;
      margin-bottom: 0.5rem;
    }

    .item-description {
      color: #4a5568;
      line-height: 1.8;
      margin: 0;
    }

    .momentum-card {
      background: white;
      border-radius: 1rem;
      padding: 2rem;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
      position: sticky;
      top: 6rem;
    }

    .momentum-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }

    .momentum-icon {
      font-size: 1.75rem;
    }

    .momentum-header h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: #2d3748;
      margin: 0;
    }

    .momentum-text {
      color: #4a5568;
      line-height: 1.8;
      margin-bottom: 1.5rem;
    }

    .progress-bar {
      height: 8px;
      background: #e2e8f0;
      border-radius: 1rem;
      overflow: hidden;
      margin-bottom: 0.5rem;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 1rem;
      transition: width 0.3s ease;
    }

    .progress-label {
      color: #718096;
      font-size: 0.875rem;
      text-align: center;
      margin: 0;
    }

    @media (max-width: 1024px) {
      .learning-container {
        grid-template-columns: 1fr;
      }

      .momentum-card {
        position: static;
      }
    }

    @media (max-width: 768px) {
      .learning-item {
        flex-direction: column;
        gap: 1rem;
      }

      .item-badge {
        width: 100%;
        flex-direction: row;
        justify-content: flex-start;
        padding: 1rem;
      }

      .badge-icon {
        margin-bottom: 0;
        margin-right: 0.5rem;
      }
    }
  `]
})
export class LearningLogComponent {
  learningItems: LearningItem[] = [
    {
      status: 'now',
      title: 'Advanced Angular Signals',
      content: 'Exploring the new signals API for fine-grained reactivity and how it compares to traditional RxJS patterns for state management.',
      icon: '📚'
    },
    {
      status: 'why',
      title: 'Performance Bottlenecks',
      content: 'Hit limitations with change detection in large lists. Signals offer a more efficient way to handle granular updates without triggering full component re-renders.',
      icon: '🎯'
    },
    {
      status: 'building',
      title: 'Real-time Dashboard',
      content: 'Building a monitoring dashboard that uses signals for live data updates. Testing performance with 1000+ concurrent data points to validate the approach.',
      icon: '🚀'
    }
  ];

  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      now: 'Learning',
      why: 'Reason',
      building: 'Building'
    };
    return labels[status] || status;
  }
}
