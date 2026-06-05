import { Home, Car, Utensils, Briefcase, type LucideIcon } from "lucide-react";

export const asset = (name: string) => `/assets/${name}`;

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "About Us", href: "#about" },
  { label: "Package", href: "#packages" },
  { label: "Destination", href: "#destinations" },
  { label: "Pages", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export interface Destination {
  city: string;
  title: string;
  count: string;
  image: string;
}

export const destinations: Destination[] = [
  {
    city: "Japan",
    title: "Imperial Tokyo",
    count: "05 Visited Place",
    image: asset("YDNrtbw8Y9vHvCasA9tdWyBpmCE.png"),
  },
  {
    city: "Canada",
    title: "Kananaskis Country",
    count: "03 Visited Place",
    image: asset("b5XocHDJfT3pr5l0yhoHXpGVc.png"),
  },
  {
    city: "Dubai",
    title: "Burj Khalifa",
    count: "02 Visited Place",
    image: asset("eNCgljoVsurIbK0vdiw6ZK71Yo.png"),
  },
];

export interface PackageItem {
  title: string;
  location: string;
  price: string;
  days: string;
  image: string;
}

export const packages: PackageItem[] = [
  {
    title: "The Sacred Valley",
    location: "Cusco, Peru",
    price: "$80 - $6k",
    days: "2 Days",
    image: asset("DfidFeXKFLoPkKq1CqqSPNw1X4.png"),
  },
  {
    title: "Petra & Wadi Rum",
    location: "Amman, Jordan",
    price: "$60 - $100",
    days: "5 Days",
    image: asset("MJEBxJypSSNbC52vYuiWwkMg.png"),
  },
];

export interface ActivityCard {
  title: string;
  copy: string;
  icon: LucideIcon;
}

export const activityCards: ActivityCard[] = [
  {
    title: "Exclusive Residences",
    copy: "Our accommodations are thoughtfully selected to combine remote beauty.",
    icon: Home,
  },
  {
    title: "Free Transportation",
    copy: "Enjoy seamless arrival and departure with our complimentary private transfer service.",
    icon: Car,
  },
  {
    title: "Chef-Curated Meals",
    copy: "Every journey includes thoughtfully curated meals, crafted to reflect the destination.",
    icon: Utensils,
  },
  {
    title: "Exceptional Packages",
    copy: "Our journeys are thoughtfully in structured to deliver exceptional experiences.",
    icon: Briefcase,
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "From Antarctica to the wild, quiet trails of Viatour--everything was perfectly handled. Cozy cabins, great meals, and zero stress. Simply perfect.",
    name: "Veres Panna",
    role: "Founder & Lead Guide",
    image: asset("uRCH3O07kYvzK1H0m9afgQ7dM.png"),
  },
  {
    quote:
      "Patagonia was unreal. Viatour planned it perfectly--glaciers by day, boutique stays and local wine by night. Could not ask for more.",
    name: "Marcus Chen",
    role: "Architect & World Traveler",
    image: asset("gZoz2mr5VNFO32ftc8uQELC1HHg.png"),
  },
  {
    quote:
      "Traveling with three kids was easy with Viatour's patient, expert support. We stayed comfortable, the kids stayed engaged, and the memories are priceless.",
    name: "The Thompson Family",
    role: "Annual Explorers",
    image: asset("xDU4KDwjNt0UEhy51ZqIwP5ksM.jpg"),
  },
];

export interface BlogItem {
  tag: string;
  title: string;
  image: string;
}

export const blogs: BlogItem[] = [
  {
    tag: "Journey",
    title: "Sophisticated Journeys Through Wild Terrains For Explorers",
    image: asset("Ealei3Kg9czPDCg7haZ7gUwmr8.jpg"),
  },
  {
    tag: "Traveling",
    title: "Exclusive Getaways For Passionate Modern Adventurers",
    image: asset("7IVvNzC0e8sfUeYeFRyorD0cayE.jpg"),
  },
  {
    tag: "Destinations",
    title: "Discover Elegance in Every Destination you Explore",
    image: asset("Z06aCztjbtbU1ENGVj72Ua6610.jpg"),
  },
];
