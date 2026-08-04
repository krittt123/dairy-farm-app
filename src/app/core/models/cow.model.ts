export interface Cow {
  id?: number;
  invNumber: string;
  name: string | null;
  dob: Date;
  breed: string | null;
  currentGroupId: number | null;
  isActive: boolean;
  cullDate: Date | null;
  cullReason: string | null;
  createdAt?: Date;
}
