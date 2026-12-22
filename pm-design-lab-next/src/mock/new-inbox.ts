// New inbox: James Adam's conversation with every channel in one place (calls, voicemail, chat, notes, SMS, email), oldest first.
import type { ThreadItem, TranscriptLine } from './inbox-types'
import { notesThread } from './notes'

const photo = (g: 'men' | 'women', n: number) => `https://randomuser.me/api/portraits/${g}/${n}.jpg`
const patrick = { dir: 'out', author: 'Patrick Andre', authorPhoto: photo('men', 41) } as const
const las = { dir: 'out', author: 'Las Sabir', authorPhoto: photo('men', 75) } as const
const system = { dir: 'out', author: 'System', bySystem: true } as const
const james = { dir: 'in', author: 'James Adam' } as const
const LAS = 'Las Sabir <las@powermatch.dk>'
const JAMES = 'James Adam <james@powermatch.dk>'
const note = (id: string): ThreadItem => notesThread.find((n) => n.id === id)!

const says = (dir: TranscriptLine['dir'], speaker: string) => (text: string): TranscriptLine => ({ dir, speaker, text })
const P = says('out', 'Patrick')
const L = says('out', 'Las')
const J = says('in', 'James')
const outboundTranscript = [
  P('Hi James, it’s Patrick from PowerMatch. Is now a good time?'),
  J('Hi Patrick. I’m actually on holiday until week 30, but go ahead, I’ve got a few minutes.'),
  P('Thanks. I’ll keep it quick. We have a permanent refrigeration tech role at Skanska in Greater Copenhagen. It just came up, and it looks like a strong match for your profile.'),
  J('Okay, that does sound interesting. Whereabouts is the site?'),
  P('It’s a large project in Hvidovre, so pretty close to you. Standard hours, overtime paid, and there’s a tool and travel allowance on top.'),
  J('Good. What’s the pay looking like? I’m on about 205 an hour now.'),
  P('This one is a bit above market. We’re looking at around 215 an hour for your experience level.'),
  J('That’s a decent bump. I’d want to hear more, but I really can’t do anything until I’m back.'),
  P('Completely understand. Shall I call you back once your holiday is over, in week 30, and we’ll set up an interview then?'),
  J('Yes, that works. Call me the Monday I’m back and we’ll take it from there.'),
  P('Perfect, I’ll note it down. Enjoy the rest of your holiday, James.'),
]
const inboundTranscript = [
  L('PowerMatch, you’re speaking with Las.'),
  J('Hi Las, it’s James Adam. I spoke with Patrick earlier about the Skanska job. I forgot to ask, is it a permanent job?'),
  L('Hi James. Yes, it’s permanent, with a normal trial period of three months.'),
  J('Great. And which areas do you cover? I live near Hvidovre and I’d like to stay around there.'),
  L('We cover all of Denmark, but most of our refrigeration jobs are in Copenhagen and on Sjælland. Do you have your own transport?'),
  J('Yes, I have my own van and my own tools.'),
  L('That helps a lot. Could you send us an application today? Then we have everything ready for when you’re back.'),
  J('Sure, I’ll do it through Jobindex this afternoon.'),
]
const voicemailTranscript = [
  J('Hi, it’s James Adam. I’ve just sent my application through Jobindex, like we talked about. Could you let me know that you got it? A message is fine. Thanks, bye.'),
]

export const allChannelsThread: ThreadItem[] = [
  // Calls and voicemail (owner: at the top of the messages)
  { id: 'c1', type: 'call', ...patrick, title: 'Outbound call', time: '21 Mar 14:05', position: '02:52', duration: '03:44', summary: 'James is open to the Skanska job but is on holiday until week 30. Pay expectation ~215 DKK/hr. Agreed to call back after his holiday to arrange an interview.', transcript: outboundTranscript },
  { id: 'c2', type: 'call', ...james, title: 'Inbound call', time: '21 Mar 15:20', position: '04:08', duration: '05:22', summary: 'James asked if the job is permanent and which areas we cover. He lives near Hvidovre and has his own van and tools. Agreed that he sends an application today.', transcript: inboundTranscript },
  { id: 'c3', type: 'voicemail', ...james, title: 'Voicemail', time: '21 Mar 16:40', position: '00:35', duration: '00:46', summary: 'James has sent his application through Jobindex and asks us to confirm that we got it.', transcript: voicemailTranscript },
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
  // SMS
  { id: 's1', type: 'message', channel: 'sms', ...system, time: '23 Mar 16:02', text: 'Hi James, your profile is approved. The next step is an interview. PowerMatch' },
  { id: 's2', type: 'message', channel: 'sms', ...patrick, time: '23 Mar 16:10', text: 'Hi James, pick a time for your interview here: pmatch.dk/book/james' },
  { id: 's3', type: 'message', channel: 'sms', ...james, time: '23 Mar 16:24', text: 'Booked, thanks.' },
  // Email: one with replies (opens the Thread panel), one without
  { id: 'e1', type: 'message', channel: 'email', ...las, time: '24 Mar 09:12', subject: 'Documents needed before your interview', from: LAS, to: JAMES, text: 'Hi James,\n\nBefore your interview, please fill in the onboarding checklist and send us your refrigeration certificate.\n\nBest regards,\nLas Sabir', attachments: [{ id: 'ef1', name: 'Onboarding_checklist.docx', size: 86_000 }] },
  { id: 'e2', type: 'message', channel: 'email', ...james, time: '24 Mar 10:05', subject: 'RE: Documents needed before your interview', from: JAMES, to: LAS, text: 'Hi Las,\n\nThe checklist and my certificate are attached.\n\nBest,\nJames', attachments: [{ id: 'ef2', name: 'Refrigeration_certificate_James_Adam.pdf', size: 1_240_000 }] },
  { id: 'e3', type: 'message', channel: 'email', ...las, time: '24 Mar 10:21', subject: 'RE: Documents needed before your interview', from: LAS, to: JAMES, text: 'Thanks James, everything looks good. See you at the interview.' },
  { id: 'e4', type: 'message', channel: 'email', ...james, time: '24 Mar 13:47', subject: 'Question about the company car', from: JAMES, to: LAS, text: 'Hi Las,\n\nWill the company car be available from the first week, or only after the trial period?\n\nBest,\nJames' },
]
