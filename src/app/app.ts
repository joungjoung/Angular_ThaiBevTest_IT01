import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { FormDialog } from './components/form-dialog/form-dialog';
import { PersonData, PersonPayload } from './shared/models/person-data';
import { PersonformService } from './shared/services/personform-service';

type DialogState =
  | {
      mode: 'add';
      person: null;
    }
  | {
      mode: 'view';
      person: PersonData | null;
    };

@Component({
  selector: 'app-root',
  imports: [FormDialog],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly personService = inject(PersonformService);

  protected readonly people = signal<PersonData[]>([]);
  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly dialog = signal<DialogState | null>(null);

  protected readonly hasPeople = computed(() => this.people().length > 0);

  constructor() {
    this.loadPeople();
  }

  protected openAddDialog(): void {
    this.dialog.set({ mode: 'add', person: null });
  }

  protected openViewDialog(id: number): void {
    this.errorMessage.set('');
    this.dialog.set({ mode: 'view', person: null });

    this.personService.getPersonById(id).subscribe({
      next: (person) => this.dialog.set({ mode: 'view', person }),
      error: () => {
        this.dialog.set(null);
        this.errorMessage.set('ไม่สามารถโหลดข้อมูล Person ได้');
      },
    });
  }

  protected closeDialog(): void {
    this.dialog.set(null);
  }

  protected addPerson(person: PersonPayload): void {
    this.saving.set(true);
    this.errorMessage.set('');

    this.personService
      .createPerson(person)
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: (createdPerson) => {
          this.people.update((people) => [createdPerson, ...people]);
          this.closeDialog();
        },
        error: () => this.errorMessage.set('ไม่สามารถบันทึกข้อมูล Person ได้'),
      });
  }

  private loadPeople(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.personService
      .getPeople()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (people) => this.people.set(people),
        error: () => this.errorMessage.set('ไม่สามารถโหลดรายการ Person ได้'),
      });
  }
}
