export interface Story {
  id: string;
  username: string;
  imageUrl: string;
  timestamp: number;
  type: 'image' | 'video';
}

export interface Message {
  id: string;
  from: string;
  to: string;
  text: string;
  timestamp: number;
}

export interface Friend {
  username: string;
  name: string;
  avatar: string;
}

export type ViewType = 'map' | 'chat' | 'camera' | 'stories' | 'discover';
