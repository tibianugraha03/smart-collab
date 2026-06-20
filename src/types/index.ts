export interface User {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
}

export interface Workspace {
  id: string;
  title: string;
  description?: string;
  deadline: string;
  invite_token?: string;
  created_by: string;
}

export interface Member {
  id: string;
  workspace_id: string;
  user_id: string;
  role: 'leader' | 'member';
  points: number;
  contribution_score: number;
}

export interface Task {
  id: string;
  workspace_id: string;
  title: string;
  description?: string;
  assigned_to?: string;
  deadline: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  progress: number;
  skill_required?: string;
}

export interface Skill {
  id: string;
  user_id: string;
  skill_name: string;
  level: number;
}