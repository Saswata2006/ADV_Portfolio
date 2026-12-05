export type ProfessionalProfile = {
  portraits: {
    hero: { src: string; width: number; height: number; alt: string };
    profile: { src: string; width: number; height: number; alt: string };
    professional: { src: string; width: number; height: number; alt: string };
  };
  identity: {
    name: string;
    designation: string;
    location: string;
    languages: readonly string[];
  };
  biography: string;
  academic: {
    degree: string;
    duration: string;
    period: string;
    university: string;
    college: string;
  };
  enrolment: { council: string; number: string; date: string };
  membership: { association: string; primaryCourt: string };
  practiceAreas: readonly string[];
  contact: { email: string; phone: string; chamber: string };
  disclaimer: { title: string; paragraphs: readonly string[] };
};

export const profile = {
  portraits: {
    hero: {
      src: "/images/hero-portrait.webp",
      width: 1086,
      height: 1448,
      alt: "Parichay Patra seated in advocate attire in front of bookshelves",
    },
    profile: {
      src: "/images/profile-portrait.webp",
      width: 1086,
      height: 1448,
      alt: "Studio portrait of Parichay Patra in advocate attire",
    },
    professional: {
      src: "/images/professional-portrait.webp",
      width: 1086,
      height: 1448,
      alt: "Parichay Patra standing in black advocate attire in front of bookshelves",
    },
  },
  identity: {
    name: "Parichay Patra",
    designation: "Advocate",
    location: "Khatra, Bankura, West Bengal",
    languages: ["Bengali", "English", "Hindi", "Sanskrit"],
  },
  biography:
    "Parichay Patra is an advocate practising in Khatra, Bankura, West Bengal, with areas of practice in civil and criminal law. He completed his five-year B.A. LL.B. (Honours) programme at the Durgapur Institute of Legal Studies under Kazi Nazrul University, Asansol, during 2015–2020. He enrolled with the Bar Council of West Bengal on 19 February 2021 and is a member of the Khatra Advocates’ Bar Association.",
  academic: {
    degree: "B.A. LL.B. (Honours)",
    duration: "Five years",
    period: "2015–2020",
    university: "Kazi Nazrul University, Asansol",
    college: "Durgapur Institute of Legal Studies",
  },
  enrolment: {
    council: "Bar Council of West Bengal",
    number: "F/374/194/2021",
    date: "19 February 2021",
  },
  membership: {
    association: "Khatra Advocates’ Bar Association",
    primaryCourt: "Khatra Subdivisional Court, Bankura",
  },
  practiceAreas: ["Civil Law", "Criminal Law"],
  contact: {
    email: "Patraparichay5@gmail.com",
    phone: "+91 9434876100",
    chamber: "Seresta at Khatra Court, Khatra, Bankura, West Bengal, India",
  },
  disclaimer: {
    title: "Legal disclaimer",
    paragraphs: [
      "This website is a local prototype prepared for professional review. The professional biography is a draft based on information supplied by the advocate and remains subject to client review and publication approval.",
      "The content is for general information only and does not constitute legal advice or create an advocate–client relationship. Viewing this website does not substitute for advice about a specific matter.",
      "The content and disclaimer require review for applicable Bar Council of India rules, including Rule 36, and client authorization before publication. No regulatory approval is claimed.",
    ],
  },
} satisfies ProfessionalProfile;
