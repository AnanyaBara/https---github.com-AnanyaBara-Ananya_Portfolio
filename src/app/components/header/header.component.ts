import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header">
      <div class="header-content">
        <div class="logo">
          <span class="logo-text">Ananya's Portfolio</span>
        </div>
        <nav class="nav">
          <a href="#snapshot" class="nav-link">About</a>
          <a href="#projects" class="nav-link">Projects</a>
          <a href="#thinking" class="nav-link">Approach</a>
          <a href="#learning" class="nav-link">Learning</a>
          <a href="#contact" class="nav-link">Contact</a>
        </nav>
      </div>
      <!-- <div class="hero-tip">
        This portfolio is built for fast skimming. Explore anything that sparks your interest.
      </div> -->
    </header>
  `,
  styles: [`
    .header {
      background: white;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .header-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo-text {
      font-size: 1.5rem;
      font-weight: 700;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .nav {
      display: flex;
      gap: 2rem;
    }

    .nav-link {
      color: #4a5568;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;
      position: relative;
    }

    .nav-link:hover {
      color: #667eea;
    }

    .nav-link::after {
      content: '';
      position: absolute;
      width: 0;
      height: 2px;
      bottom: -4px;
      left: 0;
      background: #667eea;
      transition: width 0.3s ease;
    }

    .nav-link:hover::after {
      width: 100%;
    }

    .hero-tip {
      background: #f7fafc;
      border-top: 1px solid #e2e8f0;
      padding: 0.75rem 1.5rem;
      text-align: center;
      color: #718096;
      font-size: 0.875rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    @media (max-width: 768px) {
      .header-content {
        flex-direction: column;
        gap: 1rem;
      }

      .nav {
        gap: 1rem;
        flex-wrap: wrap;
        justify-content: center;
      }

      .nav-link {
        font-size: 0.875rem;
      }
    }
  `]
})
export class HeaderComponent {}
