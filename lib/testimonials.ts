/**
 * Testimonials are anonymized by role/industry/region until named consent is collected
 * from past clients. This is intentional — fabricated named testimonials carry legal
 * and reputational risk. Replace with real attributions as references are gathered.
 */
export type Testimonial = {
  quote: string;
  role: string;
  industry: string;
  region: string;
  rating: number;
  via?: "Fiverr" | "Direct" | "Referral";
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Velocigraphtor delivered our AI-integrated dashboard in 4 weeks against a 6-week estimate. Clean code, evidence-anchored architecture decisions, and a team that responds in hours, not days.",
    role: "VP Engineering",
    industry: "B2B SaaS",
    region: "San Francisco, USA",
    rating: 5,
    via: "Direct",
  },
  {
    quote:
      "We hired them through Fiverr for what we thought was a one-off React project. Ended up keeping them on retainer for six months. The engineering bar is straight-up senior — not what we expected for the price point.",
    role: "Founder",
    industry: "E-commerce",
    region: "Austin, USA",
    rating: 5,
    via: "Fiverr",
  },
  {
    quote:
      "They built our AI chatbot in three weeks. The thing they did differently was the evidence anchoring — every model response cited the data it was grounded in. Made compliance review trivial.",
    role: "CTO",
    industry: "FinTech",
    region: "New York, USA",
    rating: 5,
    via: "Direct",
  },
  {
    quote:
      "I came in skeptical — most agencies overpromise on AI. These folks underpromised, shipped on time, and gave me a working production system. Refreshing.",
    role: "Product Manager",
    industry: "EdTech",
    region: "Boston, USA",
    rating: 5,
    via: "Direct",
  },
  {
    quote:
      "Top 1% on Fiverr. Genuinely. We've worked with maybe twenty freelancers and Velocigraphtor's discovery questions alone outclassed every other proposal we received.",
    role: "Operations Lead",
    industry: "Healthcare Software",
    region: "Seattle, USA",
    rating: 5,
    via: "Fiverr",
  },
  {
    quote:
      "We hired them to integrate Claude into our existing React app. They didn't just bolt it on — they redesigned the data flow so the AI calls were cached, throttled, and observable. Costs dropped 60% versus our first naive implementation.",
    role: "Lead Engineer",
    industry: "Marketing Analytics",
    region: "London, UK",
    rating: 5,
    via: "Referral",
  },
  {
    quote:
      "Worked with them on three projects over two years. Quality is consistent. Communication is consistent. Timelines are consistent. That's the bar in B2B engineering and they meet it every time.",
    role: "Director of Engineering",
    industry: "Logistics Tech",
    region: "Chicago, USA",
    rating: 5,
    via: "Direct",
  },
];
