export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  anchor: string;
}

export const SERVICES: Service[] = [
  {
    id: "septic-tank-cleaning",
    title: "Septic Tank Cleaning",
    shortDescription: "Full residential and commercial septic tank cleaning with vacuum tanker.",
    anchor: "septic-tank-cleaning",
  },
  {
    id: "soak-pit-cleaning",
    title: "Soak Pit Cleaning",
    shortDescription: "Residential and commercial soak pit service and inspection.",
    anchor: "soak-pit-cleaning",
  },
  {
    id: "stp-maintenance",
    title: "STP Maintenance",
    shortDescription: "Apartment complex and commercial sewage treatment plant maintenance.",
    anchor: "stp-maintenance",
  },
  {
    id: "sewage-tank-cleaning",
    title: "Sewage Tank Cleaning",
    shortDescription: "Large-capacity sewage tank cleanup for apartments and institutions.",
    anchor: "sewage-tank-cleaning",
  },
  {
    id: "grease-trap-cleaning",
    title: "Grease Trap Cleaning",
    shortDescription: "FOG interception and trap cleaning for restaurants and hotels.",
    anchor: "grease-trap-cleaning",
  },
  {
    id: "drain-sewer-cleaning",
    title: "Drain & Sewer Cleaning",
    shortDescription: "Blocked drains and sewers cleared with jetting and vacuum extraction.",
    anchor: "drain-sewer",
  },
];
