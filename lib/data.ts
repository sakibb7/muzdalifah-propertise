import {
  Project,
  Service,
  WhyChooseItem,
  CompanyInfo,
  NavItem,
  TeamMember,
  MembershipTier,
} from "./types";
import majidulIslam from "@/public/majidul_islam.jpg";
import pushpoEcoCity from "@/public/images/project-pushpodhara.jpg";
import kolatoli from "@/public/images/kolatoli.jpeg";
import shugandha from "@/public/images/shugandha.png";

//eco city
import ecoCityImg1 from "@/public/images/Eco-City-1.png";
import ecoCityImg2 from "@/public/images/Eco-City-2.png";
import ecoCityImg3 from "@/public/images/Eco-City-3.png";
import ecoCityImg4 from "@/public/images/Eco-City-4.png";
import ecoCityImg5 from "@/public/images/Eco-City-5.png";
import ecoCityImg6 from "@/public/images/Eco-City-6.png";
import ecoCityImg7 from "@/public/images/Eco-City-7.png";
import ecoCityImg8 from "@/public/images/Eco-City-8.png";
import ecoCityImg9 from "@/public/images/Eco-City-9.png";
import ecoCityImg10 from "@/public/images/Eco-City-10.png";
import ecoCityImg11 from "@/public/images/Eco-City-11.png";
import ecoCityImg12 from "@/public/images/Eco-City-12.png";
import ecoCityImg13 from "@/public/images/Eco-City-13.png";
import ecoCityImg14 from "@/public/images/Eco-City-14.png";
import ecoCityImg15 from "@/public/images/Eco-City-15.png";
import ecoCityImg16 from "@/public/images/Eco-City-16.png";
import ecoCityImg17 from "@/public/images/Eco-City-17.png";
import ecoCityImg18 from "@/public/images/Eco-City-18.png";
import ecoCityImg19 from "@/public/images/Eco-City-19.png";
import ecoCityImg20 from "@/public/images/Eco-City-20.png";
import ecoCityImg21 from "@/public/images/Eco-City-21.png";
import ecoCityImg22 from "@/public/images/Eco-City-22.png";
import ecoCityImg23 from "@/public/images/Eco-City-23.png";
import ecoCityImg24 from "@/public/images/Eco-City-24.png";
import ecoCityImg25 from "@/public/images/Eco-City-25.png";
import ecoCityImg26 from "@/public/images/Eco-City-26.png";
import ecoCityImg27 from "@/public/images/Eco-City-27.png";
import ecoLayout1 from "@/public/images/Layout1.webp";
import ecoduplex from "@/public/images/pushpo-dhara-duplex-house1.webp";
import ecotplex from "@/public/images/Pushpo-dhara-tplex-jone1.webp";
import ecozone from "@/public/images/vila-jone1.webp";

// dhaka valley
import dvImg1 from "@/public/images/dhaka-valley/1.jpg";
import dvImg2 from "@/public/images/dhaka-valley/2.jpg";
import dvImg3 from "@/public/images/dhaka-valley/3.jpg";
import dvImg5 from "@/public/images/dhaka-valley/5.jpg";
import dvImg6 from "@/public/images/dhaka-valley/6.jpg";
import dvImg7 from "@/public/images/dhaka-valley/7.jpg";
import dvImg9 from "@/public/images/dhaka-valley/9.jpg";
import dvImg10 from "@/public/images/dhaka-valley/10.jpg";

// bay icon kolatoli
import kolatoliImg2 from "@/public/images/bay-icon/kolatoli/2.jpg";
import kolatoliImg9 from "@/public/images/bay-icon/kolatoli/9.jpg";
import kolatoliImg10 from "@/public/images/bay-icon/kolatoli/10.jpg";
import kolatoliImg11 from "@/public/images/bay-icon/kolatoli/11.jpg";
import kolatoliImg12 from "@/public/images/bay-icon/kolatoli/12.jpg";
import kolatoliImg13 from "@/public/images/bay-icon/kolatoli/13.jpg";

// bay icon sugandha
import sugandhaImg1 from "@/public/images/bay-icon/sugandha/1.png";
import sugandhaImg2 from "@/public/images/bay-icon/sugandha/2.png";

// memberships
import memSilverImg from "@/public/images/memberships/silver.png";
import memGoldImg from "@/public/images/memberships/gold.png";
import memEliteImg from "@/public/images/memberships/elite.png";
import memSignatureImg from "@/public/images/memberships/signature.png";
import memRoyalImg from "@/public/images/memberships/royal.png";
import memIconImg from "@/public/images/memberships/icon.png";

// dhaka western vallery brochure
import dwvBrochureImg0 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-0.jpg";
import dwvBrochureImg1 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-1.jpg";
import dwvBrochureImg2 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-2.jpg";
import dwvBrochureImg3 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-3.jpg";
import dwvBrochureImg4 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-4.jpg";
import dwvBrochureImg5 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-5.jpg";
import dwvBrochureImg6 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-6.jpg";
import dwvBrochureImg7 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-7.jpg";
import dwvBrochureImg8 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-8.jpg";

import dwvBrochureMainImg1 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-main1.jpg";
import dwvBrochureMainImg2 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-main2.jpg";
import dwvBrochureMainImg3 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-main3.jpg";
import dwvBrochureMainImg4 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-main4.jpg";
import dwvBrochureMainImg5 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-main5.jpg";
import dwvBrochureMainImg6 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-main6.jpg";
import dwvBrochureMainImg7 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-main7.jpg";
import dwvBrochureMainImg8 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-main8.jpg";
import dwvBrochureMainImg9 from "@/public/images/dhaka-valley/dhaka-western-valley/dwv-main9.jpg";

// eco city brochure
import ecocityS3BrochurePreviewImg1 from "@/public/images/eco-city-sector-3/eco-s3-preview-1.jpg";
import ecocityS3BrochurePreviewImg2 from "@/public/images/eco-city-sector-3/eco-s3-preview-2.jpg";
import ecocityS3BrochurePreviewImg3 from "@/public/images/eco-city-sector-3/eco-s3-preview-3.jpg";
import ecocityS3BrochurePreviewImg4 from "@/public/images/eco-city-sector-3/eco-s3-preview-4.jpg";
import ecocityS3BrochurePreviewImg5 from "@/public/images/eco-city-sector-3/eco-s3-preview-5.jpg";
import ecocityS3BrochurePreviewImg6 from "@/public/images/eco-city-sector-3/eco-s3-preview-6.jpg";
import ecocityS3BrochurePreviewImg7 from "@/public/images/eco-city-sector-3/eco-s3-preview-7.jpg";
import ecocityS3BrochurePreviewImg8 from "@/public/images/eco-city-sector-3/eco-s3-preview-8.jpg";
import ecocityS3BrochurePreviewImg9 from "@/public/images/eco-city-sector-3/eco-s3-preview-9.jpg";

import ecocityS3BrochureMainImg1 from "@/public/images/eco-city-sector-3/eco-s3-main-1.jpg";
import ecocityS3BrochureMainImg2 from "@/public/images/eco-city-sector-3/eco-s3-main-2.jpg";
import ecocityS3BrochureMainImg3 from "@/public/images/eco-city-sector-3/eco-s3-main-3.jpg";
import ecocityS3BrochureMainImg4 from "@/public/images/eco-city-sector-3/eco-s3-main-4.jpg";
import ecocityS3BrochureMainImg5 from "@/public/images/eco-city-sector-3/eco-s3-main-5.jpg";
import ecocityS3BrochureMainImg6 from "@/public/images/eco-city-sector-3/eco-s3-main-6.jpg";
import ecocityS3BrochureMainImg7 from "@/public/images/eco-city-sector-3/eco-s3-main-7.jpg";
import ecocityS3BrochureMainImg8 from "@/public/images/eco-city-sector-3/eco-s3-main-8.jpg";
import ecocityS3BrochureMainImg9 from "@/public/images/eco-city-sector-3/eco-s3-main-9.jpg";

import ecocitys2BrochurePreviewImg1 from "@/public/images/eco-city-sector-2/eco-s2-01.jpg";
import ecocitys2BrochurePreviewImg2 from "@/public/images/eco-city-sector-2/eco-s2-02.jpg";
import ecocitys2BrochurePreviewImg3 from "@/public/images/eco-city-sector-2/eco-s2-03.jpg";
import ecocitys2BrochurePreviewImg4 from "@/public/images/eco-city-sector-2/eco-s2-04.jpg";
import ecocitys2BrochurePreviewImg5 from "@/public/images/eco-city-sector-2/eco-s2-05.jpg";
import ecocitys2BrochurePreviewImg6 from "@/public/images/eco-city-sector-2/eco-s2-06.jpg";
import ecocitys2BrochurePreviewImg7 from "@/public/images/eco-city-sector-2/eco-s2-07.jpg";
import ecocitys2BrochurePreviewImg8 from "@/public/images/eco-city-sector-2/eco-s2-08.jpg";
import ecocitys2BrochurePreviewImg9 from "@/public/images/eco-city-sector-2/eco-s2-09.jpg";

import ecocitys2BrochureMainImg1 from "@/public/images/eco-city-sector-2/eco-s2-main-1.jpg";
import ecocitys2BrochureMainImg2 from "@/public/images/eco-city-sector-2/eco-s2-main-2.jpg";
import ecocitys2BrochureMainImg3 from "@/public/images/eco-city-sector-2/eco-s2-main-3.jpg";
import ecocitys2BrochureMainImg4 from "@/public/images/eco-city-sector-2/eco-s2-main-4.jpg";
import ecocitys2BrochureMainImg5 from "@/public/images/eco-city-sector-2/eco-s2-main-5.jpg";
import ecocitys2BrochureMainImg6 from "@/public/images/eco-city-sector-2/eco-s2-main-6.jpg";
import ecocitys2BrochureMainImg7 from "@/public/images/eco-city-sector-2/eco-s2-main-7.jpg";
import ecocitys2BrochureMainImg8 from "@/public/images/eco-city-sector-2/eco-s2-main-8.jpg";
import ecocitys2BrochureMainImg9 from "@/public/images/eco-city-sector-2/eco-s2-main-9.jpg";

import ecoCityS1BrochurePreview1 from "@/public/images/eco-city-sector-1/eco-s1-preview-01.jpg";
import ecoCityS1BrochurePreview2 from "@/public/images/eco-city-sector-1/eco-s1-preview-02.jpg";
import ecoCityS1BrochurePreview3 from "@/public/images/eco-city-sector-1/eco-s1-preview-03.jpg";
import ecoCityS1BrochurePreview4 from "@/public/images/eco-city-sector-1/eco-s1-preview-04.jpg";
import ecoCityS1BrochurePreview5 from "@/public/images/eco-city-sector-1/eco-s1-preview-05.jpg";
import ecoCityS1BrochurePreview6 from "@/public/images/eco-city-sector-1/eco-s1-preview-06.jpg";
import ecoCityS1BrochurePreview7 from "@/public/images/eco-city-sector-1/eco-s1-preview-07.jpg";
import ecoCityS1BrochurePreview8 from "@/public/images/eco-city-sector-1/eco-s1-preview-08.jpg";
import ecoCityS1BrochurePreview9 from "@/public/images/eco-city-sector-1/eco-s1-preview-09.jpg";

import ecoCityS1BrochureMain1 from "@/public/images/eco-city-sector-1/eco-s1-main-1.jpg";
import ecoCityS1BrochureMain2 from "@/public/images/eco-city-sector-1/eco-s1-main-2.jpg";
import ecoCityS1BrochureMain3 from "@/public/images/eco-city-sector-1/eco-s1-main-3.jpg";
import ecoCityS1BrochureMain4 from "@/public/images/eco-city-sector-1/eco-s1-main-4.jpg";
import ecoCityS1BrochureMain5 from "@/public/images/eco-city-sector-1/eco-s1-main-5.jpg";
import ecoCityS1BrochureMain6 from "@/public/images/eco-city-sector-1/eco-s1-main-6.jpg";
import ecoCityS1BrochureMain7 from "@/public/images/eco-city-sector-1/eco-s1-main-7.jpg";
import ecoCityS1BrochureMain8 from "@/public/images/eco-city-sector-1/eco-s1-main-8.jpg";
import ecoCityS1BrochureMain9 from "@/public/images/eco-city-sector-1/eco-s1-main-9.jpg";

export const navItems: NavItem[] = [
  { label: "হোম", href: "/" },
  { label: "প্রকল্পসমূহ", href: "/projects" },
  { label: "আমাদের সম্পর্কে", href: "/about" },
  { label: "যোগাযোগ", href: "/contact" },
];

export const companyInfo: CompanyInfo = {
  phone: "+8801629556677",
  whatsapp: "+8801629556677",
  email: "muzdalifahproperties@gmail.com",
  address:
    "Hosaf Tower (1st Floor), 6/9, Outer Circular Road, Malibagh Mor, 1217",
  addressBn:
    "হোসাফ টাওয়ার (১ম তলা), ৬/৯, আউটার সার্কুলার রোড, মালিবাগ মোড়, ১১২০",
  socialLinks: {
    facebook: "https://www.facebook.com/muzdalifahproperties",
    youtube: "#",
    linkedin: "#",
    twitter: "#",
  },
};

export const services: Service[] = [
  {
    icon: "Building2",
    title: "আবাসিক প্রকল্প",
    description:
      "আধুনিক নকশা ও সুবিধাসম্পন্ন আবাসিক প্রকল্প যা আপনার পরিবারের জন্য নিরাপদ ও আরামদায়ক জীবনযাপন নিশ্চিত করে।",
  },
  {
    icon: "Home",
    title: "ফ্ল্যাট বিক্রয়",
    description:
      "ঢাকা ও এর আশেপাশে প্রিমিয়াম লোকেশনে মানসম্মত ফ্ল্যাট ক্রয়ের সুযোগ। সুলভ মূল্যে, সহজ কিস্তিতে।",
  },
  {
    icon: "MapPin",
    title: "জমি উন্নয়ন",
    description:
      "পরিকল্পিত আবাসিক ও বাণিজ্যিক জমি উন্নয়ন প্রকল্প। রাজউক অনুমোদিত, সুপরিকল্পিত নগর উন্নয়ন।",
  },
  {
    icon: "TrendingUp",
    title: "বিনিয়োগ সহায়তা",
    description:
      "সঠিক সম্পত্তিতে লাভজনক বিনিয়োগের জন্য পেশাদার পরামর্শ ও সহায়তা। নিরাপদ ও দীর্ঘমেয়াদী রিটার্ন।",
  },
];

export const whyChooseUs: WhyChooseItem[] = [
  {
    icon: "Shield",
    title: "বিশ্বস্ত প্রতিষ্ঠান",
    description:
      "বছরের পর বছর গ্রাহকদের আস্থা অর্জন করে আমরা একটি বিশ্বস্ত নাম হয়ে উঠেছি।",
  },
  {
    icon: "Gem",
    title: "মানসম্মত নির্মাণ",
    description:
      "আন্তর্জাতিক মানদণ্ড অনুসরণ করে উন্নত সামগ্রী দিয়ে নির্মাণ কাজ সম্পন্ন করা হয়।",
  },
  {
    icon: "FileCheck",
    title: "স্বচ্ছ লেনদেন",
    description:
      "সকল আর্থিক ও আইনি প্রক্রিয়া সম্পূর্ণ স্বচ্ছ ও বৈধ ডকুমেন্টেশন সহ সম্পন্ন হয়।",
  },
  {
    icon: "Users",
    title: "অভিজ্ঞ টিম",
    description:
      "রিয়েল এস্টেট শিল্পে দক্ষ ও অভিজ্ঞ পেশাদার দল আপনার সেবায় সর্বদা নিয়োজিত।",
  },
  {
    icon: "Clock",
    title: "সময়মতো হস্তান্তর",
    description:
      "প্রতিশ্রুত সময়ের মধ্যে প্রকল্প সম্পন্ন ও হস্তান্তর করা আমাদের অঙ্গীকার।",
  },
  {
    icon: "MapPinned",
    title: "উন্নত লোকেশন নির্বাচন",
    description:
      "যোগাযোগ ব্যবস্থা, শিক্ষা প্রতিষ্ঠান ও নাগরিক সুবিধার কাছাকাছি সেরা লোকেশন।",
  },
];

export const projects: Project[] = [
  {
    slug: "the-eskaton-imperium",
    name: "The Eskaton Imperium",
    nameBn: "দ্য এসকাটন ইম্পেরিয়াম",
    location: "BMA Road, Eskaton",
    locationBn: "বিএমএ রোড, এসকাটন",
    shortDescription: "Modern Living, Timeless Value",
    fullDescription:
      "Enter a refined urban retreat where comfort, privacy, and contemporary living come together in the heart of Eskaton. The Eskaton Imperium is designed for those who value a calm residential atmosphere without losing the convenience of central Dhaka. From thoughtfully planned spaces to a sophisticated architectural character, every detail is shaped to make daily life feel effortless and composed.",
    status: "চলমান",
    type: "Residential",
    coverImage: "/images/ongoing-projects/eskaton/cover.webp",
    galleryImages: [
      "/images/ongoing-projects/eskaton/project-1-main.webp",
      "/images/ongoing-projects/eskaton/project-1-main-4.webp",
      "/images/ongoing-projects/eskaton/project-1-car-parking.webp",
      "/images/ongoing-projects/eskaton/project-1-reciption.webp",
      "/images/ongoing-projects/eskaton/project-1-swimming-pool.webp",
      "/images/ongoing-projects/eskaton/project-1-gym.webp",
      "/images/ongoing-projects/eskaton/project-1-community-halls.webp",
      "/images/ongoing-projects/eskaton/project-1-leisure-zone.webp",
      "/images/ongoing-projects/eskaton/project-1-prayer-room.webp",
    ],
    facilities: [
      "Car Parking",
      "Reception & Lounge",
      "Swimming Pool",
      "Gym",
      "Prayer Room",
      "Community Halls",
      "Leisure Zone",
    ],
    highlights: [
      "B+G+M+12 floors",
      "20.84 Katha land area",
      "72 units",
      "74 parking spaces",
      "20 feet front road",
    ],
    projectInfo: [
      { label: "Type", value: "Residential" },
      { label: "Location", value: "Plot # 39, New Eskaton, Dhaka" },
      { label: "Land Size", value: "20.84 Katha" },
      { label: "Number of Floors", value: "B+G+M+12" },
      { label: "Number of Units", value: "72" },
      { label: "Number of Parking", value: "74" },
      { label: "Front Road", value: "20 Feet" },
    ],
  },
  {
    slug: "city-green-palace-malibagh",
    name: "City Green Palace, Malibagh",
    nameBn: "সিটি গ্রিন প্যালেস, মালিবাগ",
    location: "244, New Circular Road, Malibagh, Dhaka-1217",
    locationBn: "২৪৪, নিউ সার্কুলার রোড, মালিবাগ, ঢাকা-১২১৭",
    shortDescription: "A Greener Way to Live",
    fullDescription:
      "Enter a refined urban retreat where comfort, privacy, and contemporary living come together in the heart of central Dhaka. City Green Palace, Malibagh is designed for those who value a calm residential atmosphere without losing the convenience of city living. Every detail is shaped to make daily life feel effortless and composed.",
    status: "চলমান",
    type: "Residential",
    coverImage: "/images/ongoing-projects/citygreen/cover.webp",
    galleryImages: [
      "/images/ongoing-projects/citygreen/main-1.webp",
      "/images/ongoing-projects/citygreen/main-2.webp",
      "/images/ongoing-projects/citygreen/main-3.webp",
      "/images/ongoing-projects/citygreen/main-5.webp",
      "/images/ongoing-projects/citygreen/car-parking.webp",
      "/images/ongoing-projects/citygreen/reciption.webp",
      "/images/ongoing-projects/citygreen/swiming-pool.webp",
      "/images/ongoing-projects/citygreen/community-room.webp",
      "/images/ongoing-projects/citygreen/open-space.webp",
      "/images/ongoing-projects/citygreen/bbq-zone.webp",
    ],
    facilities: [
      "Car Parking",
      "Reception & Lounge",
      "Swimming Pool",
      "Community Room",
      "Open Spaces",
      "BBQ Zone",
    ],
    highlights: [
      "B+G+13 floors",
      "22.13 Katha land area",
      "91 units",
      "80 parking spaces",
      "20 feet front road",
    ],
    projectInfo: [
      { label: "Type", value: "Residential" },
      {
        label: "Location",
        value: "244, New Circular Road, Malibagh, Dhaka-1217",
      },
      { label: "Land Size", value: "22.13 Katha" },
      { label: "Number of Floors", value: "B+G+13" },
      { label: "Number of Units", value: "91" },
      { label: "Number of Parking", value: "80" },
      { label: "Front Road", value: "20 Feet" },
    ],
  },
  {
    slug: "pushpo-city-bhuighar",
    name: "Pushpo City, Bhuighar",
    nameBn: "পুস্পো সিটি, ভুইঘর",
    location: "Bhuighar, Fatullah, Narayanganj, Dhaka, Bangladesh",
    locationBn: "ভুইঘর, ফতুল্লা, নারায়ণগঞ্জ, ঢাকা, বাংলাদেশ",
    shortDescription: "Elevated Living, Built to Last",
    fullDescription:
      "Bhuighar is a well-connected residential area of Fatullah, Narayanganj, with convenient access to Dhaka-Narayanganj Link Road, Jalkuri and Signboard. Its position makes travelling towards both Dhaka and central Narayanganj practical, while schools, healthcare facilities, shopping and everyday necessities remain close at hand.",
    status: "চলমান",
    type: "Residential",
    coverImage: "/images/ongoing-projects/pushpocity/cover.webp",
    galleryImages: [
      "/images/ongoing-projects/pushpocity/main-1.webp",
      "/images/ongoing-projects/pushpocity/main-2.webp",
      "/images/ongoing-projects/pushpocity/entrance.webp",
      "/images/ongoing-projects/pushpocity/car-parking.webp",
      "/images/ongoing-projects/pushpocity/lounge.webp",
      "/images/ongoing-projects/pushpocity/swiming-pool.webp",
      "/images/ongoing-projects/pushpocity/gym.webp",
      "/images/ongoing-projects/pushpocity/community-hall.webp",
      "/images/ongoing-projects/pushpocity/kids-play.webp",
      "/images/ongoing-projects/pushpocity/playground.webp",
      "/images/ongoing-projects/pushpocity/prayer-room.webp",
    ],
    facilities: [
      "Entrance & Lounge",
      "Car Parking",
      "Swimming Pool",
      "Gym",
      "Community Hall",
      "Kids Play Zone",
      "Playground",
      "Prayer Room",
      "Open Spaces",
      "BBQ Zone",
    ],
    highlights: [
      "B+G+9 floors",
      "86.90 Katha land area",
      "248 units",
      "249 parking spaces",
      "20 feet front road",
    ],
    projectInfo: [
      { label: "Type", value: "Residential" },
      {
        label: "Location",
        value: "Bhuighar, Fatullah, Narayanganj, Dhaka, Bangladesh",
      },
      { label: "Land Size", value: "86.90 Katha" },
      { label: "Number of Floors", value: "B+G+9" },
      { label: "Number of Units", value: "248" },
      { label: "Number of Parking", value: "249" },
      { label: "Front Road", value: "20 Feet" },
    ],
  },
  {
    slug: "dubai-garden-city",
    name: "Dubai Garden City",
    nameBn: "দুবাই গার্ডেন সিটি",
    location: "DIT Road, West Rampura, Hatirjhil, Dhaka-1219",
    locationBn: "ডিআইটি রোড, পশ্চিম রামপুরা, হাতিরঝিল, ঢাকা-১২১৯",
    shortDescription: "Elevated Living, Built to Last",
    fullDescription:
      "Where contemporary living meets endless business possibilities. Located near Rampura Bazar, this property enjoys a convenient position in one of Dhaka’s established residential neighbourhoods. Its location near DIT Road offers access to the surrounding areas of Rampura and East Rampura.",
    status: "চলমান",
    type: "Commercial & Residential",
    coverImage: "/images/ongoing-projects/dubaigarden/cover.webp",
    galleryImages: [
      "/images/ongoing-projects/dubaigarden/main-4.webp",
      "/images/ongoing-projects/dubaigarden/main-5.webp",
      "/images/ongoing-projects/dubaigarden/main-6.webp",
      "/images/ongoing-projects/dubaigarden/car-parking.webp",
      "/images/ongoing-projects/dubaigarden/swiming-pool.webp",
      "/images/ongoing-projects/dubaigarden/community-hall.webp",
      "/images/ongoing-projects/dubaigarden/gym.webp",
      "/images/ongoing-projects/dubaigarden/food-court.webp",
    ],
    facilities: [
      "Wide Entrance & Grand Lobby",
      "Reception Area",
      "Swimming Pool with Spa Zone",
      "Children’s Play Zone",
      "Community Space",
      "Meeting Spaces",
      "Prayer Room",
      "CCTV Surveillance",
      "Fire Detection & Alarm System",
      "Parking Facilities",
      "Backup Generator",
      "Solar Panels",
    ],
    highlights: [
      "2B+G+13 floors",
      "16.50 Katha land area",
      "45 residential units",
      "150 shops",
      "58 parking spaces",
    ],
    projectInfo: [
      { label: "Type", value: "Commercial & Residential" },
      {
        label: "Location",
        value:
          "Plot-261, 262, 262/1, DIT Road, West Rampura, Hatirjhil, Dhaka-1219",
      },
      { label: "Land Size", value: "16.50 Katha" },
      { label: "Number of Floors", value: "2B+G+13" },
      { label: "Number of Shops", value: "150 units" },
      { label: "Number of Units", value: "45 units" },
      { label: "Number of Parking", value: "58" },
    ],
  },
  {
    slug: "pushpodhara",
    name: "Pushpo Eco City",
    nameBn: "পুস্প ইকো সিটি",
    location: "Dhaka",
    locationBn: "ঢাকা",
    shortDescription:
      "আপনার স্বপ্নের আবাসন। আধুনিক সুযোগ-সুবিধা সম্পন্ন একটি পরিকল্পিত ইকো সিটি প্রকল্প, যেখানে স্টুডিও থেকে শুরু করে ডুপ্লেক্স ও ট্রিপ্লেক্স অ্যাপার্টমেন্ট রয়েছে।",
    fullDescription:
      "প্রাকৃতিক সৌন্দর্যে ঘেরা এবং নান্দনিক নির্মাণ শৈলিতে ভরা ঢাকার অদূরে পুষ্পধারা গড়ে তুলছে এক আধুনিক, নিরাপদ এবং শান্তির আবাসন প্রকল্প 'পুষ্প ইকো সিটি'। সুপরিকল্পিত বনায়ন এবং প্রাকৃতিক লেকে ঘেরা এই স্বপ্নের শহরে আপনাদের জন্য থাকছে নাগরিক জীবনের সকল সুবিধা।",
    status: "চলমান",
    type: "আবাসিক প্রকল্প",
    coverImage: pushpoEcoCity,
    galleryImages: [
      ecoCityImg1,
      ecoCityImg2,
      ecoCityImg3,
      ecoCityImg4,
      ecoCityImg5,
      ecoCityImg6,
      ecoCityImg7,
      ecoCityImg8,
      ecoCityImg9,
      ecoCityImg10,
      ecoCityImg11,
      ecoCityImg12,
      ecoCityImg13,
      ecoCityImg14,
      ecoCityImg15,
      ecoCityImg16,
      ecoCityImg17,
      ecoCityImg18,
      ecoCityImg19,
      ecoCityImg20,
      ecoCityImg21,
      ecoCityImg22,
      ecoCityImg23,
      ecoCityImg24,
      ecoCityImg25,
      ecoCityImg26,
      ecoCityImg27,
      ecoLayout1,
      ecoduplex,
      ecotplex,
      ecozone,
    ],
    facilities: [
      "আধুনিক সিকিউরিটি ডিভাইস সহ নিরাপত্তা গেইট",
      "ফায়ার সেফটি সিস্টেম",
      "মালিক ও অতিথিদের জন্য প্রশস্ত পার্কিং স্পেস",
      "বাগান, ফ্যামিলি মিনি-জু এবং শিশুদের খেলার জায়গা",
      "লন টেনিস, ভলিবল, বাস্কেটবল ও ব্যাডমিন্টন কোর্ট",
      "আধুনিক লিফট",
      "সানবাথ সুবিধা সহ সুইমিং পুল",
      "থিয়েটার রুম",
      "জিম ও সউনা",
      "টেবিল টেনিস ও অন্যান্য ইনডোর গেমস",
      "রুফটপ গার্ডেন ও বার-বি-কিউ জোন",
      "ড্রাইভার ও স্টাফদের জন্য আলাদা রুম",
    ],
    highlights: [
      "স্টুডিও থেকে জয়েন্ট ফ্যামিলি অ্যাপার্টমেন্ট",
      "বিলাসবহুল ডুপ্লেক্স ও ট্রিপ্লেক্স জোন",
      "পরিবেশবান্ধব ও সবুজ পরিবেশ",
      "আধুনিক লাইফস্টাইল সুযোগ-সুবিধা",
    ],
    projectInfo: [
      { label: "প্রকল্পের ধরণ", value: "আবাসিক (ইকো সিটি)" },
      { label: "অবস্থান", value: "ঢাকা" },
      { label: "অবস্থা", value: "চলমান" },
      { label: "অ্যাপার্টমেন্ট সাইজ", value: "৫৫০ - ১৭৫০ স্কয়ার ফুট" },
      { label: "বিশেষ বৈশিষ্ট্য", value: "ডুপ্লেক্স ও ট্রিপ্লেক্স সুবিধা" },
    ],

    brochure: [
      {
        previewImage: ecoCityS1BrochurePreview1,
        largeImage: ecoCityS1BrochureMain1,
      },
      {
        previewImage: ecoCityS1BrochurePreview2,
        largeImage: ecoCityS1BrochureMain2,
      },
      {
        previewImage: ecoCityS1BrochurePreview3,
        largeImage: ecoCityS1BrochureMain3,
      },
      {
        previewImage: ecoCityS1BrochurePreview4,
        largeImage: ecoCityS1BrochureMain4,
      },
      {
        previewImage: ecoCityS1BrochurePreview5,
        largeImage: ecoCityS1BrochureMain5,
      },
      {
        previewImage: ecoCityS1BrochurePreview6,
        largeImage: ecoCityS1BrochureMain6,
      },
      {
        previewImage: ecoCityS1BrochurePreview7,
        largeImage: ecoCityS1BrochureMain7,
      },
      {
        previewImage: ecoCityS1BrochurePreview8,
        largeImage: ecoCityS1BrochureMain8,
      },
      {
        previewImage: ecoCityS1BrochurePreview9,
        largeImage: ecoCityS1BrochureMain9,
      },
      {
        previewImage: ecocitys2BrochurePreviewImg1,
        largeImage: ecocitys2BrochureMainImg1,
      },
      {
        previewImage: ecocitys2BrochurePreviewImg2,
        largeImage: ecocitys2BrochureMainImg2,
      },
      {
        previewImage: ecocitys2BrochurePreviewImg3,
        largeImage: ecocitys2BrochureMainImg3,
      },
      {
        previewImage: ecocitys2BrochurePreviewImg4,
        largeImage: ecocitys2BrochureMainImg4,
      },
      {
        previewImage: ecocitys2BrochurePreviewImg5,
        largeImage: ecocitys2BrochureMainImg5,
      },
      {
        previewImage: ecocitys2BrochurePreviewImg6,
        largeImage: ecocitys2BrochureMainImg6,
      },
      {
        previewImage: ecocitys2BrochurePreviewImg7,
        largeImage: ecocitys2BrochureMainImg7,
      },
      {
        previewImage: ecocitys2BrochurePreviewImg8,
        largeImage: ecocitys2BrochureMainImg8,
      },
      {
        previewImage: ecocitys2BrochurePreviewImg9,
        largeImage: ecocitys2BrochureMainImg9,
      },
      {
        previewImage: ecocityS3BrochurePreviewImg1,
        largeImage: ecocityS3BrochureMainImg1,
      },
      {
        previewImage: ecocityS3BrochurePreviewImg2,
        largeImage: ecocityS3BrochureMainImg2,
      },
      {
        previewImage: ecocityS3BrochurePreviewImg3,
        largeImage: ecocityS3BrochureMainImg3,
      },
      {
        previewImage: ecocityS3BrochurePreviewImg4,
        largeImage: ecocityS3BrochureMainImg4,
      },
      {
        previewImage: ecocityS3BrochurePreviewImg5,
        largeImage: ecocityS3BrochureMainImg5,
      },
      {
        previewImage: ecocityS3BrochurePreviewImg6,
        largeImage: ecocityS3BrochureMainImg6,
      },
      {
        previewImage: ecocityS3BrochurePreviewImg7,
        largeImage: ecocityS3BrochureMainImg7,
      },
      {
        previewImage: ecocityS3BrochurePreviewImg8,
        largeImage: ecocityS3BrochureMainImg8,
      },
      {
        previewImage: ecocityS3BrochurePreviewImg9,
        largeImage: ecocityS3BrochureMainImg9,
      },
    ],
  },
  {
    slug: "dhaka-western-valley",
    name: "Dhaka Western Valley",
    nameBn: "ঢাকা ওয়েস্টার্ন ভ্যালি",
    location: "Mirpur Beribadh, Dhaka",
    locationBn: "মীরপুর বেড়িবাঁধ সংলগ্ন, ঢাকা",
    shortDescription:
      "মীরপুর বেড়িবাঁধ সংলগ্ন ও ধানমন্ডি ওয়াটার পাম্পের পশ্চিমে অবস্থিত একটি আধুনিক, সুপরিকল্পিত ও পরিবেশবান্ধব আবাসন প্রকল্প। মেট্রো রেল ও ফ্লাইওভারের সংযোগে ঢাকার যেকোনো প্রান্ত থেকে যাতায়াত এখন নিমিষেই।",
    fullDescription:
      "ঢাকা ওয়েস্টার্ন ভ্যালী একটি আধুনিক, পরিবেশবান্ধব এবং সুপরিকল্পিত আবাসন প্রকল্প, যা ঢাকার অন্যতম দ্রুত বর্ধনশীল এলাকা মিরপুর বেড়িবাঁধ সংলগ্ন প্রাইম লোকেশনে অবস্থিত। আমাদের লক্ষ্য হলো মধ্যবিত্ত ও উচ্চ-মধ্যবিত্ত পরিবারের জন্য সাশ্রয়ী মূল্যে একটি নিরাপদ ও আভিজাত্যপূর্ণ জীবনযাত্রার মান নিশ্চিত করা। এই প্রকল্পটি কেবল বসবাসের জন্য নয়, বরং ভবিষ্যতের সুরক্ষিত বিনিয়োগ হিসেবেও অত্যন্ত সম্ভাবনাময়। আধুনিক নগর জীবনের সকল নাগরিক সুযোগ-সুবিধা, যেমন - প্রশস্ত রাস্তা, স্কুল, মসজিদ, খেলার মাঠ এবং নিশ্ছিদ্র নিরাপত্তা ব্যবস্থার সমন্বয়ে আমরা গড়ে তুলছি একটি স্বয়ংসম্পূর্ণ কমিউনিটি।",
    status: "চলমান",
    type: "জমি উন্নয়ন",
    coverImage: dvImg6,
    galleryImages: [
      dvImg1,
      dvImg2,
      dvImg3,
      // dvImg4,
      dvImg5,
      dvImg6,
      dvImg7,
      // dvImg8,
      dvImg9,
      dvImg10,
    ],
    facilities: [
      "মসজিদ",
      "হাসপাতাল",
      "কমিউনিটি সেন্টার",
      "স্কুল, কলেজ, বিশ্ববিদ্যালয়",
      "শপিং সেন্টার",
      "জিমনেসিয়াম",
      "সিনে-ক্যাফে",
      "নিরাপত্তা ব্যবস্থা ও পুলিশ বক্স",
      "খেলার মাঠ",
      "শিশু পার্ক ও অ্যামিউজমেন্ট",
    ],
    highlights: [
      "MIST, BUP, BUiT, BUBT, Brac University সহ আরও অনেক বিশ্ববিদ্যালয় সংলগ্ন",
      "মেট্রোরেল ও প্রধান সড়কগুলোর কাছাকাছি চমৎকার যোগাযোগ ব্যবস্থা",
      "আধুনিক নগর জীবনের সকল নাগরিক সুযোগ-সুবিধা সমন্বিত",
      "নিষ্কণ্টক জমি এবং নির্ঝঞ্ঝাট মালিকানা হস্তান্তর",
    ],
    projectInfo: [
      { label: "প্রকল্পের ধরণ", value: "আবাসিক ও বানিজ্যিক প্লট" },
      { label: "অবস্থান", value: "মীরপুর বেড়িবাঁধ সংলগ্ন" },
      { label: "অবস্থা", value: "চলমান" },
      {
        label: "বিশেষ ছাড়",
        value: "নির্ধারিত শর্ত সাপেক্ষে ২০% থেকে ৩০% পর্যন্ত",
      },
      { label: "কিস্তি সুবিধা", value: "সহজ মাসিক কিস্তি" },
    ],
    brochure: [
      { previewImage: dwvBrochureImg0, largeImage: dwvBrochureMainImg1 },
      { previewImage: dwvBrochureImg1, largeImage: dwvBrochureMainImg2 },
      { previewImage: dwvBrochureImg2, largeImage: dwvBrochureMainImg3 },
      { previewImage: dwvBrochureImg3, largeImage: dwvBrochureMainImg4 },
      { previewImage: dwvBrochureImg4, largeImage: dwvBrochureMainImg5 },
      { previewImage: dwvBrochureImg5, largeImage: dwvBrochureMainImg6 },
      { previewImage: dwvBrochureImg6, largeImage: dwvBrochureMainImg7 },
      { previewImage: dwvBrochureImg7, largeImage: dwvBrochureMainImg8 },
      { previewImage: dwvBrochureImg8, largeImage: dwvBrochureMainImg9 },
    ],
  },
  {
    slug: "bay-icon-kolatoli",
    name: "Bay Icon (Kolatoli)",
    nameBn: "দ্য বে আইকন (কলাতলী)",
    location: "Kolatoli, Cox's Bazar",
    locationBn: "কলাতলী, কক্সবাজার",
    shortDescription:
      "কক্সবাজারে ৫-তারকা আন্তর্জাতিক হোটেল ও রিসোর্ট। নিরাপদ, হালাল ও লাভজনক বিনিয়োগের সুযোগ।",
    fullDescription:
      "দ্য বে আইকন ইন্টারন্যাশনাল হোটেল অ্যান্ড রিসোর্ট — কক্সবাজারের কলাতলী, মেরিন ড্রাইভ রোডে অবস্থিত একটি ১৫-তলা প্রিমিয়াম হসপিটালিটি টাওয়ার। আইনগত নিরাপত্তা, প্রিমিয়াম রিটার্ন এবং আজীবন হালাল আয়ের সুযোগ সহ বিশ্বমানের পাঁচ তারকা হসপিটালিটি প্রকল্প। শেয়ার সম্পূর্ণ হস্তান্তরযোগ্য ও পুনঃবিক্রয়যোগ্য। আগামী ৫ বছরে সম্পদের মূল্য কমপক্ষে ৫ গুণ বৃদ্ধির সম্ভাবনা।",
    status: "চলমান",
    type: "হোটেল ও রিসোর্ট বিনিয়োগ",
    coverImage: kolatoli,
    galleryImages: [
      // kolatoliImg1,
      kolatoliImg2,
      // kolatoliImg3,
      // kolatoliImg4,
      // kolatoliImg5,
      // kolatoliImg6,
      // kolatoliImg7,
      // kolatoliImg8,
      kolatoliImg9,
      kolatoliImg10,
      kolatoliImg11,
      kolatoliImg12,
      kolatoliImg13,
      // kolatoliImg14,
      // kolatoliImg15,
    ],
    facilities: [
      "প্রিমিয়াম, ডিলাক্স ও স্ট্যান্ডার্ড রুম",
      "প্রেসিডেন্সিয়াল ও এক্সিকিউটিভ স্যুট",
      "রুফটপ সুইমিং পুল",
      "বিবিকিউ জোন",
      "জিম ও ইনডোর গেমস",
      "কনফারেন্স রুম",
      "রেস্তোরাঁ ও জুস বার",
      "শপিং কর্নার",
      "নামাজের স্থান",
      "প্রশস্ত পার্কিং ও কিডস জোন",
    ],
    highlights: [
      "১০০% আইনি ডকুমেন্টেশন",
      "হস্তান্তরযোগ্য মালিকানা",
      "হালাল মাসিক আয়",
      "৫ বছরে ৫ গুণ মূল্যবৃদ্ধি সম্ভাবনা",
    ],
    projectInfo: [
      { label: "প্রকল্পের ধরণ", value: "৫-তারকা হোটেল ও রিসোর্ট" },
      { label: "অবস্থান", value: "কলাতলী, মেরিন ড্রাইভ, কক্সবাজার" },
      { label: "অবস্থা", value: "চলমান" },
      { label: "উচ্চতা", value: "১৫ তলা" },
      { label: "স্থাপত্য অংশীদার", value: "Interspace Ltd" },
    ],
    videoUrls: ["https://youtu.be/L4ZPuGw1rkk?si=SGTQ2UAunOJod0x2"],
  },
  {
    slug: "bay-icon-sugandha",
    name: "Bay Icon (Sugandha)",
    nameBn: "দ্য বে আইকন (সুগন্ধা)",
    location: "Sugandha Point, Cox's Bazar",
    locationBn: "সুগন্ধা পয়েন্ট, কক্সবাজার",
    shortDescription:
      "কক্সবাজারের সুগন্ধা পয়েন্টে ৫-তারকা আন্তর্জাতিক মানের হোটেল ও রিসোর্ট। নিরাপদ ও লাভজনক বিনিয়োগের সুযোগ।",
    fullDescription:
      "দ্য বে আইকন ইন্টারন্যাশনাল হোটেল অ্যান্ড রিসোর্ট (সুগন্ধা) — কক্সবাজারের অন্যতম জনপ্রিয় সুগন্ধা পয়েন্টে অবস্থিত প্রিমিয়াম হসপিটালিটি প্রকল্প। আইনগত নিরাপত্তা, প্রিমিয়াম রিটার্ন এবং আজীবন হালাল আয়ের সুযোগ। শেয়ার সম্পূর্ণ হস্তান্তরযোগ্য ও পুনঃবিক্রয়যোগ্য। দ্রুত বর্ধনশীল পর্যটন এলাকায় সেরা বিনিয়োগের সুযোগ।",
    status: "চলমান",
    type: "হোটেল ও রিসোর্ট বিনিয়োগ",
    coverImage: shugandha,
    galleryImages: [sugandhaImg1, sugandhaImg2],
    facilities: [
      "প্রিমিয়াম, ডিলাক্স ও স্ট্যান্ডার্ড রুম",
      "প্রেসিডেন্সিয়াল ও এক্সিকিউটিভ স্যুট",
      "রুফটপ সুইমিং পুল",
      "বিবিকিউ জোন",
      "জিম ও ইনডোর গেমস",
      "কনফারেন্স রুম",
      "রেস্তোরাঁ ও জুস বার",
      "শপিং কর্নার",
      "নামাজের স্থান",
      "প্রশস্ত পার্কিং ও কিডস জোন",
    ],
    highlights: [
      "১০০% আইনি ডকুমেন্টেশন",
      "হস্তান্তরযোগ্য মালিকানা",
      "হালাল মাসিক আয়",
      "৫ বছরে ৫ গুণ মূল্যবৃদ্ধি সম্ভাবনা",
    ],
    projectInfo: [
      { label: "প্রকল্পের ধরণ", value: "৫-তারকা হোটেল ও রিসোর্ট" },
      { label: "অবস্থান", value: "সুগন্ধা পয়েন্ট, কক্সবাজার" },
      { label: "অবস্থা", value: "চলমান" },
    ],
  },
];

export const trustIndicators = [
  "নিরাপদ বিনিয়োগ",
  "পরিকল্পিত প্রকল্প",
  "মানসম্মত নির্মাণ",
  "গ্রাহক সন্তুষ্টি",
];

export const workingProcess = [
  {
    step: "১",
    title: "প্রকল্প নির্বাচন",
    description: "আপনার পছন্দ ও বাজেট অনুযায়ী সঠিক প্রকল্প বেছে নিন।",
  },
  {
    step: "২",
    title: "পরিকল্পনা",
    description: "আমাদের বিশেষজ্ঞ দলের সাথে বিস্তারিত পরিকল্পনা করুন।",
  },
  {
    step: "৩",
    title: "নির্মাণ",
    description: "আন্তর্জাতিক মানদণ্ডে নির্মাণ কাজ সম্পন্ন করা হয়।",
  },
  {
    step: "৪",
    title: "হস্তান্তর",
    description: "সময়মতো আপনার স্বপ্নের সম্পত্তি হস্তান্তর করা হয়।",
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: "মো: মাজিদুল ইসলাম",
    designation: "ম্যানেজিং ডিরেক্টর",
    image: majidulIslam,
    socials: {
      facebook: "#",
      linkedin: "#",
    },
  },
  {
    name: "শরীফুল ইসলাম",
    designation: "জেনারেল ম্যানেজার",
    image: majidulIslam,
    socials: {
      facebook: "#",
      linkedin: "#",
    },
  },
  {
    name: "ফারহানা আক্তার",
    designation: "মার্কেটিং হেড",
    image: majidulIslam,
    socials: {
      facebook: "#",
      linkedin: "#",
    },
  },
  {
    name: "রহিম উদ্দিন",
    designation: "প্রজেক্ট ম্যানেজার",
    image: majidulIslam,
    socials: {
      facebook: "#",
      linkedin: "#",
    },
  },
];

export const bayIconMemberships: MembershipTier[] = [
  {
    name: "Silver",
    amount: "300",
    tagline: "Your Gateway to the Bay Icon Lifestyle",
    discount: "45%",
    stay: "07 Nights/y",
    reward: "5%",
    image: memSilverImg,
    badge: "STARTER",
    heroLabel: "Gateway Membership",
    description:
      "Your first step into the Bay Icon lifestyle. The Silver membership grants you access to curated hotel benefits, complimentary stays, and an exclusive network of hospitality privileges — all at an accessible entry point.",
    highlights: [
      { title: "Complimentary Stay", desc: "07 nights" },
      {
        title: "Personal Discount",
        desc: "45% off on all hotel services & dining",
      },
      { title: "Referral Reward", desc: "Earn 5% on every referred member" },
      {
        title: "Welcome Package",
        desc: "Exclusive Bay Icon welcome hamper on arrival",
      },
    ],
    perks: [
      "Enjoy Special Discounts of 20%–30% Across All Hotel and Resort Projects of Pushpodhara Group",
      "Priority check-in & check-out",
      "Access to members-only lounge",
      "Seasonal promotions & flash offers",
      "Dedicated member support line",
      "Digital membership card & certificate",
    ],
  },
  {
    name: "Gold",
    amount: "600",
    tagline: "Enhanced Benefits & Premium Stays",
    discount: "50%",
    stay: "15 Nights/y",
    reward: "7.5%",
    image: memGoldImg,
    badge: "POPULAR",
    heroLabel: "Premium Membership",
    description:
      "Elevate your experience with the Gold tier. Designed for those who demand more from their hospitality investment — enhanced discounts, extended stays, and priority access to Bay Icon's premium services.",
    highlights: [
      { title: "Extended Stay", desc: "15 complimentary nights" },
      {
        title: "Premium Discount",
        desc: "50% off across all Bay Icon outlets",
      },
      { title: "Referral Reward", desc: "7.5% reward on every referral" },
      {
        title: "Upgrade Priority",
        desc: "First access to suite upgrades on availability",
      },
    ],
    perks: [
      "Enjoy Special Discounts of 20%–30% Across All Hotel and Resort Projects of Pushpodhara Group",
      "Room upgrade on every check-in (subject to availability)",
      "Exclusive Gold member dining events",
      "Personalised concierge service",
      "Early access to new property launches",
      "Annual membership renewal benefits",
    ],
  },
  {
    name: "Elite",
    amount: "1000",
    tagline: "Sophisticated Rewards for Frequent Guests",
    discount: "55%",
    stay: "20 Nights/y",
    reward: "10%",
    image: memEliteImg,
    badge: "ELITE",
    heroLabel: "Elite Membership",
    description:
      "Step into a world of sophisticated privileges. The Elite membership is crafted for frequent travellers who expect nothing less than curated excellence — from priority bookings to bespoke concierge services.",
    highlights: [
      { title: "Luxury Stays", desc: "20 complimentary nights annually" },
      { title: "Elite Discount", desc: "55% personal discount, always" },
      { title: "Referral Reward", desc: "10% on all successful referrals" },
      {
        title: "Priority Access",
        desc: "Skip queues for bookings, dining & events",
      },
    ],
    perks: [
      "Enjoy Special Discounts of 20%–30% Across All Hotel and Resort Projects of Pushpodhara Group",
      "Dedicated Elite relationship manager",
      "Invitations to exclusive Bay Icon events",
      "Complimentary airport transfers",
      "Spa & wellness credits per stay",
      "Cross-property benefits at partner hotels",
    ],
  },
  {
    name: "Signature",
    amount: "2000",
    tagline: "Curated Experiences & Special Access",
    discount: "60%",
    stay: "25 Nights/y",
    reward: "12.5%",
    image: memSignatureImg,
    badge: "SIGNATURE",
    heroLabel: "Signature Membership",
    description:
      "The Signature tier is where exclusivity meets curation. Tailored experiences, bespoke travel arrangements, and a 60% personal discount make this the pinnacle of accessible luxury for the discerning investor.",
    highlights: [
      { title: "Signature Stays", desc: "25 nights" },
      { title: "Deep Discount", desc: "60% off everything, every time" },
      { title: "Referral Reward", desc: "12.5% — one of our highest rates" },
      {
        title: "Curated Experiences",
        desc: "Handcrafted itineraries & private events",
      },
    ],
    perks: [
      "Up to 40% Discount Across All Hotel and Resort Projects of Pushpodhara Group",
      "Private dining reservations with chef consultation",
      "Helicopter transfer arrangements",
      "Bespoke gift on each anniversary",
      "Exclusive members-only property previews",
      "Complimentary F&B credits per stay",
    ],
  },
  {
    name: "Royal",
    amount: "3000",
    tagline: "Regal Comfort & Dedicated Service",
    discount: "70%",
    stay: "30 Nights/y",
    reward: "15%",
    image: memRoyalImg,
    badge: "ROYAL",
    heroLabel: "Royal Membership",
    description:
      "Regal comfort, dedicated service, and an extraordinary 70% personal discount. The Royal membership offers the closest thing to private ownership — with all the privileges of Bay Icon's most prestigious tier.",
    highlights: [
      { title: "Royal Stays", desc: "30 nights" },
      {
        title: "Royal Discount",
        desc: "70% personal discount on all services",
      },
      { title: "Referral Reward", desc: "15% — maximum referral earning" },
      {
        title: "Royal Treatment",
        desc: "White-glove service from arrival to departure",
      },
    ],
    perks: [
      "Up to 40% Discount Across All Hotel and Resort Projects of Pushpodhara Group",
      "24/7 personal butler on property",
      "Complimentary spa treatment each visit",
      "Priority limousine & yacht charters",
      "Annual luxury gift package",
      "Exclusive Royal Lounge access, all properties",
    ],
  },
  {
    name: "Icon",
    amount: "5000",
    tagline: "The Ultimate Pinnacle of Luxury",
    discount: "80%",
    stay: "30 Nights/y",
    reward: "15%",
    image: memIconImg,
    badge: "PINNACLE",
    heroLabel: "Icon Membership",
    description:
      "The ultimate Bay Icon experience. Reserved for those who accept nothing but the absolute best — 80% personal discount, four stays per year, and an unmatched portfolio of bespoke privileges that redefine luxury hospitality investment.",
    highlights: [
      { title: "Icon Stays", desc: "30 nights" },
      {
        title: "Maximum Discount",
        desc: "80% — the highest personal discount offered",
      },
      {
        title: "Top Referral Reward",
        desc: "15% on every referral, maximum tier",
      },
      { title: "Icon Status", desc: "Lifetime recognition & legacy perks" },
    ],
    perks: [
      "Up to 40% Discount Across All Hotel and Resort Projects of Pushpodhara Group",
      "Permanent presidential suite reservation rights",
      "Private jet co-ordination & arrangement",
      "Dedicated Icon concierge (24/7, global)",
      "Annual gala invitation for two",
      "Full F&B coverage per stay",
      "Custom nameplate in the Icon Members' Hall",
    ],
  },
];
