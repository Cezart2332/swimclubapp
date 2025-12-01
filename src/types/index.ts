export type UserRole = 'user' | 'coach' | 'admin';

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  profilePhoto: string | null;
  description: string;
  groupIds: string[];
  joinedCompetitionIds: string[];
  createdAt: Date;
}

export interface Training {
  id: string;
  title: string;
  location: string;
  startDate: Date;
  endDate: Date;
  groupId: string;
  groupName: string;
  coachId: string;
  coachName: string;
  description?: string;
}

export interface Competition {
  id: string;
  title: string;
  location: string;
  startDate: Date;
  endDate: Date;
  registrationDeadline: Date;
  description?: string;
  participantIds: string[];
  maxParticipants?: number;
  createdBy?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: Date;
  priority: 'low' | 'medium' | 'high';
}

export interface Group {
  id: string;
  name: string;
  description?: string;
  coachId: string;
  coachName: string;
  memberIds: string[];
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export type HomeTab = 'competitions' | 'announcements' | 'trainings';

export type ProfileHistoryTab = 'trainings' | 'competitions';
