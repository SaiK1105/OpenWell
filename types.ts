export type Page = 'dashboard' | 'ai-chat' | 'resources' | 'booking' | 'forum' | 'profile' | 'assessments' | 'counselor-profile' | 'dass-21-assessment' | 'dass-21-result' | 'manage-counselors';

export type AuthFlowState = 'login' | 'create'| 'counselor-login'| 'student-login';

export type Theme = 'light' | 'dark';

export interface User {
  id: string;
  emailOrPhone: string;
  passwordHash: string;
}

export interface QuickAction {
  text: string;
  type: 'PROMPT' | 'NAVIGATE';
  value: string;
}

export interface ChatMessage {
  sender: 'user' | 'model';
  text: string;
  actions?: QuickAction[];
}

export type ResourceType = 'article' | 'video' | 'audio';

export interface Resource {
  id: number;
  type: ResourceType;
  title: string;
  description: string;
  link: string;
}

export interface Counselor {
  id: number;
  name: string;
  specialty: string;
  imageUrl: string;
  bio: string;
  qualifications: string[];
  languages: string[];
}

export interface ForumReply {
  id: number;
  author: string;
  content: string;
  timestamp: string;
}

export interface ForumPost {
  id: number;
  author: string;
  title: string;
  content: string;
  timestamp: string;
  replies: ForumReply[];
}

export type Dass21Severity = 'Normal' | 'Mild' | 'Moderate' | 'Severe' | 'Extremely Severe';

export interface Dass21CategoryScore {
    score: number;
    severity: Dass21Severity;
}

export interface Dass21Scores {
    depression: Dass21CategoryScore;
    anxiety: Dass21CategoryScore;
    stress: Dass21CategoryScore;
}