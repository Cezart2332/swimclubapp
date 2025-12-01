import { User, Training, Competition, Announcement, Group } from '../types';

// Helper to create dates relative to now
const now = new Date();
const addDays = (days: number) => {
  const date = new Date(now);
  date.setDate(date.getDate() + days);
  return date;
};
const subtractDays = (days: number) => {
  const date = new Date(now);
  date.setDate(date.getDate() - days);
  return date;
};
const setTime = (date: Date, hours: number, minutes: number = 0) => {
  const newDate = new Date(date);
  newDate.setHours(hours, minutes, 0, 0);
  return newDate;
};

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'user@swim.com',
    password: 'password123',
    name: 'Alex Johnson',
    role: 'user',
    profilePhoto: null,
    description: 'Passionate swimmer since 2015. Freestyle specialist. 🏊‍♂️',
    groupIds: ['g1', 'g2'],
    joinedCompetitionIds: ['c1', 'c3'],
    createdAt: subtractDays(365),
  },
  {
    id: '2',
    email: 'coach@swim.com',
    password: 'password123',
    name: 'Coach Maria Smith',
    role: 'coach',
    profilePhoto: null,
    description: 'Head coach with 15 years of experience. Olympic level training.',
    groupIds: ['g1', 'g2', 'g3'],
    joinedCompetitionIds: ['c1', 'c2'],
    createdAt: subtractDays(730),
  },
  {
    id: '3',
    email: 'admin@swim.com',
    password: 'password123',
    name: 'Admin David Brown',
    role: 'admin',
    profilePhoto: null,
    description: 'Club administrator. Managing operations since 2018.',
    groupIds: [],
    joinedCompetitionIds: [],
    createdAt: subtractDays(1000),
  },
  {
    id: '4',
    email: 'swimmer1@swim.com',
    password: 'password123',
    name: 'Emma Wilson',
    role: 'user',
    profilePhoto: null,
    description: 'Backstroke champion 2023',
    groupIds: ['g1'],
    joinedCompetitionIds: ['c1'],
    createdAt: subtractDays(200),
  },
  {
    id: '5',
    email: 'swimmer2@swim.com',
    password: 'password123',
    name: 'James Taylor',
    role: 'user',
    profilePhoto: null,
    description: 'Butterfly enthusiast',
    groupIds: ['g2'],
    joinedCompetitionIds: ['c2', 'c3'],
    createdAt: subtractDays(150),
  },
];

// Mock Groups
export const mockGroups: Group[] = [
  {
    id: 'g1',
    name: 'Elite Swimmers',
    description: 'Advanced competitive training group',
    coachId: '2',
    coachName: 'Coach Maria Smith',
    memberIds: ['1', '4'],
    createdAt: subtractDays(300),
  },
  {
    id: 'g2',
    name: 'Junior Squad',
    description: 'Youth development program',
    coachId: '2',
    coachName: 'Coach Maria Smith',
    memberIds: ['1', '5'],
    createdAt: subtractDays(250),
  },
  {
    id: 'g3',
    name: 'Beginners',
    description: 'Introduction to competitive swimming',
    coachId: '2',
    coachName: 'Coach Maria Smith',
    memberIds: [],
    createdAt: subtractDays(100),
  },
];

// Mock Trainings
export const mockTrainings: Training[] = [
  // Future trainings
  {
    id: 't1',
    title: 'Morning Sprint Training',
    location: 'Olympic Pool - Lane 1-3',
    startDate: setTime(addDays(1), 6, 0),
    endDate: setTime(addDays(1), 8, 0),
    groupId: 'g1',
    groupName: 'Elite Swimmers',
    coachId: '2',
    coachName: 'Coach Maria Smith',
    description: 'Focus on 50m and 100m freestyle sprints',
  },
  {
    id: 't2',
    title: 'Technique Workshop',
    location: 'Training Center - Pool B',
    startDate: setTime(addDays(2), 15, 0),
    endDate: setTime(addDays(2), 17, 30),
    groupId: 'g2',
    groupName: 'Junior Squad',
    coachId: '2',
    coachName: 'Coach Maria Smith',
    description: 'Stroke technique improvement session',
  },
  {
    id: 't3',
    title: 'Endurance Training',
    location: 'Olympic Pool - Lane 4-6',
    startDate: setTime(addDays(3), 7, 0),
    endDate: setTime(addDays(3), 9, 30),
    groupId: 'g1',
    groupName: 'Elite Swimmers',
    coachId: '2',
    coachName: 'Coach Maria Smith',
    description: 'Long distance endurance building',
  },
  {
    id: 't4',
    title: 'Freestyle Basics',
    location: 'Community Pool',
    startDate: setTime(addDays(4), 10, 0),
    endDate: setTime(addDays(4), 11, 30),
    groupId: 'g3',
    groupName: 'Beginners',
    coachId: '2',
    coachName: 'Coach Maria Smith',
    description: 'Basic freestyle technique for beginners',
  },
  {
    id: 't5',
    title: 'Competition Prep',
    location: 'Olympic Pool - All Lanes',
    startDate: setTime(addDays(5), 16, 0),
    endDate: setTime(addDays(5), 18, 30),
    groupId: 'g1',
    groupName: 'Elite Swimmers',
    coachId: '2',
    coachName: 'Coach Maria Smith',
    description: 'Final preparation before regional competition',
  },
  // Past trainings (for history)
  {
    id: 't6',
    title: 'Recovery Session',
    location: 'Training Center - Pool A',
    startDate: setTime(subtractDays(2), 8, 0),
    endDate: setTime(subtractDays(2), 9, 30),
    groupId: 'g1',
    groupName: 'Elite Swimmers',
    coachId: '2',
    coachName: 'Coach Maria Smith',
    description: 'Light recovery training',
  },
  {
    id: 't7',
    title: 'Backstroke Drills',
    location: 'Olympic Pool',
    startDate: setTime(subtractDays(5), 14, 0),
    endDate: setTime(subtractDays(5), 16, 0),
    groupId: 'g2',
    groupName: 'Junior Squad',
    coachId: '2',
    coachName: 'Coach Maria Smith',
    description: 'Backstroke technique drills',
  },
  {
    id: 't8',
    title: 'Strength & Conditioning',
    location: 'Gym & Pool Complex',
    startDate: setTime(subtractDays(7), 9, 0),
    endDate: setTime(subtractDays(7), 11, 30),
    groupId: 'g1',
    groupName: 'Elite Swimmers',
    coachId: '2',
    coachName: 'Coach Maria Smith',
    description: 'Combined gym and pool session',
  },
];

// Mock Competitions
export const mockCompetitions: Competition[] = [
  // Future competitions
  {
    id: 'c1',
    title: 'Regional Swimming Championship',
    location: 'City Aquatic Center',
    startDate: setTime(addDays(14), 8, 0),
    endDate: setTime(addDays(14), 18, 0),
    registrationDeadline: addDays(10),
    description: 'Annual regional championship - all categories',
    participantIds: ['1', '4'],
    maxParticipants: 100,
  },
  {
    id: 'c2',
    title: 'Junior Sprint Cup',
    location: 'University Pool Complex',
    startDate: setTime(addDays(21), 9, 0),
    endDate: setTime(addDays(21), 17, 0),
    registrationDeadline: addDays(17),
    description: 'Sprint competition for junior swimmers',
    participantIds: ['5'],
    maxParticipants: 50,
  },
  {
    id: 'c3',
    title: 'Club Internal Meet',
    location: 'Olympic Pool',
    startDate: setTime(addDays(7), 10, 0),
    endDate: setTime(addDays(7), 15, 0),
    registrationDeadline: addDays(5),
    description: 'Friendly competition among club members',
    participantIds: ['1', '5'],
    maxParticipants: 30,
  },
  {
    id: 'c4',
    title: 'Open Water Challenge',
    location: 'Lake Marina - Beach Area',
    startDate: setTime(addDays(30), 7, 0),
    endDate: setTime(addDays(30), 14, 0),
    registrationDeadline: addDays(25),
    description: 'Open water swimming competition - 1km, 3km, 5km distances',
    participantIds: [],
    maxParticipants: 80,
  },
  // Past competitions (for history)
  {
    id: 'c5',
    title: 'Winter Championship 2024',
    location: 'National Sports Center',
    startDate: setTime(subtractDays(30), 8, 0),
    endDate: setTime(subtractDays(30), 18, 0),
    registrationDeadline: subtractDays(35),
    description: 'Winter season championship',
    participantIds: ['1', '4', '5'],
    maxParticipants: 150,
  },
  {
    id: 'c6',
    title: 'Autumn Relays',
    location: 'City Aquatic Center',
    startDate: setTime(subtractDays(60), 10, 0),
    endDate: setTime(subtractDays(60), 16, 0),
    registrationDeadline: subtractDays(65),
    description: 'Team relay competition',
    participantIds: ['1', '4'],
    maxParticipants: 40,
  },
];

// Mock Announcements
export const mockAnnouncements: Announcement[] = [
  {
    id: 'a1',
    title: 'Pool Maintenance Schedule',
    content: 'The Olympic Pool will be closed for maintenance on December 1st from 8 AM to 12 PM. Please plan your training accordingly. The Training Center Pool B will remain open during this time.',
    authorId: '3',
    authorName: 'Admin David Brown',
    createdAt: subtractDays(1),
    priority: 'high',
  },
  {
    id: 'a2',
    title: 'New Training Equipment Arrived',
    content: 'We have received new training equipment including pull buoys, kickboards, and resistance bands. All members are welcome to use them during training sessions. Please return equipment to the storage area after use.',
    authorId: '2',
    authorName: 'Coach Maria Smith',
    createdAt: subtractDays(3),
    priority: 'medium',
  },
  {
    id: 'a3',
    title: 'Regional Championship Registration Open',
    content: 'Registration for the Regional Swimming Championship is now open! Early bird deadline is in 5 days. Please register through the app or contact your coach for assistance.',
    authorId: '3',
    authorName: 'Admin David Brown',
    createdAt: subtractDays(5),
    priority: 'high',
  },
  {
    id: 'a4',
    title: 'Welcome New Members',
    content: 'Please join us in welcoming our new members who joined this month! We encourage everyone to introduce themselves and help make our new swimmers feel at home.',
    authorId: '2',
    authorName: 'Coach Maria Smith',
    createdAt: subtractDays(7),
    priority: 'low',
  },
  {
    id: 'a5',
    title: 'Holiday Schedule Update',
    content: 'Please note the updated training schedule for the upcoming holidays. Check the Training tab for specific times and locations. Some sessions may be combined or moved to different time slots.',
    authorId: '3',
    authorName: 'Admin David Brown',
    createdAt: subtractDays(10),
    priority: 'medium',
  },
];

// Helper functions
export const getFutureTrainings = () => {
  return mockTrainings.filter(t => new Date(t.startDate) > now);
};

export const getPastTrainings = () => {
  return mockTrainings.filter(t => new Date(t.endDate) <= now);
};

export const getFutureCompetitions = () => {
  return mockCompetitions.filter(c => new Date(c.startDate) > now);
};

export const getPastCompetitions = () => {
  return mockCompetitions.filter(c => new Date(c.endDate) <= now);
};

export const getUserTrainingHistory = (userId: string) => {
  const user = mockUsers.find(u => u.id === userId);
  if (!user) return [];
  return getPastTrainings().filter(t => {
    const group = mockGroups.find(g => g.id === t.groupId);
    return group?.memberIds.includes(userId);
  });
};

export const getUserCompetitionHistory = (userId: string) => {
  const user = mockUsers.find(u => u.id === userId);
  if (!user) return [];
  return getPastCompetitions().filter(c => user.joinedCompetitionIds.includes(c.id));
};

export const getGroupById = (groupId: string) => {
  return mockGroups.find(g => g.id === groupId);
};

export const getTrainingById = (trainingId: string) => {
  return mockTrainings.find(t => t.id === trainingId);
};

export const getCompetitionById = (competitionId: string) => {
  return mockCompetitions.find(c => c.id === competitionId);
};
