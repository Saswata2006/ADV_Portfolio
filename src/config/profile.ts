export type PracticeArea = {
  title: string;
  description: string;
};

export type Qualification = {
  label: string;
  value: string;
};

export const profile = {
  name: "Advocate Name",
  shortName: "AN",
  designation: "Advocate · Legal Professional",
  location: "City, State, India",
  heroStatement:
    "A considered, principled approach to legal practice, grounded in clarity, diligence, and professional integrity.",
  about: [
    "This section is reserved for a verified professional biography, areas of focus, and approach to legal practice.",
    "The advocate’s actual background, enrolment details, experience, and professional memberships will be added only after review and confirmation.",
  ],
  practiceAreas: [
    {
      title: "Practice Area One",
      description:
        "Placeholder for a verified description of the advocate’s legal practice.",
    },
    {
      title: "Practice Area Two",
      description:
        "Placeholder for a verified description of the advocate’s legal practice.",
    },
    {
      title: "Practice Area Three",
      description:
        "Placeholder for a verified description of the advocate’s legal practice.",
    },
    {
      title: "Practice Area Four",
      description:
        "Placeholder for a verified description of the advocate’s legal practice.",
    },
  ] satisfies PracticeArea[],
  qualifications: [
    {
      label: "Education",
      value: "Qualification details to be provided and verified",
    },
    {
      label: "Bar Enrolment",
      value: "Enrolment details to be provided and verified",
    },
    {
      label: "Professional Memberships",
      value: "Membership details to be provided and verified",
    },
  ] satisfies Qualification[],
  contact: {
    email: "email@example.com",
    phone: "+91 00000 00000",
    office: "Office address to be provided, India",
    hours: "Professional hours to be provided",
  },
  disclaimer: {
    title: "Legal disclaimer",
    paragraphs: [
      "This website is an initial prototype prepared for professional review. All names, practice areas, qualifications, contact details, and biographical information currently displayed are placeholders and must not be relied upon as verified information.",
      "The content on this website is for general informational purposes only. It does not constitute legal advice, advertising, solicitation, or the creation of an advocate–client relationship. Please seek independent professional advice for your specific circumstances.",
      "The final disclaimer and all professional content must be reviewed and approved by the advocate before publication, including for compliance with applicable Bar Council of India rules.",
    ],
  },
} as const;
