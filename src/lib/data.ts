/* ============================================================
   She Shine — Prototype mock data
   ============================================================ */

export type Mentor = {
  id: string;
  name: string;
  title: string;
  company: string;
  department: string;
  expertise: string[];
  experience: number;
  philosophy: string;
  capacity: number;
  taken: number;
  available: boolean;
  matchScore: number;
  competencyMatch: number;
  rating: number;
};

export const mentors: Mentor[] = [
  {
    id: "m1",
    name: "Dr. Aanya Mehra",
    title: "VP, Engineering",
    company: "Northstar Tech",
    department: "Technology",
    expertise: ["Leadership", "Scaling Teams", "Product Strategy"],
    experience: 18,
    philosophy: "Lead with clarity, listen with intent, and grow people before products.",
    capacity: 3,
    taken: 1,
    available: true,
    matchScore: 96,
    competencyMatch: 92,
    rating: 4.9,
  },
  {
    id: "m2",
    name: "Priya Nair",
    title: "Chief Marketing Officer",
    company: "Lumen Brands",
    department: "Marketing",
    expertise: ["Brand Strategy", "Storytelling", "Executive Presence"],
    experience: 15,
    philosophy: "Your voice is your edge — refine it, then amplify it without apology.",
    capacity: 2,
    taken: 0,
    available: true,
    matchScore: 91,
    competencyMatch: 88,
    rating: 4.8,
  },
  {
    id: "m3",
    name: "Sara Khan",
    title: "Director, Finance",
    company: "Meridian Capital",
    department: "Finance",
    expertise: ["Financial Leadership", "Negotiation", "Strategy"],
    experience: 13,
    philosophy: "Numbers tell the story; leadership decides which story matters.",
    capacity: 3,
    taken: 2,
    available: true,
    matchScore: 88,
    competencyMatch: 84,
    rating: 4.7,
  },
  {
    id: "m4",
    name: "Leïla Haddad",
    title: "Head of Product",
    company: "Northstar Tech",
    department: "Product",
    expertise: ["Product Vision", "User Research", "Mentoring"],
    experience: 11,
    philosophy: "Build for the woman who comes after you, not just the user in front of you.",
    capacity: 2,
    taken: 2,
    available: false,
    matchScore: 85,
    competencyMatch: 90,
    rating: 4.9,
  },
  {
    id: "m5",
    name: "Grace Okoro",
    title: "Senior Director, Operations",
    company: "Veritas Health",
    department: "Operations",
    expertise: ["Operational Excellence", "Change Mgmt", "Resilience"],
    experience: 16,
    philosophy: "Calm is a strategy. Steady leaders build unshakeable teams.",
    capacity: 4,
    taken: 1,
    available: true,
    matchScore: 83,
    competencyMatch: 79,
    rating: 4.6,
  },
  {
    id: "m6",
    name: "Hana Sato",
    title: "VP, Design",
    company: "Lumen Brands",
    department: "Design",
    expertise: ["Design Leadership", "Craft", "Confidence"],
    experience: 12,
    philosophy: "Taste is trainable. Confidence is contagious. Practise both daily.",
    capacity: 2,
    taken: 1,
    available: true,
    matchScore: 80,
    competencyMatch: 86,
    rating: 4.8,
  },
];

export const featuredMentors = mentors.slice(0, 4);

export type Mentee = {
  id: string;
  name: string;
  title: string;
  goal: string;
  competencyMatch: number;
  function: string;
};

export const menteePool: Mentee[] = [
  { id: "e1", name: "Ria Sharma", title: "Software Engineer II", goal: "Step into a tech-lead role", competencyMatch: 92, function: "Technology" },
  { id: "e2", name: "Maya Iyer", title: "Marketing Associate", goal: "Build executive presence", competencyMatch: 88, function: "Marketing" },
  { id: "e3", name: "Zoya Ahmed", title: "Financial Analyst", goal: "Lead a finance pod", competencyMatch: 84, function: "Finance" },
  { id: "e4", name: "Nora Williams", title: "Associate PM", goal: "Own a product line", competencyMatch: 90, function: "Product" },
  { id: "e5", name: "Tara Verma", title: "Ops Specialist", goal: "Drive a transformation program", competencyMatch: 79, function: "Operations" },
];

export type Session = {
  month: number;
  title: string;
  theme: string;
  status: "completed" | "active" | "upcoming";
  date: string;
  summary: string;
};

export const sessions: Session[] = [
  { month: 1, title: "Introduction & Goal Setting", theme: "Foundation", status: "completed", date: "Jan 14", summary: "Kicked off the journey, aligned on SMART goals and working cadence." },
  { month: 2, title: "Development Session", theme: "Skill Building", status: "completed", date: "Feb 11", summary: "Worked through executive communication and stakeholder mapping." },
  { month: 3, title: "Mid Review", theme: "Reflection", status: "active", date: "Mar 18", summary: "Reviewing progress against goals and recalibrating focus areas." },
  { month: 4, title: "Coaching Deep-Dive", theme: "Leadership", status: "upcoming", date: "Apr 15", summary: "Situational leadership scenarios and decision-making frameworks." },
  { month: 5, title: "Assessment", theme: "Measurement", status: "upcoming", date: "May 13", summary: "360 competency assessment and growth analytics review." },
  { month: 6, title: "Closure & Celebration", theme: "Graduation", status: "upcoming", date: "Jun 17", summary: "Journey retrospective, certification, and next-chapter planning." },
];

export type SmartGoal = {
  title: string;
  progress: number;
  due: string;
  status: "On track" | "Ahead" | "At risk";
};

export const smartGoals: SmartGoal[] = [
  { title: "Lead a cross-functional initiative", progress: 75, due: "May", status: "On track" },
  { title: "Present to senior leadership 3×", progress: 66, due: "Apr", status: "On track" },
  { title: "Mentor two junior teammates", progress: 90, due: "Mar", status: "Ahead" },
  { title: "Complete leadership certification", progress: 40, due: "Jun", status: "At risk" },
];

export const competencies = [
  { name: "Strategic Thinking", before: 48, now: 78 },
  { name: "Executive Presence", before: 40, now: 72 },
  { name: "Decision Making", before: 55, now: 81 },
  { name: "Influence & Negotiation", before: 38, now: 66 },
  { name: "Team Leadership", before: 52, now: 84 },
  { name: "Resilience", before: 60, now: 88 },
];

export type Metric = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  delta: number;
  hint: string;
};

export const adminMetrics: Metric[] = [
  { label: "Active Mentors", value: 142, delta: 12, hint: "vs last cohort" },
  { label: "Active Mentees", value: 318, delta: 23, hint: "vs last cohort" },
  { label: "Pairing Success", value: 94, suffix: "%", delta: 4, hint: "matched & retained" },
  { label: "Session Completion", value: 88, suffix: "%", delta: 6, hint: "of scheduled sessions" },
  { label: "Satisfaction", value: 4.8, decimals: 1, suffix: "/5", delta: 2, hint: "avg program NPS" },
  { label: "Competency Growth", value: 37, suffix: "%", delta: 9, hint: "avg uplift" },
];

export const monthlyEngagement = [
  { m: "Jan", sessions: 62, satisfaction: 4.4 },
  { m: "Feb", sessions: 88, satisfaction: 4.5 },
  { m: "Mar", sessions: 121, satisfaction: 4.6 },
  { m: "Apr", sessions: 134, satisfaction: 4.7 },
  { m: "May", sessions: 156, satisfaction: 4.8 },
  { m: "Jun", sessions: 178, satisfaction: 4.8 },
];

export const funcDiversity = [
  { name: "Technology", value: 34, color: "#7d3c98" },
  { name: "Marketing", value: 22, color: "#9b59b6" },
  { name: "Finance", value: 18, color: "#d99a82" },
  { name: "Product", value: 14, color: "#d4af37" },
  { name: "Operations", value: 12, color: "#d7bde2" },
];

export const testimonials = [
  {
    quote:
      "She Shine gave me a mentor who saw the leader in me before I did. Eight months later I was promoted to Director.",
    name: "Anika Reddy",
    role: "Director, Engineering",
  },
  {
    quote:
      "The structured journey made all the difference — every session had purpose, and the growth analytics kept me honest.",
    name: "Fatima Noor",
    role: "Senior Product Manager",
  },
  {
    quote:
      "As a mentor, I finally had the tools and timeline to make my guidance count. Watching my mentee shine was everything.",
    name: "Dr. Aanya Mehra",
    role: "VP, Engineering",
  },
];

export const faqs = [
  {
    q: "Who can join She Shine?",
    a: "She Shine is a women-only mentorship ecosystem open to aspiring women professionals (mentees) and experienced women leaders (mentors) within partner organizations.",
  },
  {
    q: "How are mentors and mentees matched?",
    a: "Our Smart Matching engine scores compatibility across competencies, goals, function diversity, mentor capacity and availability — then HR refines the final pairings.",
  },
  {
    q: "How long is the program?",
    a: "A full journey runs six months, with structured monthly sessions from introduction through to a celebrated closure and certification.",
  },
  {
    q: "What is the time commitment for mentors?",
    a: "Most mentors commit 2–3 hours a month across structured sessions, async check-ins and reflections. You choose your capacity during onboarding.",
  },
  {
    q: "Is my data and progress private?",
    a: "Yes. Reflections and notes are private to each pairing; HR sees only aggregate program analytics needed to support your success.",
  },
];

export const benefits = [
  { title: "Structured Growth", desc: "A six-month journey with clear milestones, SMART goals and measurable competency gains." },
  { title: "Leadership Access", desc: "Direct guidance from women who've navigated the path you're on — no gatekeeping." },
  { title: "Smart Matching", desc: "AI-assisted pairing on goals, competencies and function diversity, refined by your HR team." },
  { title: "Living Portfolio", desc: "Reflections, tasks and documents captured in one elegant, shareable timeline." },
  { title: "Growth Analytics", desc: "Beautiful dashboards that turn progress into proof — for you and your organization." },
  { title: "Celebrated Closure", desc: "Graduate with a digital certificate, achievement badges and a clear next chapter." },
];
