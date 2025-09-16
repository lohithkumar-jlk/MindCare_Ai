export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  preferences: UserPreferences;
  stats: UserStats;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  language: string;
  notifications: boolean;
  chatStyle: 'formal' | 'casual';
  voiceEnabled: boolean;
}

export interface UserStats {
  sessionsCompleted: number;
  currentStreak: number;
  longestStreak: number;
  totalMinutes: number;
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: Date;
}

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  emotion?: string;
  sentiment?: number;
}

export interface ChatSession {
  id: string;
  userId: string;
  messages: ChatMessage[];
  startTime: Date;
  endTime?: Date;
  moodBefore?: number;
  moodAfter?: number;
  topics: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: Date;
  category: string;
  tags: string[];
  readTime: number;
  featured?: boolean;
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  author: string;
  anonymous: boolean;
  publishedAt: Date;
  replies: ForumReply[];
  category: string;
  upvotes: number;
}

export interface ForumReply {
  id: string;
  content: string;
  author: string;
  anonymous: boolean;
  publishedAt: Date;
  upvotes: number;
}