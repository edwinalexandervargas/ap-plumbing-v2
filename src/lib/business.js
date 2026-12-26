// One place for every business detail — update here, the whole site updates.
export const business = {
  name: "AP Plumbing & Rooter",
  owner: "Angel Perez",
  phoneDisplay: "(323) 239-7204",
  phoneHref: "tel:3232397204",
  instagramUrl: "https://www.instagram.com/applumbingrooter",
  email: "applumbingrooter@gmail.com",
  license: "1087944",
  serviceArea: "Los Angeles & San Gabriel Valley",
  serviceAreaShort: "LA & SGV",
  payments: ["Credit cards", "Zelle", "Checks"],
  badges: ["Licensed & Insured", "24/7 Emergency", "Free Quotes"],
  // Same cities as Angel's Google Business Profile service area
  cities: [
    "Covina",
    "Glendora",
    "San Dimas",
    "La Verne",
    "Claremont",
    "Pomona",
    "Hacienda Heights",
    "Monrovia",
    "Duarte",
    "Arcadia",
  ],
};

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const aboutParagraphs = [
  "Hi, I'm Angel Perez, the owner and operator of AP Plumbing & Rooter. I've been passionate about plumbing since I was 18 years old, and have spent years mastering my craft to provide the best service possible to my customers.",
  "At AP Plumbing & Rooter, I believe in honest, reliable, and affordable service. Whether it's a small leak or a major repair, I treat every job with the same dedication and attention to detail.",
];

// featured: the card stretches to fill the last row
export const services = [
  {
    title: "Drain Cleaning",
    description:
      "We clear all types of drain blockages using professional equipment to restore proper flow and prevent future buildup.",
  },
  {
    title: "Camera Inspections",
    description:
      "Using state-of-the-art camera technology we inspect your pipes to identify blockages, cracks, and other issues without digging.",
  },
  {
    title: "Water Heaters",
    description:
      "We install, repair, and replace all types of water heaters to ensure you always have reliable hot water.",
  },
  {
    title: "Fixtures",
    description:
      "From faucets to toilets we install and repair all types of plumbing fixtures to keep your home running smoothly.",
  },
  {
    title: "Water Repairs",
    description:
      "We quickly diagnose and repair all types of water leaks and pipe damage to prevent costly water damage.",
  },
  {
    title: "Drain Repairs",
    description:
      "We repair damaged and deteriorating drains using the latest techniques to restore proper drainage.",
  },
  {
    title: "Gas Repairs",
    description:
      "We safely repair and install gas lines ensuring your home's gas system is secure and up to code.",
    featured: true,
  },
];
