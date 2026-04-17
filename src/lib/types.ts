export interface Experience {
  slug: string;
  type: "work-experience" | "education";
  company?: string;
  institution?: string;
  role?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  techStack?: string[];
  accomplishments?: string[];
  degrees?: Degree[];
  awards?: string[];
  activities?: string[];
  content: string;
}

export interface Degree {
  name: string;
  gpa?: string;
  date?: string;
  startDate?: string;
  major?: string;
  minor?: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  date: string;
  image: string;
  tags: string[];
  order?: number;
  content: string;
}

export interface TravelDestination {
  slug: string;
  title: string;
  date: string;
  visitLabel?: string;
  hideFromGrid?: boolean;
  summaryNotes?: string[];
  flag: string;
  tags: string[];
  draft: boolean;
  countryCode?: string;
  image?: string;
  content: string;
}

export interface TravelPin {
  city: string;
  country: string;
  lat: number;
  lng: number;
  tripSlug: string;
  date: string;
}

export interface TravelArc {
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
}

export interface TravelData {
  visitedCountries: string[];
  arcs: TravelArc[];
}

export interface TravelSummary {
  countryCode: string;
  countryName: string;
  flag: string;
  summaryNotes?: string[];
  trips: TravelSummaryTrip[];
}

export interface TravelSummaryTrip {
  slug: string;
  title: string;
  visitLabel: string;
  cities: string[];
}

export interface Goal {
  slug: string;
  title: string;
  date: string;
  status: "to do" | "in progress" | "completed";
  categories: string[];
  tags: string[];
  content: string;
  location?: string;
  photos?: string[];
}

export interface Memory {
  slug: string;
  year: number;
  month: number;
  monthName: string;
  title: string;
  heroImage: string;
  photos: MemoryPhoto[];
  content: string;
}

export interface MemoryPhoto {
  src: string;
  caption?: string;
  span?: "wide" | "tall" | "normal";
  type?: "image" | "video";
  poster?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  description?: string;
  tags?: string[];
  content: string;
}
