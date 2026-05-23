export interface NavLink {
  label: string;
  href: string;
}

export interface Category {
  name: string;
  image: string | null;
}

export interface SocialLink {
  platform: "Facebook" | "Instagram" | "TikTok";
  url: string;
  label: string;
}

export interface BrandPillar {
  title: string;
  description: string;
  icon: string;
}
