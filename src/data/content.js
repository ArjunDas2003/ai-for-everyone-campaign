import { Brain, Database, Wifi, Heart } from 'lucide-react';

export const PARTNER_DATA = {
  Knowledge: { title: "KNOWLEDGE PARTNER", icon: Brain, color: "bg-pink-500", content: [{ label: "Tech & Industry", text: "Contribute technical know-how, mentorship, and product demos." }, { label: "Education", text: "Design curriculum, lead workshops, and create learning materials." }] },
  Financial: { title: "FINANCIAL PARTNER", icon: Database, color: "bg-yellow-500", content: [{ label: "Program Funding", text: "Sponsor facilitator training, venue costs, and operations." }, { label: "Resources", text: "Fund learning materials, hardware, and kit distribution." }] },
  Media: { title: "MEDIA PARTNER", icon: Wifi, color: "bg-cyan-500", content: [{ label: "Amplify Reach", text: "Newspaper, TV, radio coverage, and social media partnerships." }, { label: "Stories", text: "Document the journey through videos, articles, and podcasts." }] },
  Community: { title: "COMMUNITY PARTNER", icon: Heart, color: "bg-green-500", content: [{ label: "Hosts", text: "Schools, libraries, NGOs providing space for learning." }, { label: "Volunteers", text: "Organize small learning circles in your neighborhood." }] }
};

export const ROLE_DATA = {
  KuttyMakers: { title: "KuttyMakers", age: "Ages 10-17", color: "cyan", why: "Children are already immersed in AI. A formal introduction guides their curiosity.", how: "Pattern recognition games, sorting exercises, AI storybooks.", tools: ["Scratch", "Teachable Machine", "Logic Games"] },
  YoungMakers: { title: "Young Makers", age: "College & Early Pros", color: "purple", why: "Tomorrow's essential skills are yet to be developed. Avoid becoming mere consumers.", how: "Hackathons, developing GenAI apps, contributing to Kerala-specific AI models.", tools: ["LLMs", "Generative AI", "Python", "Model Training"] },
  Friends: { title: "Friends of Movement", age: "Community & Elders", color: "green", why: "Elders face scams and fake news. AI literacy provides protection and awareness.", how: "Public discussions, identifying deepfakes, understanding privacy threats.", tools: ["Deepfake Detection", "Privacy Tools", "Learning Circles"] }
};

// ... keep existing PARTNER_DATA and ROLE_DATA ...

export const CHALLENGE_DATA = [
  { id: "ERR_01", title: "SKILL_GAP_CRITICAL", desc: "Students graduating without future-ready tech skills.", color: "red" },
  { id: "WRN_02", title: "WORKFORCE_AUTOMATION", desc: "AI replacing traditional roles. Freshers at risk.", color: "orange" },
  { id: "SEC_03", title: "DEEPFAKE_THREAT", desc: "Misinformation & scams targeting elders/communities.", color: "yellow" }
];

export const KERALA_GOALS = [
  { label: "TARGET_USERS", value: "1 LAKH", desc: "Learners in Phase 1" },
  { label: "MODE", value: "CREATOR", desc: "Not just consumers" },
  { label: "ACCESS", value: "PUBLIC", desc: "Knowledge as Public Good" }
];

export const ACTION_ITEMS = [
  { title: "HOST_NODE", desc: "Facilitate workshops or study circles.", icon: "map" },
  { title: "MENTOR_UNIT", desc: "Share expertise & guide learners.", icon: "user" },
  { title: "DEPLOY_KITS", desc: "Sponsor tools & learning resources.", icon: "box" },
  { title: "OPEN_PORTS", desc: "Invite your network to participate.", icon: "unlock" }
];