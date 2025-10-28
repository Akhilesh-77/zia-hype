export interface Bot {
  id: string;
  photo: string;
  gif?: string;
  chatBackground: string;
  name: string;
  storyIdea: string;
  description: string;
}

export type ActiveTab = 'home' | 'create';

export type Theme = 'light' | 'dark' | 'pink';
