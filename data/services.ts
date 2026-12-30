export interface Service {
  id: string;
  name: string;
  subName: string;
  price: string;
  description: string;
  folderPath: string;
  themeColor: string;
  gradient: string;
  glowColor: string;
  features: string[];
  stats: { label: string; val: string }[];
  section1: { title: string; subtitle: string };
  section2: { title: string; subtitle: string };
  section3: { title: string; subtitle: string };
  section4: { title: string; subtitle: string };
  detailsSection: { title: string; description: string; imageAlt: string };
  techSection: { title: string; description: string };
  buyNowSection: {
    price: string;
    unit: string;
    featuresIncluded: string[];
    deliveryPromise: string;
    supportPolicy: string;
  };
}

export const services: Service[] = [
  {
    id: "web-platform",
    name: "Web Platforms",
    subName: "Websites & apps on autopilot.",
    price: "₹99,000",
    description: "Next.js / React - Highly Optimized - CI/CD Automated Pipelines",
    folderPath: "/images/hub",
    themeColor: "#00F0FF",
    gradient: "linear-gradient(135deg, #001a1f 0%, #003a47 50%, #001a1f 100%)",
    glowColor: "rgba(0, 240, 255, 0.15)",
    features: ["Blazing Fast Next.js 14+", "Automated CI/CD Deployments", "Self-Updating Headless CMS"],
    stats: [
      { label: "Lighthouse Speed", val: "100/100" },
      { label: "Hosting Cost", val: "₹0/mo" },
      { label: "SEO Score", val: "100%" },
    ],
    section1: { title: "Automated Web.", subtitle: "Blazing fast platforms." },
    section2: { title: "Zero manual deployment.", subtitle: "Changes push automatically from your repository straight to global Edge servers." },
    section3: { title: "No server costs.", subtitle: "Serverless Edge hosting handles millions of users without crash worries." },
    section4: { title: "Designed to convert visitors.", subtitle: "Every pixel engineered for performance and conversion." },
    detailsSection: {
      title: "Edge-Powered Web",
      description: "We build custom Next.js platforms optimized for speed and automated deployments. Once set up, code changes, copy updates, and database backups are executed via automated pipelines. It's high-fidelity web design running on absolute autopilot.",
      imageAlt: "Web System details",
    },
    techSection: {
      title: "Modern Jamstack Architectures",
      description: "By decoupling your frontend and backend, we secure your site from DDoS attacks and eliminate server database lags. Your website loads instantly from CDN servers close to your customers.",
    },
    buyNowSection: {
      price: "₹99,000",
      unit: "per completed project",
      featuresIncluded: ["Static-Site Export", "Global CDN Setup", "CMS Training"],
      deliveryPromise: "Delivery in 14 business days. Insulated against hosting crashes.",
      supportPolicy: "30 days of post-launch automated monitoring and bug fixes.",
    },
  },
  {
    id: "ai-agents",
    name: "AI Chatbots",
    subName: "Smart agents that talk like humans.",
    price: "₹1,49,000",
    description: "LLM Powered - Custom RAG Pipelines - 24/7 Autopilot Support",
    folderPath: "/images/hub",
    themeColor: "#BD00FF",
    gradient: "linear-gradient(135deg, #0d001a 0%, #2a0050 50%, #0d001a 100%)",
    glowColor: "rgba(189, 0, 255, 0.15)",
    features: ["Custom RAG System", "WhatsApp / Slack / Web Integrations", "Autonomous Lead Generation"],
    stats: [
      { label: "AI Accuracy", val: "99.8%" },
      { label: "Languages", val: "100+" },
      { label: "Human Handoff", val: "<2s" },
    ],
    section1: { title: "AI Cognition.", subtitle: "Smart customer agents." },
    section2: { title: "Interfaced with your files.", subtitle: "Our agents securely read your internal documents to resolve issues instantly." },
    section3: { title: "Zero training required.", subtitle: "Integrate directly into WhatsApp, Slack, or website widgets without complex manual setups." },
    section4: { title: "Your tireless 24/7 employee.", subtitle: "Never sleeps, never asks for a raise." },
    detailsSection: {
      title: "AI Knowledge Base Integration",
      description: "Say goodbye to templated responses. Our LLM-powered chatbots understand context, intent, and tone. They retrieve data directly from your company knowledge base using Retrieval-Augmented Generation (RAG) to solve support issues and close sales.",
      imageAlt: "AI Chatbot Details",
    },
    techSection: {
      title: "Autonomous Flow Control",
      description: "If the AI detects a complex inquiry, it dynamically creates a ticket and routes the chat history to a live human in under two seconds.",
    },
    buyNowSection: {
      price: "₹1,49,000",
      unit: "per custom AI model",
      featuresIncluded: ["Database Embedding", "Custom Tone Configuration", "3 Channels Setup"],
      deliveryPromise: "Completed model ready for deployment in 21 days.",
      supportPolicy: "Monthly fine-tuning to update new data and optimize responses.",
    },
  },
  {
    id: "voice-agents",
    name: "Voice Agents",
    subName: "Phone bots that close deals.",
    price: "₹1,99,000",
    description: "Ultra-low Latency - Real-Time TTS - CRM Automations",
    folderPath: "/images/hub",
    themeColor: "#FF2E93",
    gradient: "linear-gradient(135deg, #1a0010 0%, #4a0028 50%, #1a0010 100%)",
    glowColor: "rgba(255, 46, 147, 0.15)",
    features: ["<500ms Speech Response", "Twilio & VoIP Integrations", "Natural Emotional Intonation"],
    stats: [
      { label: "Speech Latency", val: "<480ms" },
      { label: "Outbound Lead Sync", val: "100%" },
      { label: "Cost Reduction", val: "85%" },
    ],
    section1: { title: "Vocal Resonance.", subtitle: "Phone agents that deal." },
    section2: { title: "Ultra-low Latency Conversing.", subtitle: "Custom VoIP pipeline routes voice data in under 500ms to eliminate awkward pauses." },
    section3: { title: "Instant CRM database update.", subtitle: "When a call finishes, the bot automatically summarizes the discussion and logs notes." },
    section4: { title: "Call-center costs, solved.", subtitle: "One bot replaces an entire support team." },
    detailsSection: {
      title: "Human-Like Phone Automations",
      description: "Automate outbound follow-ups or manage high inbound support volumes. Blending ultra-low latency LLMs with realistic Text-to-Speech (TTS) models ensures voice bots speak with natural pauses, breaths, and proper vocal intonation.",
      imageAlt: "Voice Agent Details",
    },
    techSection: {
      title: "Direct API Pipeline",
      description: "Connect call transcripts to your HubSpot, Salesforce, or custom databases automatically, triggering workflows based on call outcomes.",
    },
    buyNowSection: {
      price: "₹1,99,000",
      unit: "per custom voice bot agent",
      featuresIncluded: ["VoIP Setup", "Call Transcript Automations", "Voicemail Detection"],
      deliveryPromise: "Outbound call bot fully operational in 30 days.",
      supportPolicy: "Continuous latency and voice quality testing updates.",
    },
  },
];
