import { MapLocation } from "@/types/dashboard";

export const indonesiaLocations: MapLocation[] = [
  {
    id: "jakarta",
    name: "Jakarta",
    coordinates: [106.8456, -6.2088],
    type: "mfb",
    description: "MFB Cohort Hub - Capital City"
  },
  {
    id: "bali",
    name: "Bali",
    coordinates: [115.1889, -8.4095],
    type: "meetup",
    description: "Monthly Bitcoin Meetup"
  },
  {
    id: "surabaya",
    name: "Surabaya",
    coordinates: [112.7508, -7.2575],
    type: "mfb",
    description: "East Java MFB Center"
  },
  {
    id: "bandung",
    name: "Bandung",
    coordinates: [107.6191, -6.9175],
    type: "mfb",
    description: "MFB Cohort Location"
  },
  {
    id: "yogyakarta",
    name: "Yogyakarta",
    coordinates: [110.3695, -7.7956],
    type: "meetup",
    description: "Monthly Bitcoin Meetup"
  },
  {
    id: "makassar",
    name: "Makassar",
    coordinates: [119.4327, -5.1477],
    type: "meetup",
    description: "Sulawesi Meetup"
  },
  {
    id: "medan",
    name: "Medan",
    coordinates: [98.6722, 3.5952],
    type: "meetup",
    description: "North Sumatra Meetup"
  },
  {
    id: "semarang",
    name: "Semarang",
    coordinates: [110.4203, -6.9666],
    type: "meetup",
    description: "Central Java Meetup"
  }
];

export const mfbCohortLocations: MapLocation[] = [
  {
    id: "bali-mfb",
    name: "Bali",
    coordinates: [115.1889, -8.4095],
    type: "cohort",
    description: "MFB Cohort Location"
  },
  {
    id: "jakarta-mfb",
    name: "Jakarta",
    coordinates: [106.8456, -6.2088],
    type: "cohort",
    description: "MFB Cohort Location"
  },
  {
    id: "bandung-mfb",
    name: "Bandung",
    coordinates: [107.6191, -6.9175],
    type: "cohort",
    description: "MFB Cohort Location"
  },
  {
    id: "surabaya-mfb",
    name: "Surabaya",
    coordinates: [112.7508, -7.2575],
    type: "cohort",
    description: "MFB Cohort Location"
  },
  {
    id: "online",
    name: "Online",
    coordinates: [118, -2],
    type: "cohort",
    description: "Online MFB Cohorts"
  }
];
