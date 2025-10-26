import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="contact" class="section contact">
      <div class="contact-card">
        <h2 class="contact-title">Let's Talk</h2>
        <p class="contact-message">
          If my work sparked a question or you're hiring for someone who builds fast and learns in public,
          I'd love to talk.
        </p>

        <div class="contact-grid">
          <a href="mailto:your.email&#64;example.com" class="contact-link">
            <div class="link-icon">📧</div>
            <div class="link-content">
              <div class="link-label">Email</div>
              <div class="link-value">your.email&#64;example.com</div>
            </div>
          </a>

          <a href="https://linkedin.com/in/yourprofile" target="_blank" class="contact-link">
            <div class="link-icon">💼</div>
            <div class="link-content">
              <div class="link-label">LinkedIn</div>
              <div class="link-value">linkedin.com/in/yourprofile</div>
            </div>
          </a>

          <a href="https://github.com/yourusername" target="_blank" class="contact-link">
            <div class="link-icon">💻</div>
            <div class="link-content">
              <div class="link-label">GitHub</div>
              <div class="link-value">github.com/yourusername</div>
            </div>
          </a>

          <a href="https://calendly.com/yourprofile" target="_blank" class="contact-link">
            <div class="link-icon">📅</div>
            <div class="link-content">
              <div class="link-label">Schedule a Call</div>
              <div class="link-value">calendly.com/yourprofile</div>
            </div>
          </a>
        </div>

        <div class="cta-section">
          <p class="cta-text">Available for freelance projects and full-time opportunities</p>
          <button class="cta-button">Download Resume</button>
        </div>
      </div>
    </section>

    <footer class="footer">
      <div class="footer-content">
        <p>Built with Angular v19 • Designed with care</p>
        <p class="footer-year">© {{ currentYear }} All rights reserved</p>
      </div>
    </footer>
  `,
  styles: [`
    .section {
      padding: 4rem 0;
    }

    .contact {
      padding-bottom: 2rem;
    }

    .contact-card {
      background: white;
      border-radius: 1rem;
      padding: 3rem;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
      text-align: center;
    }

    .contact-title {
      font-size: 2.5rem;
      font-weight: 700;
      color: #2d3748;
      margin-bottom: 1rem;
    }

    .contact-message {
      color: #4a5568;
      font-size: 1.25rem;
      line-height: 1.8;
      max-width: 700px;
      margin: 0 auto 3rem;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    .contact-link {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.5rem;
      background: #f7fafc;
      border-radius: 0.75rem;
      text-decoration: none;
      transition: all 0.3s ease;
      border: 2px solid transparent;
    }

    .contact-link:hover {
      background: white;
      border-color: #667eea;
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(102, 126, 234, 0.15);
    }

    .link-icon {
      font-size: 2rem;
      flex-shrink: 0;
    }

    .link-content {
      text-align: left;
      flex: 1;
    }

    .link-label {
      font-size: 0.875rem;
      color: #718096;
      font-weight: 500;
      margin-bottom: 0.25rem;
    }

    .link-value {
      color: #2d3748;
      font-weight: 600;
      font-size: 0.9375rem;
    }

    .cta-section {
      padding-top: 2rem;
      border-top: 1px solid #e2e8f0;
    }

    .cta-text {
      color: #4a5568;
      font-size: 1rem;
      margin-bottom: 1.5rem;
    }

    .cta-button {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 1rem 2.5rem;
      border-radius: 0.5rem;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }

    .cta-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
    }

    .cta-button:active {
      transform: translateY(0);
    }

    .footer {
      background: #2d3748;
      color: white;
      padding: 2rem 0;
      margin-top: 2rem;
    }

    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
      padding: 0 1.5rem;
    }

    .footer-content p {
      margin: 0.5rem 0;
      color: #a0aec0;
    }

    .footer-year {
      font-size: 0.875rem;
    }

    @media (max-width: 768px) {
      .contact-card {
        padding: 2rem 1.5rem;
      }

      .contact-title {
        font-size: 2rem;
      }

      .contact-message {
        font-size: 1.125rem;
      }

      .contact-grid {
        grid-template-columns: 1fr;
      }

      .link-content {
        text-align: center;
      }

      .contact-link {
        flex-direction: column;
        text-align: center;
      }
    }
  `]
})
export class ContactComponent {
  currentYear = new Date().getFullYear();
}
