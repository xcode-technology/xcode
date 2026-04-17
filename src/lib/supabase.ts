import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export type UserType = 'client' | 'developer';

export interface Profile {
  id: string;
  user_id: string;
  user_type: UserType;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface ClientProfile extends Profile {
  company_name: string;
  contact_person: string;
  industry?: string;
  company_size?: string;
  phone?: string;
  website?: string;
}

export interface DeveloperProfile extends Profile {
  full_name: string;
  title: string;
  bio?: string;
  hourly_rate?: number;
  experience_level: 'junior' | 'mid' | 'senior' | 'expert';
  skills: string[];
  years_of_experience?: number;
  availability: 'available' | 'limited' | 'not_available';
  location?: string;
  timezone?: string;
  languages?: string[];
  portfolio_url?: string;
  github_url?: string;
  linkedin_url?: string;
  profile_photo_url?: string;
  resume_url?: string;
  verified: boolean;
}

export interface Contract {
  id: string;
  client_id: string;
  project_name: string;
  project_description: string;
  budget_range: string;
  timeline: string;
  tech_stack: string[];
  experience_level: string;
  team_size: string;
  status: 'pending' | 'active' | 'completed' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  from_user_id: string;
  to_user_id: string;
  subject: string;
  message: string;
  project_budget?: string;
  read: boolean;
  created_at: string;
}
