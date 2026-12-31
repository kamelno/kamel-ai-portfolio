/**
 * Education, certificates and activities. Only verified entries belong here.
 * To add a certificate, copy an object in `certifications` and fill every field.
 */

export const education = [
  {
    institution: "Galala University",
    faculty: "Faculty of Engineering",
    degree: "Bachelor of Engineering, Artificial Intelligence",
    period: "2024 to present",
    status: "Second year",
    coursework: [
      "Object-Oriented Programming",
      "Data Structures",
      "Algorithms",
      "Introduction to AI",
      "Programming with Python",
    ],
  },
] as const;

export interface Certification {
  name: string;
  issuer: string;
  platform?: string;
  date: string; // human readable, e.g. "January 2026"
  verifyUrl?: string;
}

export const certifications: Certification[] = [
  {
    name: "Python Data Representations",
    issuer: "Rice University",
    platform: "Coursera",
    date: "January 2026",
    verifyUrl: "https://www.coursera.org/verify/6DHPA5PZRGS5",
  },
];

export const activities = [
  {
    title: "Team leader, e-commerce software project",
    context: "Galala University, team of 10",
    detail:
      "Led a ten-person student team building an e-commerce system in Python with OOP. Split the work into modules, assigned tasks and followed up on progress.",
  },
  {
    title: "Participant, Earth Day competition",
    context: "Organized by Galala University",
    detail: "Prepared and presented an analysis of an environmental problem and possible solutions.",
  },
] as const;
