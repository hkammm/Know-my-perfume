
export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
  UNISEX = 'Unisex'
}

export enum TimeOfDay {
  DAY = 'Day',
  NIGHT = 'Night',
  BOTH = 'Both'
}

export enum Occasion {
  DAILY = 'Daily',
  WORK = 'Work',
  DATE = 'Date',
  PARTY = 'Party',
  FORMAL = 'Formal'
}

export enum Intensity {
  LIGHT = 'Light',
  MODERATE = 'Moderate',
  STRONG = 'Strong'
}

export enum Season {
  SUMMER = 'Summer',
  WINTER = 'Winter',
  ALL_SEASONS = 'All Seasons'
}

export type ScentNote = 'Woody' | 'Citrus' | 'Floral' | 'Spicy' | 'Oriental' | 'Fresh' | 'Vanilla' | 'Musk' | 'Amber';

export interface UserPreferences {
  gender: Gender | '';
  timeOfDay: TimeOfDay | '';
  occasion: Occasion | '';
  scentNotes: ScentNote[];
  intensity: Intensity | '';
  season: Season | '';
}

export interface PerfumeRecommendation {
  name: string;
  brand: string;
  notes: string[];
  description: string;
  whyMatches: string;
  imageSearchTerm: string;
  imageUrl?: string;
  url?: string;
}
