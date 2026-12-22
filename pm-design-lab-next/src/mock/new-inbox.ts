// New inbox: James Adam's conversation with every channel in one place (chat, notes, voicemail, SMS, email), oldest first.
import type { ThreadItem } from './inbox-types'
import { notesThread } from './notes'

const photo = (g: 'men' | 'women', n: number) => `https://randomuser.me/api/portraits/${g}/${n}.jpg`
const patrick = { dir: 'out', author: 'Patrick Andre', authorPhoto: photo('men', 41) } as const
const las = { dir: 'out', author: 'Las Sabir', authorPhoto: photo('men', 75) } as const
const system = { dir: 'out', author: 'System', bySystem: true } as const
const james = { dir: 'in', author: 'James Adam' } as const
const LAS = 'Las Sabir <las@powermatch.dk>'
const JAMES = 'James Adam <james@powermatch.dk>'
const note = (id: string): ThreadItem => notesThread.find((n) => n.id === id)!

export const allChannelsThread: ThreadItem[] = [
  // Chat
  { id: 'm1', type: 'system', text: 'Profile created • Jobindex application' },
  { id: 'm2', type: 'message', channel: 'chat', ...system, time: '22 Mar 11:05', text: "Hi James, thanks for your profile. We've received your application as a refrigeration tech and will be in touch shortly." },
  { id: 'm3', type: 'message', channel: 'chat', ...patrick, time: '22 Mar 11:08', text: 'Hi James, complete your PowerMatch profile to get matched faster: pmatch.dk/p/james' },
  { id: 'm4', type: 'message', channel: 'chat', ...james, time: '22 Mar 11:20', text: 'Done. Looking for something permanent, ideally near Hvidovre.' },
  { id: 'm5', type: 'system', text: 'Profile completed. CV + certificates uploaded' },
  // Worst case: long message with a long link
  { id: 'm6', type: 'message', channel: 'chat', ...james, time: '22 Mar 11:31', text: 'One more thing about my experience: I have worked six years with cooling systems for supermarkets and cold stores, mostly in Copenhagen and on Sjælland, and I have my own van and tools.\n\nYou can see my latest projects here: https://powermatch.dk/portfolio/james-adam/refrigeration/supermarkets-and-cold-stores/2020-2026' },
  { id: 'm7', type: 'message', channel: 'chat', ...patrick, time: '22 Mar 11:34', text: "Hi James! Tomorrow afternoon works. I'll call around 16:00, does that suit?" },
  { id: 'm8', type: 'message', channel: 'chat', ...james, time: '22 Mar 11:36', text: 'Perfect, talk then.' },
  // Notes: one with replies, one without
  { ...note('n2'), time: '22 Mar 11:40' },
  note('n3'),
  // Voicemail
  { ...note('n1'), time: '23 Mar 15:48', summary: 'James is open to the Skanska job but is on holiday until week 30. Pay expectation ~215 DKK/hr. Asks us to call back after his holiday to arrange an interview.' },
  // SMS
  { id: 's1', type: 'message', channel: 'sms', ...system, time: '23 Mar 16:02', text: 'Hi James, we got your voicemail and will get back to you today. PowerMatch' },
  { id: 's2', type: 'message', channel: 'sms', ...patrick, time: '23 Mar 16:10', text: 'Hi James, pick a time for your interview here: pmatch.dk/book/james' },
  { id: 's3', type: 'message', channel: 'sms', ...james, time: '23 Mar 16:24', text: 'Booked, thanks.' },
  // Email: one with replies (opens the Thread panel), one without
  { id: 'e1', type: 'message', channel: 'email', ...las, time: '24 Mar 09:12', subject: 'Documents needed before your interview', from: LAS, to: JAMES, text: 'Hi James,\n\nBefore your interview, please fill in the onboarding checklist and send us your refrigeration certificate.\n\nBest regards,\nLas Sabir', attachments: [{ id: 'ef1', name: 'Onboarding_checklist.docx', size: 86_000 }] },
  { id: 'e2', type: 'message', channel: 'email', ...james, time: '24 Mar 10:05', subject: 'RE: Documents needed before your interview', from: JAMES, to: LAS, text: 'Hi Las,\n\nThe checklist and my certificate are attached.\n\nBest,\nJames', attachments: [{ id: 'ef2', name: 'Refrigeration_certificate_James_Adam.pdf', size: 1_240_000 }] },
  { id: 'e3', type: 'message', channel: 'email', ...las, time: '24 Mar 10:21', subject: 'RE: Documents needed before your interview', from: LAS, to: JAMES, text: 'Thanks James, everything looks good. See you at the interview.' },
  { id: 'e4', type: 'message', channel: 'email', ...james, time: '24 Mar 13:47', subject: 'Question about the company car', from: JAMES, to: LAS, text: 'Hi Las,\n\nWill the company car be available from the first week, or only after the trial period?\n\nBest,\nJames' },
]
