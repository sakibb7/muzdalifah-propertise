import { StaticImageData } from "next/image";

export interface Project {
  slug: string;
  name: string;
  nameBn: string;
  location: string;
  locationBn: string;
  shortDescription: string;
  fullDescription: string;
  status: 'চলমান' | 'আসন্ন' | 'সম্পন্ন';
  type: string;
  coverImage: StaticImageData | string;
  galleryImages: StaticImageData[] | string[];
  facilities: string[];
  highlights: string[];
  projectInfo: {
    label: string;
    value: string;
  }[];
  videoUrls?: string[];
  brochure?: {
    previewImage: StaticImageData | string;
    largeImage: StaticImageData | string;
  }[];
}

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  icon: string;
  title: string;
  description: string;
}

export interface CompanyInfo {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  addressBn: string;
  socialLinks: {
    facebook: string;
    youtube: string;
    linkedin: string;
    twitter: string;
  };
}

export interface NavItem {
  label: string;
  href: string;
}

export interface TeamMember {
  name: string;
  designation: string;
  image: StaticImageData;
  socials?: {
    facebook?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export interface MembershipHighlight {
  title: string;
  desc: string;
}

export interface MembershipTier {
  name: string;
  amount: string;
  tagline: string;
  discount: string;
  stay: string;
  reward: string;
  image: string | StaticImageData;
  description?: string;
  badge?: string;
  heroLabel?: string;
  perks?: string[];
  highlights?: MembershipHighlight[];
}
