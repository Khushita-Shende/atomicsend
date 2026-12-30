export interface AutomationItem {
  name: string;
  icon: string;
}

export interface Niche {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  themeColor: string;
  gradient: string;
  glowColor: string;
  bgIcon: string;
  automations: AutomationItem[];
}

export const niches: Niche[] = [
  {
    id: "ecommerce",
    number: "01",
    title: "E-commerce",
    subtitle: "Turn your store into a fully automated revenue machine.",
    themeColor: "#00F0FF",
    gradient: "linear-gradient(135deg, #001a1f 0%, #003a47 100%)",
    glowColor: "rgba(0, 240, 255, 0.12)",
    bgIcon: "🛒",
    automations: [
      { name: "SEO Content Automation", icon: "🔍" },
      { name: "Meta Ad Automation", icon: "📢" },
      { name: "Marketing Automation", icon: "📣" },
      { name: "Marketing Reporting", icon: "📊" },
      { name: "Newsletter Automation", icon: "📧" },
      { name: "AI Customer Support Chatbot", icon: "🤖" },
      { name: "Cart Abandonment Email Flow", icon: "🛒" },
      { name: "Personalized Email Follow-ups", icon: "💌" },
      { name: "Product Listing Optimization", icon: "✨" },
      { name: "Image Optimization", icon: "🖼️" },
      { name: "Inventory Management Flows", icon: "📦" },
      { name: "Competitor Price Tracker", icon: "📈" },
    ],
  },
  {
    id: "marketing-agencies",
    number: "02",
    title: "Marketing Agencies",
    subtitle: "Scale your agency output without scaling your team size.",
    themeColor: "#BD00FF",
    gradient: "linear-gradient(135deg, #0d001a 0%, #2a0050 100%)",
    glowColor: "rgba(189, 0, 255, 0.12)",
    bgIcon: "📣",
    automations: [
      { name: "AI SEO System", icon: "🔎" },
      { name: "AI Ads Optimization System", icon: "🎯" },
      { name: "AI Content Systems", icon: "✍️" },
      { name: "Automated SEO / Ad Reporting", icon: "📋" },
      { name: "Data Analytics Agents", icon: "📊" },
      { name: "Client Communication Automation", icon: "💬" },
    ],
  },
  {
    id: "dental-medical",
    number: "03",
    title: "Dental / Medical Clinics",
    subtitle: "Let AI handle bookings and follow-ups so your staff can focus on care.",
    themeColor: "#FF2E93",
    gradient: "linear-gradient(135deg, #1a0010 0%, #4a0028 100%)",
    glowColor: "rgba(255, 46, 147, 0.12)",
    bgIcon: "🏥",
    automations: [
      { name: "AI Voice Booking Receptionist", icon: "🎙️" },
      { name: "AI Booking Chatbot (Website)", icon: "🤖" },
      { name: "Calendar Management Automation", icon: "📅" },
      { name: "Patient Digital Intake", icon: "📝" },
      { name: "Automated Appointment Reminders (SMS & Email)", icon: "🔔" },
      { name: "Patient Follow-ups", icon: "💊" },
      { name: "Auto Invoicing & Reminders", icon: "🧾" },
    ],
  },
];
