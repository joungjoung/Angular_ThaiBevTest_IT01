import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { PersonformService } from './personform-service';

describe('PersonformService', () => {
  let service: PersonformService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(PersonformService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
