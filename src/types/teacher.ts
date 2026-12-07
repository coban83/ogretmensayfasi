export type TrackingStatus = 'regular' | 'attention' | 'absent';

export type HomeworkStatus = 'submitted' | 'pending' | 'missing';

export interface GradeEntry {
  id: string;
  title: string;
  score: number;
  date: string;
}

export interface Student {
  id: string;
  studentNumber: string;
  fullName: string;
  className: string;
  attendanceRate: number;
  averageScore: number;
  trackingStatus: TrackingStatus;
  homeworkStatus: HomeworkStatus;
  lastActivity: string;
  teacherNote: string;
  recentGrades: GradeEntry[];
}

export interface LessonSlot {
  id: string;
  timeRange: string;
  className: string;
  subject: string;
  room: string;
  topic: string;
}

export interface TeacherTask {
  id: string;
  title: string;
  dueLabel: string;
  completed: boolean;
}

export type WorkspaceTab = 'roster' | 'detail' | 'schedule';
