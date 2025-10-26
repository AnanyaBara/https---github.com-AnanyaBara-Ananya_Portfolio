import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowIThinkComponent } from './how-i-think.component';

describe('HowIThinkComponent', () => {
  let component: HowIThinkComponent;
  let fixture: ComponentFixture<HowIThinkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowIThinkComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HowIThinkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
