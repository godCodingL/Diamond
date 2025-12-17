import {
  Play,
  MapPin,
  Mail,
  Phone,
  Instagram,
  Facebook,
  Youtube,
  Music,
  Zap,
  Heart,
  Users,
  Trophy,
  Star,
  CheckCircle,
  Menu,
  X,
  Coffee,
  ArrowRight,
  XCircle,
  Activity,
  Move,
} from "lucide-react";
import React from "react";

// --- Theme Constants ---
export const COLORS = {
  red: "#2F0505", // Dominant (Deep Crimson)
  black: "#121212", // Secondary
  yellow: "#FFD028", // Accent
  white: "#F4F4F4", // Text
};

export interface Facility {
  title: string;
  icon: React.ReactNode;
  desc: string;
  img: string;
}

export const LINKS = [
  { name: "Home", href: "#home" },
  { name: "Facilities", href: "#facilities" },
  { name: "About", href: "#rajveer" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#reviews" },
];

export const FACILITIES_DATA: Facility[] = [
  {
    title: "Neon Studio",
    icon: <Music size={32} />,
    desc: "Immersive sound and lighting systems that sync with the beat for a club-like workout experience.",
    img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2575&auto=format&fit=crop",
  },
  {
    title: "Cardio Zone",
    icon: <Zap size={32} />,
    desc: "Top-tier equipment for endurance building, featuring the latest treadmills and ellipticals.",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2670&auto=format&fit=crop",
  },
  {
    title: "Lounge & Bar",
    icon: <Coffee size={32} />,
    desc: "Organic juice bar and recovery lounge to refuel your body with premium nutrients.",
    img: "https://images.unsplash.com/photo-1554284126-db45350c2d4f?q=80&w=2670&auto=format&fit=crop",
  },
  {
    title: "VR Training",
    icon: <Activity size={32} />,
    desc: "State-of-the-art virtual reality feedback stations for precise form correction.",
    img: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=2678&auto=format&fit=crop",
  },
];

export const MILESTONES = [
  {
    year: "2010",
    title: "Started Journey",
    desc: "Began training in classical dance forms.",
  },
  {
    year: "2015",
    title: "Zumba Certified",
    desc: "Became a master trainer for Zumba Intl.",
  },
  {
    year: "2018",
    title: "Founded RDF",
    desc: "Opened the first studio in the city heart.",
  },
  {
    year: "2023",
    title: "Best Fitness Influencer",
    desc: "Awarded by National Health Summit.",
  },
];

export const VIDEOS = [
  {
    id: "1",
    title: "Bollywood Blast",
    thumb:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: "2",
    title: "Hip Hop Cardio",
    thumb:
      "https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: "3",
    title: "Strength Flow",
    thumb:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2670&auto=format&fit=crop",
  },
];

export const REVIEWS_DATA = [
  {
    name: "Sarah J.",
    text: "The energy in this room is unmatched. Best hour of my day!",
  },
  {
    name: "Mike T.",
    text: "Mr. X pushes you to the limit but you smile through the pain.",
  },
  {
    name: "Priya K.",
    text: "Finally found a workout that doesn't feel like a chore.",
  },
];
