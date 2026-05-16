export type UserRole = 'user' | 'admin';

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: UserRole;
  isOnboarded: boolean;
  businessType?: string;
  projectType?: string;
  budget?: string;
  features?: string[];
  designStyle?: string;
  createdAt: number;
}

export interface Template {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  previewUrl: string;
  thumbnailUrl: string;
  features: string[];
  screenshots: string[];
  demoUrl?: string;
  isPremium: boolean;
  businessTypes: string[];
}

export interface Order {
  id: string;
  userId: string;
  templateId?: string;
  status: 'pending' | 'active' | 'in-review' | 'completed' | 'rejected';
  customRequirements?: string;
  budget: string;
  businessType: string;
  createdAt: number;
  updatedAt: number;
  attachments?: string[];
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: number;
  attachmentUrl?: string;
}
