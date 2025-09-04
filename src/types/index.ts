export interface Project {
  id: string;
  created_at: string;
  name: string;
  total_images: number;
  processed: number;
  loved: number;
  kept: number;
  rejected: number;
  thumbnail: string;
  status: 'draft' | 'processing' | 'completed';
  user_id: string;
}
