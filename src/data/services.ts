// Ghostwriting offer for shadoWritesX. Proof figures are the supplied account and client reports.
export const SITE = {
  name: "shadoWritesX",
  tagline: "Ghostwriting for founders who want the right people reading",
  description:
    "Harish writes your X account in your voice. Profile, posts, replies, and a cadence aimed at the readers who can use what you build.",
  bookingUrl: "https://calendly.com/xharish52/30min",
  email: "xharish52@gmail.com",
  linkedin: "https://www.linkedin.com/in/mdharish84/",
} as const;

export const AUTHOR = {
  name: "Harish",
  handle: "Harish_521",
  url: "https://x.com/Harish_521",
  role: "Developer and ghostwriter",
  followers: "12,700+",
  followersLive: "12,711",
  followersAsOf: "24 Dec 2026",
} as const;

export const PROOF = {
  audienceFrom: "90% Indian",
  audienceTo: "23% US",
  octoberRevenue: "$2,392",
  octoberRevenueMonth: "Oct 2026",
  impressionsYear: "25.5M",
  impressionsFifteenMonths: "27M",
  profileVisitsYear: "135.9K",
  bookmarksYear: "91.8K",
  analyticsImage: "/proof/harish-1y-analytics.png",
  analyticsImageAlt:
    "Harish's X Analytics for one year: 25.5M impressions, 135.9K profile visits, and 91.8K bookmarks.",
} as const;

export type CaseStudyStat = {
  label: string;
  value: string;
  note: string;
};

export type CaseStudy = {
  id: string;
  identity: string;
  summary: string;
  period: string;
  detail: string;
  stats: readonly CaseStudyStat[];
  highlights?: readonly string[];
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
};

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    id: "founder-01",
    identity: "Client 01 · Founder account · Identity kept private",
    summary: "1,393 to 3,258 followers in two months.",
    period: "15 Oct – 13 Dec 2026",
    detail:
      "The account had been dormant at about 50 impressions a day. Over two months it grew 134%, with 447.8K public views across 39 original and quote posts and 693 replies.",
    stats: [
      { label: "Followers", value: "3,258", note: "from 1,393 · ↑ 134%" },
      { label: "Public views", value: "447.8K", note: "39 posts and 693 replies" },
      { label: "Month 1 impressions", value: "357.4K", note: "↑ 11,663%" },
      { label: "Month 1 new follows", value: "2K", note: "↑ 11,535%" },
    ],
    highlights: [
      "Month 1 analytics, 15 Oct – 14 Nov 2026: 11.8% engagement rate and 8.9K profile visits (↑ 29,513%).",
      "Best post: 152,370 views, 991 likes, and 1,112 bookmarks.",
      "Best reply: 49,105 views and 618 likes.",
    ],
    image: {
      src: "/proof/founder-breakout-analytics.jpg",
      alt: "Founder account X Analytics breakout: 259.3K impressions, 13.7% engagement rate, 7.9K profile visits, and 1.7K new follows.",
      caption:
        "A later breakout window on the same account: 259.3K impressions (↑ 10,097%), 13.7% engagement rate, 7.9K profile visits, and 1.7K new follows. These figures are a separate snapshot from the Month 1 export above.",
    },
  },
  {
    id: "web3-02",
    identity: "Client 02 · Web3 founder · Identity kept private",
    summary: "400 to 2,100 followers in 20 days.",
    period: "1 – 20 Nov 2025",
    detail:
      "The account was essentially dormant before 30 Oct 2025. Follower growth below covers the 20-day engagement. The analytics cards use the 30-day window that covers that work.",
    stats: [
      { label: "Followers", value: "2,100", note: "from 400 in 20 days" },
      { label: "Impressions", value: "504.9K", note: "↑ 5K% · 30-day window" },
      { label: "Engagement rate", value: "5.8%", note: "29.4K engagements" },
      { label: "Profile visits", value: "7.6K", note: "↑ 10K% · 3.9K bookmarks" },
    ],
    highlights: [
      "Top post: 298K views, 5.5K likes, 2.8K bookmarks, and 335 new followers.",
      "Next post: 132K views, 1.7K likes, and 136 new followers.",
      "Another post: 93K views, 1.3K likes, and 8.9% engagement rate.",
    ],
    image: {
      src: "/proof/web3-analytics.jpg",
      alt: "Web3 founder X Analytics: impressions flat before 30 October, then 642.2K impressions, 9K profile visits, and 4.8K bookmarks.",
      caption:
        "Wider analytics screenshot for the same account: impressions stay flat before 30 October, then 642.2K impressions (↑ 18K%), 9K profile visits, and 4.8K bookmarks. The 30-day cards above use the narrower reported window.",
    },
  },
  {
    id: "scratch-03",
    identity: "Client 03 · Built from scratch · Identity kept private",
    summary: "0 to 356 followers in 30 days.",
    period: "30-day build",
    detail:
      "A client account started at zero followers and reached 356 in 30 days.",
    stats: [
      { label: "Starting followers", value: "0", note: "built from scratch" },
      { label: "Followers after 30 days", value: "356", note: "reported result" },
      { label: "Window", value: "30 days", note: "from a standing start" },
    ],
  },
  {
    id: "agency-04",
    identity: "Client 04 · Ad-account agency · Identity kept private",
    summary: "33 high-intent e-commerce leads in two weeks.",
    period: "6 – 19 Nov 2026",
    detail:
      "A two-week X lead-gen and content campaign. The work found and contacted 33 high-intent e-commerce leads.",
    stats: [
      { label: "Leads contacted", value: "33", note: "high-intent e-commerce" },
      { label: "Targeted replies", value: "60", note: "48 lead replies and follow-ups" },
      { label: "Visibility replies", value: "12", note: "included in the 60" },
      { label: "Brand posts", value: "11", note: "same two-week window" },
    ],
  },
];

export const SERVICES = [
  {
    number: "01",
    title: "Posts in your voice",
    body: "I turn what you built, decided, or learned into posts that sound like you. You review every draft before it goes out.",
    includes: ["Proof from your work", "A point of view you actually hold", "A question your readers can answer"],
  },
  {
    number: "02",
    title: "A profile people understand",
    body: "Bio, pinned post, and the first impression. A new visitor should know what you do and why it is worth a follow.",
    includes: ["Bio and pinned post", "Positioning from your experience", "A clearer first impression"],
  },
  {
    number: "03",
    title: "Replies that reach the room",
    body: "I look for conversations your intended readers are already in, then draft replies that are worth adding.",
    includes: ["Relevant conversations", "Replies in your voice", "A schedule you can keep"],
  },
  {
    number: "04",
    title: "A weekly look at what worked",
    body: "We review who responded and which posts started useful conversations, then choose what to repeat.",
    includes: ["What to repeat", "What to change", "One next experiment"],
  },
] as const;

export const PROCESS = [
  {
    title: "Discovery",
    body: "A call about your work, your voice, and the readers you want. I need the real material, not a persona.",
  },
  {
    title: "Voice",
    body: "I study how you already write and talk, then draft a positioning line we can use in the profile and the posts.",
  },
  {
    title: "Drafts",
    body: "You get posts and profile copy to mark up. Nothing publishes until you approve it.",
  },
  {
    title: "Cadence",
    body: "We publish, join conversations, and review the week so the account keeps moving.",
  },
] as const;

export const FOR = [
  "You are building something and want the right readers, users, or clients to find it.",
  "You have work worth talking about and do not have time to write the account yourself.",
  "You want the posts to sound like you, and you will review them.",
  "You are building outside the US and want US readers in the conversation.",
] as const;

export const FAQ = [
  {
    id: "process",
    question: "How does the ghostwriting work?",
    answer:
      "We start with a call about your work and the readers you want. I draft the profile and posts in your voice. You review every piece before it publishes. Then we keep a cadence and look at what actually got a response.",
  },
  {
    id: "voice",
    question: "Will it sound like me?",
    answer:
      "That is the job. I write from how you already talk about your work, and you edit anything that does not. If a line would not come out of your mouth, it does not go out.",
  },
  {
    id: "confidential",
    question: "Is the work confidential?",
    answer:
      "Yes. The account stays yours. I do not announce that I write it, and the client accounts shown on this page stay unnamed.",
  },
  {
    id: "what",
    question: "What do you actually write?",
    answer:
      "The X account: profile, posts, and replies. The work is for founders and builders who want a specific audience, especially US readers, to understand what they are building.",
  },
  {
    id: "results",
    question: "What results should I expect?",
    answer:
      "The numbers on this page are from my own account and from client accounts, for the periods shown. They are not a promise. Your niche, starting point, and how often we publish will change the outcome. I do not guarantee a follower count or revenue.",
  },
  {
    id: "start",
    question: "How do we start?",
    answer:
      "Book a 30-minute call. We will look at your account, who you want reading, and whether I am the right person to write it.",
  },
] as const;
