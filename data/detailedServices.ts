export interface DetailedService {
  id: string;
  name: string;
  icon: string;
  category: "ecommerce" | "agency" | "clinic" | "all";
  problem: string;
  whatWeBuild: string;
  howItHelps: string;
  result: string;
}

export const detailedServices: DetailedService[] = [
  {
    id: "ai-chatbot",
    name: "AI Customer Support Chatbot",
    icon: "🤖",
    category: "all",
    problem: "Support teams are overwhelmed with repetitive basic queries, causing slow reply times, human burnout, and lost leads.",
    whatWeBuild: "A custom LLM-powered chatbot trained on your company files, documentation, and pricing sheets, integrated with your website or messaging channels.",
    howItHelps: "Handles 80%+ of common support questions instantly, captures lead details, and routes complex cases to live human agents.",
    result: "Under 2-second response time, customer support volume reduced by 65% in the first month."
  },
  {
    id: "ai-voice-agent",
    name: "AI Voice Booking Receptionist",
    icon: "🎙️",
    category: "clinic",
    problem: "Inbound phone calls go unanswered after hours or put clients on hold, losing potential patient bookings and business to competitors.",
    whatWeBuild: "A conversational phone voice agent powered by ultra-low latency LLMs, synced directly with Twilio and your calendar systems.",
    howItHelps: "Answers calls 24/7, qualifies patient needs, schedules bookings directly in your software, and automatically logs call summaries.",
    result: "Zero missed after-hours calls, booking rate increased by 28% without additional staff costs."
  },
  {
    id: "cart-abandonment",
    name: "Cart Abandonment Email Flow",
    icon: "🛒",
    category: "ecommerce",
    problem: "Shoppers add products to their carts but leave without completing the purchase, leaving automated revenue on the table.",
    whatWeBuild: "An automated trigger-based sequence tracking abandoned checkouts and sending multi-stage personalized emails/WhatsApp notifications.",
    howItHelps: "Recovers lost sales by dynamically offering help, showcasing customer reviews, and providing tailored time-sensitive incentives.",
    result: "18% of abandoned checkouts successfully recovered, driving hands-free monthly revenue."
  },
  {
    id: "appointment-reminders",
    name: "Automated Appointment Reminders",
    icon: "🔔",
    category: "clinic",
    problem: "No-shows and late cancellations cost clinics thousands of rupees every single month in wasted hours and empty slots.",
    whatWeBuild: "An automated SMS, WhatsApp, and email reminder flow directly integrated with clinic systems (e.g. Practo, Google Calendar).",
    howItHelps: "Sends custom booking reminders at optimized intervals (e.g. 24h & 2h before), allowing clients to easily confirm or reschedule.",
    result: "No-show rate slashed to less than 3%, keeping clinic calendars full and predictable."
  },
  {
    id: "ai-seo",
    name: "AI SEO Content System",
    icon: "🔍",
    category: "agency",
    problem: "Ranking on search engines requires extensive manual keyword research, brief writing, and copywriting, which limits agency scaling.",
    whatWeBuild: "An automated AI search engine optimization content pipeline that finds high-intent keywords and generates structured, SEO-friendly briefs and posts.",
    howItHelps: "Scales organic traffic acquisition automatically by generating relevant content outlines and drafts targeting low-competition rankings.",
    result: "4.5× increase in Google Search impressions and 14 keywords ranking on Page 1 within 90 days."
  },
  {
    id: "meta-ad-automation",
    name: "Meta Ad Automation",
    icon: "📢",
    category: "ecommerce",
    problem: "Manual bid adjustments, daily performance monitoring, and slow creative testing cycles drain advertising spend and team hours.",
    whatWeBuild: "An algorithmic programmatic bidding system that adjusts budgets, runs asset combinations, and shuts down poor performers based on ROAS.",
    howItHelps: "Optimizes return on ad spend automatically by responding to realtime performance shifts, avoiding manual dashboard oversight.",
    result: "Cost per Acquisition (CPA) decreased by 22% while scaling budget by 40%."
  },
  {
    id: "competitor-tracker",
    name: "Competitor Price Tracker",
    icon: "📈",
    category: "ecommerce",
    problem: "Competitors constantly shift pricing, causing your store to lose sales when overpriced or lose margin when underpriced.",
    whatWeBuild: "A web scraping pipeline that continuously monitors competitor websites and feeds pricing intelligence to your catalog database.",
    howItHelps: "Provides daily alerts or integrates with automated pricing engines to dynamically adjust your store prices to remain competitive.",
    result: "Maintained a 12% higher profit margin by dynamically adjusting prices based on stock levels and competitor prices."
  },
  {
    id: "automated-reporting",
    name: "Automated SEO / Ad Reporting",
    icon: "📊",
    category: "agency",
    problem: "Account managers waste 20+ hours per month manually compiling metrics from Google Ads, Meta Ads, and GA4 into client slide decks.",
    whatWeBuild: "An automated dashboard engine pulling API data directly into clean, interactive client portals and scheduling monthly PDF exports.",
    howItHelps: "Eliminates copy-paste errors and frees up account managers to focus on strategy and communication rather than data gathering.",
    result: "Saves 24 hours of manual labor per account manager monthly, and client retention improved due to instant transparency."
  },
  {
    id: "patient-intake",
    name: "Patient Digital Intake Flows",
    icon: "📝",
    category: "clinic",
    problem: "Clipboard paper intake forms cause front-desk bottlenecks, manual typing errors, and slow down clinic appointments.",
    whatWeBuild: "A secure, mobile-friendly digital intake web form sent automatically via WhatsApp/SMS immediately upon booking confirmation.",
    howItHelps: "Enables patients to fill out medical history, sign waivers, and upload ID before arrival, feeding data straight to your CRM/EMR.",
    result: "Clinic wait times cut by 15 minutes per patient, front desk administrative hours reduced by 40%."
  },
  {
    id: "ai-content-systems",
    name: "AI Content Systems",
    icon: "✍️",
    category: "agency",
    problem: "Producing high-quality blogs, social posts, newsletters, and ad copy consistently is a bottleneck for agency content teams.",
    whatWeBuild: "A centralized AI workspace configured with your agency's brand voice guidelines that generates multi-format content pieces from a single prompt.",
    howItHelps: "Generates high-quality drafts in seconds, giving writers a solid starting point and shortening production cycles.",
    result: "Content production volume scaled 10× while maintaining consistent brand tone and decreasing draft review loops."
  },
  {
    id: "client-comms-automation",
    name: "Client Communication Automation",
    icon: "💬",
    category: "agency",
    problem: "Constant back-and-forth emails for approvals, onboarding, and status updates lead to delayed projects and frustrated clients.",
    whatWeBuild: "An automated onboarding flow that sends kickoff tasks, project portal links, and automated approval alerts over email and WhatsApp.",
    howItHelps: "Keeps client projects moving autonomously by nudging clients for assets and approvals without manual follow-up.",
    result: "Average client onboarding time reduced from 5 days to 2 hours, accelerating project timelines by 30%."
  },
  {
    id: "lead-gen-chatbot",
    name: "Autonomous Lead Gen Chatbot",
    icon: "🎯",
    category: "all",
    problem: "Valuable web traffic visits your landing pages but bounces without leaving email addresses or booking calls.",
    whatWeBuild: "An interactive, conversion-focused chat assistant that asks qualifying questions, showcases case studies, and books calendar slots.",
    howItHelps: "Engages cold traffic instantly, pre-qualifies lead quality, and directly hooks hot leads into your sales calendar.",
    result: "Inbound leads captured grew by 40% with zero change in marketing spend or traffic volume."
  },
  {
    id: "auto-invoicing",
    name: "Auto Invoicing & Reminders",
    icon: "🧾",
    category: "clinic",
    problem: "Chasing unpaid bills and manually typing invoices consumes valuable administrative time and delays cash flow.",
    whatWeBuild: "A programmatic billing workflow synced to your clinic scheduler and accounting platform (e.g. QuickBooks, Razorpay).",
    howItHelps: "Generates invoices immediately after appointments and sends friendly, automated SMS/WhatsApp payment links until paid.",
    result: "Average payment collection cycle reduced from 18 days to 4 days, with outstanding invoices dropping by 70%."
  },
  {
    id: "inventory-management",
    name: "Inventory Management Flows",
    icon: "📦",
    category: "ecommerce",
    problem: "Stockouts lead to lost revenue, while overstocking ties up business capital. Manual stock checks are slow and prone to errors.",
    whatWeBuild: "An automated inventory monitoring system connecting warehouse data with storefront stock levels and supplier order forms.",
    howItHelps: "Tracks purchase velocities, triggers automatic restock alerts, and draft supplier emails when items cross safety thresholds.",
    result: "Eliminated top-seller stockouts entirely, keeping fulfillment pipelines smooth and capital optimized."
  }
];
