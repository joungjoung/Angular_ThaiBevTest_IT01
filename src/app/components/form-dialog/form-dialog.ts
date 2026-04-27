import { ChangeDetectionStrategy, Component, computed, effect, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PersonData, PersonPayload } from '../../shared/models/person-data';

type DialogMode = 'add' | 'view';

interface PersonForm {
  firstname: FormControl<string>;
  lastname: FormControl<string>;
  address: FormControl<string>;
  birthdate: FormControl<string>;
}

@Component({
  selector: 'app-form-dialog',
  imports: [ReactiveFormsModule],
  templateUrl: './form-dialog.html',
  styleUrl: './form-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'presentation',
  },
})
export class FormDialog {
  readonly mode = input.required<DialogMode>();
  readonly person = input<PersonData | null>(null);
  readonly saving = input(false);
  readonly closeDialog = output<void>();
  readonly savePerson = output<PersonPayload>();

  protected readonly isViewMode = computed(() => this.mode() === 'view');

  protected readonly form = new FormGroup<PersonForm>({
    firstname: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(80)],
    }),
    lastname: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(80)],
    }),
    address: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(240)],
    }),
    birthdate: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  private readonly birthdateValue = toSignal(this.form.controls.birthdate.valueChanges, {
    initialValue: this.form.controls.birthdate.value,
  });

  protected readonly ageText = computed(() => {
    const birthdate = this.birthdateValue();

    if (!birthdate) {
      return '';
    }

    const date = new Date(`${birthdate}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
      return '';
    }

    const today = new Date();
    let age = today.getFullYear() - date.getFullYear();
    const hasBirthdayPassed =
      today.getMonth() > date.getMonth() ||
      (today.getMonth() === date.getMonth() && today.getDate() >= date.getDate());

    if (!hasBirthdayPassed) {
      age -= 1;
    }

    return age >= 0 ? `${age}` : '';
  });

  constructor() {
    effect(() => {
      const mode = this.mode();
      const person = this.person();

      this.form.reset(
        {
          firstname: person?.firstname ?? '',
          lastname: person?.lastname ?? '',
          address: person?.address ?? '',
          birthdate: person?.birthdate ?? '',
        },
        { emitEvent: true },
      );

      if (mode === 'add') {
        this.form.enable({ emitEvent: false });
        return;
      }

      this.form.disable({ emitEvent: false });
    });
  }

  protected submit(): void {
    this.form.markAllAsTouched();

    if (this.form.invalid || this.isViewMode()) {
      return;
    }

    this.savePerson.emit(this.form.getRawValue());
  }
}
