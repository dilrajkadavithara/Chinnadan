export interface ServiceArea {
  slug: string;
  name: string;
  description: string;
  contentSection: string;
}

export const SERVICE_AREAS: ServiceArea[] = [
  {
    slug: "vyttila",
    name: "Vyttila",
    description: "Septic cleaning with fast response across Vyttila and NH 66 Bypass area.",
    contentSection: "Service Area 1: Vyttila",
  },
  {
    slug: "maradu",
    name: "Maradu",
    description: "Professional septage services for residential and commercial Maradu.",
    contentSection: "Service Area 2: Maradu",
  },
  {
    slug: "thrippunithura",
    name: "Thrippunithura",
    description: "Licensed septic tank cleaning across the historic town of Thrippunithura.",
    contentSection: "Service Area 3: Thrippunithura",
  },
  {
    slug: "udayamperoor",
    name: "Udayamperoor",
    description: "24-hour septic services serving Udayamperoor and surrounding localities.",
    contentSection: "Service Area 4: Udayamperoor",
  },
  {
    slug: "mulanthuruthy",
    name: "Mulanthuruthy",
    description: "Reliable septic tank and soak pit cleaning in Mulanthuruthy.",
    contentSection: "Service Area 5: Mulanthuruthy",
  },
  {
    slug: "chottanikkara",
    name: "Chottanikkara",
    description: "Licensed septage management for homes and businesses in Chottanikkara.",
    contentSection: "Service Area 6: Chottanikkara",
  },
  {
    slug: "kakkanad",
    name: "Kakkanad",
    description: "Septic tank and STP maintenance for apartments and homes in Kakkanad.",
    contentSection: "Service Area 7: Kakkanad",
  },
];
