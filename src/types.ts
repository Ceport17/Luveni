export type CatStatus = 'Frei' | 'Reserviert' | 'Vermittelt';

export interface Cat {
  id: string;
  name: string;
  age: string;
  gender: 'männlich' | 'weiblich';
  status: CatStatus;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  additionalImages?: string[];
  location: string;
  tags: string[];
  health: string;
  story: string;
}

export interface HeroSlide {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  motiveTag: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  mediaUrl?: string; // Fallback / backward compatibility
  mediaType: 'IMAGE' | 'CAROUSEL_ALBUM' | 'VIDEO';
  caption: string;
  likeCount?: number;
  commentsCount?: number;
  likes?: number; // Legacy compatibility
  comments?: number; // Legacy compatibility
  permalink: string;
  timestamp: string;
  isMock?: boolean;
}

export interface AdoptionInfoItem {
  id: string;
  iconName: string;
  title: string;
  description: string;
}
