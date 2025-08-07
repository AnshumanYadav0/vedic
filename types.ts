export enum MessageAuthor {
  USER = 'user',
  AI = 'ai',
}

export interface GroundingChunk {
  web?: {
    uri?: string;
    title?: string;
  };
}

export interface Message {
  id: string;
  author: MessageAuthor;
  text: string;
  sources?: GroundingChunk[];
}