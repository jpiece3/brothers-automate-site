/**
 * Featured automation demos.
 *
 * Paste YouTube links in `automationDemoVideos` only.
 * Watch URLs, youtu.be links, and embed URLs all work.
 * Set `youtubeUrl` to null to show the placeholder instead of a player.
 *
 * `uploadDate` is YouTube's publish time for the current video.
 * Clear it if you replace the URL and do not know the new publish date.
 * `transcript` stays null until a real transcript exists. Do not invent one.
 */
export const automationDemoVideos = {
  leadBooking: {
    youtubeUrl: 'https://www.youtube.com/watch?v=0Ik0WwOe0mw' as string | null,
    duration: '1:01',
    durationIso: 'PT1M1S',
    uploadDate: '2026-12-01T11:31:57-08:00' as string | null,
    title: 'AI Lead Qualification & Booking',
  },
  phoneReceptionist: {
    youtubeUrl: 'https://www.youtube.com/watch?v=bahxoeH6WNQ' as string | null,
    duration: '1:42',
    durationIso: 'PT1M42S',
    uploadDate: '2026-12-01T11:55:26-08:00' as string | null,
    title: 'AI Phone Receptionist & Scheduling',
  },
};

export type DemoIcon = 'form' | 'phone' | 'ai' | 'workflow' | 'crm' | 'calendar';

export interface DemoWorkflowStep {
  title: string;
  detail: string;
  icon: DemoIcon;
}

export interface AutomationDemo {
  key: keyof typeof automationDemoVideos;
  slug: string;
  href: string;
  title: string;
  youtubeUrl: string | null;
  duration: string;
  durationIso: string;
  uploadDate: string | null;
  transcript: string | null;
  cardDescription: string;
  technology: string;
  stack: string[];
  heroLabel: string;
  headline: string;
  description: string;
  videoHeading: string;
  problemTitle: string;
  problemBody: string;
  solutionTitle: string;
  solutionBody: string;
  capabilities: string[];
  workflow: DemoWorkflowStep[];
  workflowNote: string;
  demoUrl?: string;
  demoLinkLabel?: string;
  demoNote?: string;
  ctaHeading: string;
  ctaBody: string;
  seoTitle: string;
  seoDescription: string;
}

const leadVideo = automationDemoVideos.leadBooking;
const phoneVideo = automationDemoVideos.phoneReceptionist;

export const automationDemos: Record<keyof typeof automationDemoVideos, AutomationDemo> = {
  leadBooking: {
    key: 'leadBooking',
    slug: 'ai-lead-booking',
    href: '/projects/ai-lead-booking',
    title: leadVideo.title,
    youtubeUrl: leadVideo.youtubeUrl,
    duration: leadVideo.duration,
    durationIso: leadVideo.durationIso,
    uploadDate: leadVideo.uploadDate,
    transcript: null,
    cardDescription:
      'A customer submits an estimate request. AI qualifies the lead, organizes the project details in the CRM, and helps turn the inquiry into a booked appointment.',
    technology: 'React, OpenAI, n8n, GoHighLevel',
    stack: ['React / Vite', 'OpenAI API', 'n8n', 'GoHighLevel', 'REST APIs', 'Webhooks'],
    heroLabel: 'WORKING DEMO · FICTIONAL CONTRACTOR',
    headline: 'Every estimate request, qualified and organized automatically.',
    description:
      'A customer submits a request. AI analyzes the project, logs the details in the CRM, and moves the lead toward a booked estimate—without manual data entry.',
    videoHeading: 'Watch the Actual System Run',
    problemTitle: 'Estimate requests arrive while the crew is on a job.',
    problemBody:
      'Contractors often receive inquiries while they are out working. Leads can sit unanswered, job details get lost between messages, and someone has to manually enter information into a CRM before scheduling an estimate.',
    solutionTitle: 'The website, the AI, and the CRM share one workflow.',
    solutionBody:
      'We built a custom website integrated with n8n, OpenAI, and GoHighLevel. The system captures incoming estimate requests, interprets the project details, categorizes the lead, updates the CRM, and connects the customer to estimate scheduling. The website in this demo is a fictional contractor.',
    capabilities: [
      'Captures estimate inquiries through a custom website.',
      'Validates incoming information.',
      'Uses OpenAI and n8n to classify and summarize each project.',
      'Assigns an AI-generated priority.',
      'Creates or updates GoHighLevel contacts and sales opportunities.',
      'Organizes leads into the correct CRM pipeline.',
      'Connects customers with available estimate appointments.',
      'Updates the opportunity when a booking is confirmed.',
    ],
    workflow: [
      { icon: 'form', title: 'Website Form', detail: 'The customer submits the estimate request.' },
      { icon: 'ai', title: 'n8n + OpenAI', detail: 'The workflow reads, classifies, and summarizes the job.' },
      { icon: 'crm', title: 'GoHighLevel CRM', detail: 'The contact and opportunity land in the right pipeline.' },
      { icon: 'calendar', title: 'Appointment Booking', detail: 'The lead moves toward a booked estimate.' },
    ],
    workflowNote: 'Each step hands the lead to the next system. Nobody retypes the job details.',
    demoUrl: 'https://leadflow.brothersautomate.com/',
    demoLinkLabel: 'Try the Demo Website',
    demoNote: 'This website is a fictional business demonstration. You can submit a sample estimate request and watch the same flow the video shows.',
    ctaHeading: 'Want your leads handled automatically?',
    ctaBody: 'We can connect your website, CRM, and scheduling tools into one system built around how your business operates.',
    seoTitle: 'AI Lead Qualification & Booking Demo | Brothers Automate',
    seoDescription:
      'Watch a working demo: an estimate request is qualified, organized in GoHighLevel, and moved toward a booked appointment with OpenAI and n8n.',
  },
  phoneReceptionist: {
    key: 'phoneReceptionist',
    slug: 'ai-phone-receptionist',
    href: '/projects/ai-phone-receptionist',
    title: phoneVideo.title,
    youtubeUrl: phoneVideo.youtubeUrl,
    duration: phoneVideo.duration,
    durationIso: phoneVideo.durationIso,
    uploadDate: phoneVideo.uploadDate,
    transcript: null,
    cardDescription:
      'An AI receptionist speaks with customers, checks service areas and real calendar availability, and books confirmed appointments directly into the CRM.',
    technology: 'Retell AI, n8n, GoHighLevel',
    stack: ['Retell AI', 'n8n', 'GoHighLevel', 'REST APIs', 'Webhooks', 'Voice AI'],
    heroLabel: 'WORKING DEMO · FICTIONAL CONTRACTOR',
    headline: 'Your next customer can book an estimate without you answering the phone.',
    description:
      'An AI receptionist speaks with callers, understands their projects, checks real calendar availability, and books confirmed appointments directly into the CRM.',
    videoHeading: 'Watch the AI Receptionist in Action',
    problemTitle: 'The phone still depends on someone being free to answer.',
    problemBody:
      'Business owners spend substantial time answering routine calls, collecting project information, checking calendars, and scheduling estimates. When they are busy, customer inquiries may go unanswered or require additional administrative work.',
    solutionTitle: 'A voice agent that talks to the calendar and the CRM mid-call.',
    solutionBody:
      'We built an AI voice receptionist using Retell AI, n8n, and GoHighLevel. In this working test environment, the receptionist holds a natural conversation with a prospective customer, collects project information, verifies service-area eligibility, queries live calendar availability, and books an appointment. The caller in the demo is contacting a fictional contractor.',
    capabilities: [
      'Converses naturally with prospective customers.',
      'Identifies the service they are requesting.',
      'Collects relevant project details.',
      'Verifies the customer ZIP code against the configured service area.',
      'Calls n8n workflows in real time.',
      'Queries available appointment times.',
      'Offers actual available appointments.',
      'Books an appointment after customer confirmation.',
      'Creates or updates the corresponding GoHighLevel contact and opportunity.',
      'Records booking details and relevant call information in the CRM.',
    ],
    workflow: [
      { icon: 'phone', title: 'Customer Calls', detail: 'The caller describes the project in a normal conversation.' },
      { icon: 'ai', title: 'Retell AI', detail: 'The receptionist listens, asks, and keeps the call moving.' },
      { icon: 'workflow', title: 'n8n Functions', detail: 'During the call, n8n checks the service area and calendar.' },
      { icon: 'crm', title: 'GoHighLevel Calendar + CRM', detail: 'Live availability and the customer record come from GoHighLevel.' },
      { icon: 'calendar', title: 'Confirmed Appointment', detail: 'After the caller confirms, the appointment is booked.' },
    ],
    workflowNote: 'The AI talks to external systems while the conversation is still happening.',
    ctaHeading: 'What if your next appointment booked itself?',
    ctaBody: 'We can help you connect an AI receptionist to your scheduling and customer-management systems.',
    seoTitle: 'AI Phone Receptionist & Scheduling Demo | Brothers Automate',
    seoDescription:
      'Watch a working voice demo: an AI receptionist checks a service area and live calendar availability, then books a confirmed appointment into the CRM.',
  },
};

export const automationDemoList: AutomationDemo[] = [
  automationDemos.leadBooking,
  automationDemos.phoneReceptionist,
];
