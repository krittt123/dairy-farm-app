export interface Cow {
  number: string;
  name: string;
  dateOfBirth: Date;
  inseminationDate: Date | null;
  calvingDate: Date | null;
  status: CowStatus;
  assignedWorker: string;
}

export type CowStatus =
  | 'pre-calving'
  | 'post-calving'
  | 'colostrum-period'
  | 'normal-milk-production'
  | 'dry-period'
  | 'vacation';

export const COW_STATUS_LABELS: Record<CowStatus, string> = {
  'pre-calving': 'Pre-calving',
  'post-calving': 'Post-calving',
  'colostrum-period': 'Colostrum period',
  'normal-milk-production': 'Normal milk production',
  'dry-period': 'Dry period',
  'vacation': 'Vacation',
};