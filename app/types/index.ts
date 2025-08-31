export interface Note {
  id: string;
  content: string;
  type: 'text' | 'voice';
  audioUri?: string;
  tags: string[];
  createdAt: Date;
}

export type CreateNote = Omit<Note, 'id' | 'createdAt'>;