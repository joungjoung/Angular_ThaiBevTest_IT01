import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { App } from './app';
import { PersonformService } from './shared/services/personform-service';

describe('App', () => {
  const personServiceStub = {
    getPeople: () =>
      of([
        {
          id: 1,
          firstname: 'Suda',
          lastname: 'Jaidee',
          address: 'Bangkok',
          birthdate: '1990-01-01',
        },
      ]),
    getPersonById: () =>
      of({
        id: 1,
        firstname: 'Suda',
        lastname: 'Jaidee',
        address: 'Bangkok',
        birthdate: '1990-01-01',
      }),
    createPerson: () =>
      of({
        id: 2,
        firstname: 'Anan',
        lastname: 'Rakdee',
        address: 'Chonburi',
        birthdate: '1992-02-02',
      }),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: PersonformService, useValue: personServiceStub }],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render person table', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Person');
    expect(compiled.textContent).toContain('Suda Jaidee');
  });
});
