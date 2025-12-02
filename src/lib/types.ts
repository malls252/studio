export type User = {
  name: string;
  email: string;
  image: string;
};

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
}
