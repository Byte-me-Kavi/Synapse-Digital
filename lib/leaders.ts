import type { Leader } from "@/components/about/LeaderNetwork";

/** Company leadership, in the order [CEO, CTO, CRO]. Used by /about and its structured data. */
export const LEADERS: [Leader, Leader, Leader] = [
  {
    name: "Hasindu Bandara",
    role: "Director & CEO",
    photo: "/leaders/avatar-hasindu-bandara.jpg",
    linkedin: "https://www.linkedin.com/in/hasindu-bandara-7a227a308/",
  },
  {
    name: "Kavisha Trishan",
    role: "Director & CTO",
    photo: "/leaders/avatar-kavisha-trishan.jpg",
    linkedin: "https://www.linkedin.com/in/kavisha-trishan-b07066269/",
    website: "https://kavishatrishan.me",
  },
  {
    name: "Sandun Kavindu",
    role: "Director & CRO",
    photo: "/leaders/avatar-sandun-kavindu.jpg",
    linkedin: "https://www.linkedin.com/in/kavindu-sandun/",
  },
];
