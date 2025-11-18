export interface Site {
  NAME: string;
  EMAIL: string;
  NUM_POSTS_ON_HOMEPAGE: number;
  NUM_EVENTS_ON_HOMEPAGE: number;
  NUM_STORIES_ON_HOMEPAGE: number;
}

export interface Metadata {
  TITLE: string;
  DESCRIPTION: string;
}

export interface Social {
  NAME: string;
  HREF: string;
  ICON: string;
}

export type Socials = Social[];
