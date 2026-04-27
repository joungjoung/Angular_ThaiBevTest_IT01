export interface PersonData {
  id: number;
  firstname: string;
  lastname: string;
  address: string;
  birthdate: string;
}

export type PersonPayload = Omit<PersonData, 'id'>;
