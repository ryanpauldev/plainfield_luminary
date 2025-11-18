import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Plainfield Luminary Program",
  EMAIL: "info@plainfieldluminary.org",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_EVENTS_ON_HOMEPAGE: 3,
  NUM_STORIES_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "The Plainfield Luminary Program - Lighting & Uniting Plainfield through holiday luminaries. A 501(c)3 organization supporting local people in need.",
};

export const ABOUT: Metadata = {
  TITLE: "About",
  DESCRIPTION: "Learn about the Plainfield Luminary Program, our mission to Light & Unite the community, and how we support local people in need.",
};

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "News, updates, and stories from the Plainfield Luminary Program community.",
};

export const EVENTS: Metadata = {
  TITLE: "Events",
  DESCRIPTION: "Upcoming luminary events, fundraisers, and community gatherings in Plainfield.",
};

export const STORIES: Metadata = {
  TITLE: "Impact Stories",
  DESCRIPTION: "Real stories of how the Plainfield Luminary Program has made a difference in our community.",
};

export const DONATE: Metadata = {
  TITLE: "Donate",
  DESCRIPTION: "Support the Plainfield Luminary Program and help us Light & Unite our community while supporting local people in need.",
};

export const CONTACT: Metadata = {
  TITLE: "Contact",
  DESCRIPTION: "Get in touch with the Plainfield Luminary Program team.",
};

export const SOCIALS: Socials = [
  {
    NAME: "Facebook",
    HREF: "https://facebook.com/plainfieldluminary",
    ICON: "/icons/facebook.svg",
  },
  {
    NAME: "Instagram",
    HREF: "https://instagram.com/plainfieldluminary",
    ICON: "/icons/instagram.svg",
  },
  {
    NAME: "Email",
    HREF: "mailto:info@plainfieldluminary.org",
    ICON: "/icons/email.svg",
  },
];
