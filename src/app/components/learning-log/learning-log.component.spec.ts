import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearningLogComponent } from './learning-log.component';

describe('LearningLogComponent', () => {
  let component: LearningLogComponent;
  let fixture: ComponentFixture<LearningLogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearningLogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearningLogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
