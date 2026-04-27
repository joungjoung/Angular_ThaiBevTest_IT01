import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PersonData, PersonPayload } from '../models/person-data';

@Injectable({
  providedIn: 'root',
})
export class PersonformService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://127.0.0.1:8080/api/v1/people';

  getPeople(): Observable<PersonData[]> {
    return this.http.get<PersonData[]>(this.apiUrl);
  }

  createPerson(person: PersonPayload): Observable<PersonData> {
    return this.http.post<PersonData>(this.apiUrl, person);
  }

  getPersonById(id: number): Observable<PersonData> {
    return this.http.get<PersonData>(`${this.apiUrl}/${id}`);
  }

  updatePersonById(id: number, person: PersonPayload): Observable<PersonData> {
    return this.http.put<PersonData>(`${this.apiUrl}/${id}`, person);
  }

  deletePersonById(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
