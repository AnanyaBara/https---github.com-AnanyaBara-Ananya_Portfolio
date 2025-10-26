import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { SnapshotComponent } from './components/snapshot/snapshot.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { HowIThinkComponent } from './components/how-i-think/how-i-think.component';
import { LearningLogComponent } from './components/learning-log/learning-log.component';
import { ContactComponent } from './components/contact/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    SnapshotComponent,
    ProjectsComponent,
    HowIThinkComponent,
    LearningLogComponent,
    ContactComponent
  ],
  template: `
    <div class="portfolio">
      <app-header />
      <main class="main-content">
        <app-snapshot />
        <app-projects />
        <app-how-i-think />
        <app-learning-log />
        <app-contact />
      </main>
    </div>
  `,
  styles: [`
    .portfolio {
      min-height: 100vh;
      background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
    }

    .main-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    @media (max-width: 768px) {
      .main-content {
        padding: 0 1rem;
      }
    }
  `]
})
export class AppComponent {
  public title = 'PorfolioApp';
}
