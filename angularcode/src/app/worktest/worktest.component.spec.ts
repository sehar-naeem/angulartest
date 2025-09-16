import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorktestComponent } from './worktest.component';

describe('WorktestComponent', () => {
  let component: WorktestComponent;
  let fixture: ComponentFixture<WorktestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorktestComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WorktestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
