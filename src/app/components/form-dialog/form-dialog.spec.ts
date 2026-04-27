import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDialog } from './form-dialog';

describe('FormDialog', () => {
  let component: FormDialog;
  let fixture: ComponentFixture<FormDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormDialog);
    fixture.componentRef.setInput('mode', 'add');
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
