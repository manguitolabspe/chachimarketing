export type SlideType = 'title' | 'vision' | 'pillars' | 'calendar' | 'reels' | 'flyers' | 'contact';

export interface SlideContent {
  id: string;
  type: SlideType;
  title: string;
  data: any; // We'll type this specifically in components or use a union type if needed
}
