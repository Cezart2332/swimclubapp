import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole, AuthState, Group, Competition, Training, Announcement } from '../types';
import { mockUsers, mockGroups, mockCompetitions, mockTrainings, mockAnnouncements } from '../data/mockData';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  joinCompetition: (competitionId: string) => void;
  leaveCompetition: (competitionId: string) => void;
  isJoinedCompetition: (competitionId: string) => boolean;
  createGroup: (name: string, description: string, memberIds: string[]) => void;
  updateGroup: (groupId: string, updates: Partial<Group>) => void;
  deleteGroup: (groupId: string) => void;
  createTraining: (training: Omit<Training, 'id'>) => void;
  createCompetition: (competition: Omit<Competition, 'id'>) => void;
  updateCompetition: (competitionId: string, updates: Partial<Competition>) => void;
  deleteCompetition: (competitionId: string) => void;
  createAnnouncement: (announcement: Omit<Announcement, 'id' | 'authorId' | 'authorName' | 'createdAt'>) => void;
  updateAnnouncement: (announcementId: string, updates: Partial<Announcement>) => void;
  deleteAnnouncement: (announcementId: string) => void;
  addCoach: (name: string, email: string) => void;
  removeCoach: (coachId: string) => void;
  updateUserRole: (userId: string, role: UserRole) => void;
  groups: Group[];
  competitions: Competition[];
  trainings: Training[];
  users: User[];
  announcements: Announcement[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [groups, setGroups] = useState<Group[]>(mockGroups);
  const [competitions, setCompetitions] = useState<Competition[]>(mockCompetitions);
  const [trainings, setTrainings] = useState<Training[]>(mockTrainings);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [announcements, setAnnouncements] = useState<Announcement[]>(mockAnnouncements);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // For frontend demo, always log in as the first user (swimmer) or find by email
    let foundUser = users.find(u => u.email === email);
    if (!foundUser) {
      foundUser = users[0]; // Default to first user for demo
    }
    setUser(foundUser);
    setIsLoading(false);
    return true;
  };

  const register = async (email: string, password: string, name: string, role: UserRole): Promise<boolean> => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // For frontend demo, always succeed with registration
    const newUser: User = {
      id: `user_${Date.now()}`,
      email: email || 'demo@swim.com',
      password: password || 'password',
      name: name || 'Demo Swimmer',
      role,
      profilePhoto: null,
      description: '',
      groupIds: [],
      joinedCompetitionIds: [],
      createdAt: new Date(),
    };

    setUsers(prev => [...prev, newUser]);
    setUser(newUser);
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      setUsers(prev => prev.map(u => u.id === user.id ? updatedUser : u));
    }
  };

  const joinCompetition = (competitionId: string) => {
    if (user) {
      const updatedUser = {
        ...user,
        joinedCompetitionIds: [...user.joinedCompetitionIds, competitionId],
      };
      setUser(updatedUser);
      setUsers(prev => prev.map(u => u.id === user.id ? updatedUser : u));
      setCompetitions(prev =>
        prev.map(c =>
          c.id === competitionId
            ? { ...c, participantIds: [...c.participantIds, user.id] }
            : c
        )
      );
    }
  };

  const leaveCompetition = (competitionId: string) => {
    if (user) {
      const updatedUser = {
        ...user,
        joinedCompetitionIds: user.joinedCompetitionIds.filter(id => id !== competitionId),
      };
      setUser(updatedUser);
      setUsers(prev => prev.map(u => u.id === user.id ? updatedUser : u));
      setCompetitions(prev =>
        prev.map(c =>
          c.id === competitionId
            ? { ...c, participantIds: c.participantIds.filter(id => id !== user.id) }
            : c
        )
      );
    }
  };

  const isJoinedCompetition = (competitionId: string): boolean => {
    return user?.joinedCompetitionIds.includes(competitionId) ?? false;
  };

  const createGroup = (name: string, description: string, memberIds: string[]) => {
    if (user && (user.role === 'coach' || user.role === 'admin')) {
      const newGroup: Group = {
        id: `g_${Date.now()}`,
        name,
        description,
        coachId: user.id,
        coachName: user.name,
        memberIds,
        createdAt: new Date(),
      };
      setGroups(prev => [...prev, newGroup]);
    }
  };

  const updateGroup = (groupId: string, updates: Partial<Group>) => {
    setGroups(prev => prev.map(g => g.id === groupId ? { ...g, ...updates } : g));
  };

  const deleteGroup = (groupId: string) => {
    setGroups(prev => prev.filter(g => g.id !== groupId));
  };

  const createTraining = (training: Omit<Training, 'id'>) => {
    if (user && (user.role === 'coach' || user.role === 'admin')) {
      const newTraining: Training = {
        ...training,
        id: `t_${Date.now()}`,
      };
      setTrainings(prev => [...prev, newTraining]);
    }
  };

  const createCompetition = (competition: Omit<Competition, 'id'>) => {
    if (user && (user.role === 'coach' || user.role === 'admin')) {
      const newCompetition: Competition = {
        ...competition,
        id: `c_${Date.now()}`,
        createdBy: user.id,
      };
      setCompetitions(prev => [...prev, newCompetition]);
    }
  };

  const updateCompetition = (competitionId: string, updates: Partial<Competition>) => {
    setCompetitions(prev => prev.map(c => c.id === competitionId ? { ...c, ...updates } : c));
  };

  const deleteCompetition = (competitionId: string) => {
    setCompetitions(prev => prev.filter(c => c.id !== competitionId));
  };

  const createAnnouncement = (announcement: Omit<Announcement, 'id' | 'authorId' | 'authorName' | 'createdAt'>) => {
    if (user && (user.role === 'coach' || user.role === 'admin')) {
      const newAnnouncement: Announcement = {
        ...announcement,
        id: `a_${Date.now()}`,
        authorId: user.id,
        authorName: user.name,
        createdAt: new Date(),
      };
      setAnnouncements(prev => [newAnnouncement, ...prev]);
    }
  };

  const updateAnnouncement = (announcementId: string, updates: Partial<Announcement>) => {
    setAnnouncements(prev => prev.map(a => a.id === announcementId ? { ...a, ...updates } : a));
  };

  const deleteAnnouncement = (announcementId: string) => {
    setAnnouncements(prev => prev.filter(a => a.id !== announcementId));
  };

  const addCoach = (name: string, email: string) => {
    if (user && user.role === 'admin') {
      const newCoach: User = {
        id: `coach_${Date.now()}`,
        email,
        password: 'password123',
        name,
        role: 'coach',
        profilePhoto: null,
        description: '',
        groupIds: [],
        joinedCompetitionIds: [],
        createdAt: new Date(),
      };
      setUsers(prev => [...prev, newCoach]);
    }
  };

  const removeCoach = (coachId: string) => {
    if (user && user.role === 'admin') {
      setUsers(prev => prev.filter(u => u.id !== coachId || u.role !== 'coach'));
    }
  };

  const updateUserRole = (userId: string, role: UserRole) => {
    if (user && user.role === 'admin') {
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, role } : u));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        updateProfile,
        joinCompetition,
        leaveCompetition,
        isJoinedCompetition,
        createGroup,
        updateGroup,
        deleteGroup,
        createTraining,
        createCompetition,
        updateCompetition,
        deleteCompetition,
        createAnnouncement,
        updateAnnouncement,
        deleteAnnouncement,
        addCoach,
        removeCoach,
        updateUserRole,
        groups,
        competitions,
        trainings,
        users,
        announcements,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
