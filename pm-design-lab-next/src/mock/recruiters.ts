// powermatch.io website (recruiters-website design): dummy content.
// Share %, team earnings, markets and the founder story direction come from Las. Agency stats (proofStats) and quote wording are still PLACEHOLDERS.
import type { RecruitersSiteContent } from '@/designs/recruiters-website/site/types'

export const recruitersSite: RecruitersSiteContent = {
  // 20–30% share and 60–110k team earnings are from Las (14.12.2026). calc = owner's calculator formula (200 DKK/h × 8 h × 25 days × 30%), not shown on the site.
  model: { shareMin: 20, shareMax: 30, teamEarningsMin: 60000, teamEarningsMax: 110000, calc: { hourlyFee: 200, hoursPerDay: 8, daysPerMonth: 25, recruiterShare: 30 }, previewSharePerHour: 40 },

  trustRating: { score: '4.5', reviews: '700+', url: 'https://www.trustpilot.com/review/powermatch.dk' },
  clientsLine: 'Our own agency works with 850+ companies across Denmark.',
  clientLogos: ['Nordbyg A/S', 'VVS Partner Sjælland', 'Murerfirmaet Holm', 'Elteknik Fyn', 'Malerfirmaet Lund & Søn', 'Stilladsgruppen Nord', 'Reno Power ApS', 'Østjysk El- og Installationsteknik ApS'],  journey: [
    {
      phase: 'Week 1',
      title: 'Apply and Qualify',
      text: 'Answer a few questions about you and your goals. If it is a fit, we book a call and go through the model and the terms openly.',
      you: ['Fill in the application', 'Join a qualification call'],
      platform: ['Reviews your application', 'Explains the model, the numbers and the terms'],
    },
    {
      phase: 'Week 2–3',
      title: 'Onboarding',
      text: 'Learn the platform and the way our own agency works. Your agency workspace, contracts and payroll are ready from day one.',
      you: ['Complete onboarding and training', 'Set up your agency profile'],
      platform: ['Creates your agency workspace', 'Provides contracts, insurance and payroll'],
    },
    {
      phase: 'Month 1',
      title: 'Get Your First Leads',
      text: 'You do not start from zero. We find the clients and bring you the leads, so you can focus on the work.',
      you: ['Follow up on leads', 'Understand what each client needs'],
      platform: ['Finds clients and brings you leads', 'Client contracts and credit checks'],
    },
    {
      phase: 'Month 1–3',
      title: 'Place Your First Workers',
      text: 'Find the right people in the PowerMatch talent pool or your own network and place them with your clients.',
      you: ['Recruit and match candidates', 'Stay close to clients and workers'],
      platform: ['Talent pool and matching', 'Employment, time tracking, payroll and all financial risk'],
    },
    {
      phase: 'Month 6+',
      title: 'Grow and Scale',
      text: 'Every active worker adds to your monthly income. Take on more clients, grow your team and build a real business.',
      you: ['Grow your book of clients and workers', 'Hire recruiters to your team'],
      platform: ['Keeps bringing leads', 'Scales with you, with live reporting'],
    },
  ],

  /** Owner + Las, 15.12.2026: USD 100 million revenue, shown in DKK (rate about 6.5 DKK per USD) */
  proofRevenue: { value: '650M+ DKK', label: 'Revenue' },

  proofStats: [
    { value: '1,200+', label: 'Workers placed' },
    { value: '850', label: 'Client companies' },
    { value: '2.1M', label: 'Hours worked' },
    { value: '6 years', label: 'Running the agency' },
  ],

  proofMilestones: [
    { label: 'The Problem', title: 'Recruitment was broken', text: 'Slow, manual and expensive for companies, candidates and recruiters alike.' },
    { label: 'The Fix', title: 'We started PowerMatch', text: 'We built our own platform to make recruitment and staffing super efficient.' },
    { label: 'The Proof', title: 'Our own agency grew on it', text: 'Hiring, contracts, time tracking and payroll for thousands of workers, all on the platform.' },
    { label: 'Today', title: 'Now it is your turn', text: 'We are opening the platform so independent recruiters can build agencies of their own.' },
  ],

  founder: {
    name: 'Las',
    fullName: 'Las Sabir',
    /** Owner, 21.12.2026 */
    role: 'Founder and CEO of PowerMatch',
    /** Owner, 15.12.2026: use this YouTube video for now */
    videoUrl: 'https://www.youtube.com/embed/X_hpIiTw9sg',
    quote: 'The recruitment business was broken. So we built PowerMatch to make it efficient, and that is how our own agency grew.',
    story: [
      'We did not start with a platform. We started with the problem: recruitment that was slow, manual and full of paperwork.',
      'PowerMatch is what we built to fix it for ourselves. Now we are opening it to people who want to build an agency of their own, with us carrying the risk.',
    ],
  },

  workers: [
    { name: 'Mads Holm', trade: 'carpenter', client: 'Nordbyg A/S', hoursThisWeek: 37, status: 'working' },
    { name: 'Emil Nielsen', trade: 'electrician', client: 'Østjysk El- og Installationsteknik ApS', hoursThisWeek: 41, status: 'working' },
    { name: 'Freja Andersen', trade: 'plumber', client: 'VVS Partner Sjælland', hoursThisWeek: 32, status: 'working' },
    { name: 'Peter Madsen', trade: 'painter', client: 'Malerfirmaet Lund & Søn', hoursThisWeek: 0, status: 'starting' },
    { name: 'Jonas Berg', trade: 'bricklayer', client: 'Murerfirmaet Holm', hoursThisWeek: 0, status: 'interview' },
  ],

  jobs: [
    { title: 'Carpenter', trade: 'carpenter', client: 'Nordbyg A/S', city: 'Aarhus', positions: 6, filled: 4 },
    { title: 'Electrician, Industrial Installations', trade: 'electrician', client: 'Østjysk El- og Installationsteknik ApS', city: 'Hedensted', positions: 3, filled: 1 },
    { title: 'Plumber', trade: 'plumber', client: 'VVS Partner Sjælland', city: 'Køge', positions: 2, filled: 2 },
    { title: 'Bricklayer', trade: 'bricklayer', client: 'Murerfirmaet Holm', city: 'København SV', positions: 5, filled: 0 },
  ],

  conversations: [
    {
      name: 'Lars Kjær', company: 'Nordbyg A/S', kind: 'company', preview: 'Great, let us go with both of them.', time: '09:42', unread: 1,
      messages: [
        { from: 'them', text: 'Hi, we need 2 more carpenters in Aarhus from Monday. Can you help?', time: '09:12' },
        { from: 'you', text: 'Yes. I have 2 qualified carpenters ready to start. Sending you their profiles now.', time: '09:20' },
        { from: 'them', text: 'Great, let us go with both of them.', time: '09:42' },
        { from: 'system', text: 'Deal closed · 2 carpenters start Monday', time: '09:43' },
      ],
    },
    { name: 'Mads Holm', kind: 'employee', preview: 'Thanks, see you Monday at 07:00.', time: '08:55' },
    { name: 'Anne Mølgaard', company: 'VVS Partner Sjælland', kind: 'company', preview: 'Can we extend the plumber contract by a month?', time: 'Yesterday', unread: 2 },
    { name: 'Emil Nielsen', kind: 'employee', preview: 'Timesheet for week 50 is sent.', time: 'Yesterday' },
  ],

  faqs: [
    { topic: 'Experience', question: 'Do I need recruitment experience?', answer: 'No. We are looking for people with drive who want to build a business. We train you in the model and the platform, and our team is there when you need help.' },
    { topic: 'Getting Started', question: 'Can I do this next to my job?', answer: 'No. Building an agency is a full-time business, not a side hustle. The recruiters on our own team work full time, and that is what the numbers on this page are based on.' },
    { topic: 'Risk & Cost', question: 'Do I carry any financial risk?', answer: 'No. PowerMatch carries all the financial risk. We employ and pay the workers, insure them, invoice the clients and cover it if a client does not pay.' },
    { topic: 'Risk & Cost', question: 'What does it take to get started?', answer: 'Your time and full commitment. Everything about getting started, including the terms, is covered openly in the application and onboarding once you qualify.' },
    { topic: 'Earnings', question: 'How much can I earn?', answer: 'You keep 20–30% of the fee for every hour your workers work, depending on the industry. Full-time recruiters on our own team earn between 60,000 and 110,000 DKK a month. These are examples, not promises.' },
    { topic: 'Operations', question: 'Where do the clients come from?', answer: 'From us. We find the clients and bring you the leads, so you can focus on recruiting the right people and looking after your clients.' },
    { topic: 'Operations', question: 'Who employs the workers and runs payroll?', answer: 'The platform does. Employment contracts, insurance, time tracking, payroll, invoicing and collecting payment are all handled for you.' },
    { topic: 'Operations', question: 'What do I actually do every day?', answer: 'You follow up on leads, recruit and match the right workers, and keep clients and workers happy. Paperwork, systems and money flows run on the platform.' },
    { topic: 'Getting Started', question: 'Which countries can I work in?', answer: 'PowerMatch operates in Denmark, Sweden, Germany, the United Kingdom and the United States, with more markets coming.' },
    { topic: 'Getting Started', question: 'Is this a franchise or a course?', answer: 'Neither. Your agency is yours: your clients, your workers, your decisions. PowerMatch is the platform and the team behind you.' },
    { topic: 'Getting Started', question: 'Why is there an application?', answer: 'Running an agency is real work and not right for everyone. The application and call help us both see if it is a good fit before you start.' },
  ],
  markets: ['Denmark', 'Norway', 'Sweden', 'Germany', 'United Kingdom', 'Ireland', 'Canada', 'United States', 'Australia'],
  // stock portraits (randomuser.me) for the How It Works money journey; total = workers on site, the rest show as +N
  // demo client for the How It Works money journey; logo from the owner (21.12.2026). Made-up company name on purpose:
  // the logo isn't a real client's, so it shouldn't carry a real client's name
  flowClient: { name: 'Nordbyg A/S', logo: '/recruiters-website/client-logo.webp' },
  workersOnSite: {
    photos: ['https://randomuser.me/api/portraits/men/32.jpg', 'https://randomuser.me/api/portraits/men/75.jpg', 'https://randomuser.me/api/portraits/women/44.jpg'],
    total: 7,
  },
  // from powermatch.io/contact and its footer (18.12.2026)
  contact: { email: 'kontakt@powermatch.dk', phone: '+45 32 22 34 24', addressLines: ['Bredgade 33C', '1260 Copenhagen K'], replyTime: 'Usually replies within 1–2 hours' },
}
