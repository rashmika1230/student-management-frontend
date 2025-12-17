export interface Student {
  id?: number; // Optional because new students don't have an ID yet
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  major: string;
  enrollmentDate: string; // Dates usually come as strings from JSON
}