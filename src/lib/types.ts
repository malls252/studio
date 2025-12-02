import { type User as FirebaseUser } from 'firebase/auth';

export type User = Pick<FirebaseUser, 'displayName' | 'email' | 'photoURL' | 'uid'>;

export const DaysOfWeek = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export type DayOfWeek = (typeof DaysOfWeek)[number];

export const Subjects = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'History',
  'Literature',
  'Computer Science',
  'Art',
] as const;

export type Subject = (typeof Subjects)[number];

export interface ScheduleItem {
  id: string;
  day: DayOfWeek;
  subject: Subject | string;
  time: string;
  userId?: string;
}
