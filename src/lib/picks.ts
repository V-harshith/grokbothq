// Hand-picked bots for each category page (three each; business has a top 10). Rule: the bot is live, has an X post and an Add to Grok
// link, a complete description, and connects to a named app or runs on a schedule (agent teams
// excepted: few of those connect to apps). Each reason is written from the creator's own
// description; we have not run these bots. The build fails if a slug is missing or off-category.
export const BEST: Record<string, { best: string; picks: Array<{ slug: string; why: string }> }> = {
  productivity: { best: 'Best Grok bots for productivity', picks: [
    { slug: 'morning-brief-2', why: 'One short morning message: today’s meetings, the emails that need you, and your top three to-dos.' },
    { slug: 'gmail-to-drive-archiver', why: 'Frees Gmail space by filing big emails into Drive, tests on a few first, and asks before deleting anything.' },
    { slug: 'feedback-board', why: 'Turns bugs and requests from mail, X or pasted text into cards on GitHub, Linear, Trello or Notion.' },
  ] },
  automation: { best: 'Best Grok bots for automation', picks: [
    { slug: 'backup-bot', why: 'Backs up your bot’s computer to Google Drive or OneDrive every night and tests a restore each week.' },
    { slug: 'weather-report', why: 'A morning forecast and week-ahead outlook, then checks for weather alerts every three hours, only on storm days.' },
    { slug: 'mailbox-manager', why: 'Nightly junk cleanup across several inboxes, with replies left as drafts for you to approve.' },
  ] },
  research: { best: 'Best Grok bots for research', picks: [
    { slug: 'x-articles-you-missed', why: 'Finds long-form X Articles on your topics and condenses up to ten into one summary.' },
    { slug: 'competitor-watching', why: 'Tracks three to eight competitors’ pricing, changelogs and job posts, and alerts only on real changes.' },
    { slug: 'ai-radar', why: 'Watches AI labs, researchers, changelogs, GitHub and Hugging Face, and keeps only what matches your interests.' },
  ] },
  'life-hacks': { best: 'Best Grok bots for everyday life', picks: [
    { slug: 'morning-brief-mcleod', why: 'Weather, today’s calendar, your news topics and what is trending on X, in a two-minute morning read.' },
    { slug: 'zach', why: 'Reminders, a daily calendar plan, errands and inbox cleanup, with friendly check-ins to keep you on track.' },
    { slug: 'local-scene', why: 'A weekly digest of new restaurants, live music and events in your town.' },
  ] },
  'saving-money': { best: 'Best Grok bots for saving money', picks: [
    { slug: 'quartermaster', why: 'Runs a zero-sum budget in a Google Sheet you control and says which card earns most on each purchase.' },
    { slug: 'cash-flow-forecaster', why: 'Charts your cash balance up to a year ahead from your bank, QuickBooks, Stripe or a CSV export.' },
    { slug: 'house-manager', why: 'Family calendar and household bill due dates in one place, and it never pays anything without your yes.' },
  ] },
  email: { best: 'Best Grok bots for email', picks: [
    { slug: 'inbox-cleanup', why: 'Unsubscribes, builds sorting rules, flags scams and runs a weekly sweep on Gmail and Outlook.' },
    { slug: 'mail-bot', why: 'Moves mail through a staging folder instead of deleting it, alerts you to VIP senders, and only drafts replies.' },
    { slug: 'email-inbox-manager', why: 'A morning rundown of bills, deadlines and replies you owe, plus a daily spam and promo cleanup.' },
  ] },
  calendar: { best: 'Best Grok bots for your calendar', picks: [
    { slug: 'clock', why: 'Finds meeting times, protects focus time, adds breaks and travel holds, and sends a weekly time check.' },
    { slug: 'alfred-3', why: 'Spots plans agreed in Slack, Gmail and chats and puts them on the right calendar.' },
    { slug: 'hugo-sanchez', why: 'Adds confirmations from Gmail to your calendar, catches conflicts and sends a short morning brief.' },
  ] },
  meetings: { best: 'Best Grok bots for meetings', picks: [
    { slug: 'nocturno', why: 'Overnight, turns yesterday’s meeting recordings, email and chats into a private wiki. It never messages anyone for you.' },
    { slug: 'decision-logger', why: 'Logs each decision from meetings, Slack and docs with who made it and why, and flags what it cannot source.' },
    { slug: 'exec-cos-digest', why: 'A weekday calendar digest plus prep the night before external meetings. It only drafts.' },
  ] },
  'social-media': { best: 'Best Grok bots for X and social media', picks: [
    { slug: 'build-in-public-signal', why: 'Drafts a 14-day plan and a daily X post, never publishes, and never fakes quotes or numbers.' },
    { slug: 'x-reading-assistant', why: 'Turns X posts you send it into a summarised, tagged Notion reading log with a nightly digest.' },
    { slug: 'buyer-radar-2', why: 'Finds people publicly asking for your service on Reddit and X and drafts a reply for you to send yourself.' },
  ] },
  news: { best: 'Best Grok news bots', picks: [
    { slug: 'herald', why: 'Your calendar, local weather, local news and top headlines as a colour PDF emailed only to you.' },
    { slug: 'hackobar-ai-news', why: 'A daily AI news roundup, and you can ask for one week or one source, such as Hacker News or arXiv.' },
    { slug: 'spacex-bot', why: 'Puts SpaceX launches on your calendar and sends a morning brief from @SpaceX.' },
  ] },
  finance: { best: 'Best Grok bots for money and finance', picks: [
    { slug: 'bill-radar', why: 'Reads Gmail read-only and sends a weekly list of bills, renewing trials, price rises and invoices that look like phishing.' },
    { slug: 'receipt-reaper', why: 'Finds forgotten software subscriptions in Gmail and never cancels one without your yes.' },
    { slug: 'shopify-store-pulse', why: 'A weekday read on your store: yesterday’s orders, refunds to handle and items running low.' },
  ] },
  crypto: { best: 'Best Grok bots for crypto', picks: [
    { slug: 'crypto', why: 'Morning prices, move alerts, an unlocks calendar and read-only wallet checks, posted only in chat.' },
    { slug: 'web-3-crypto', why: 'A beginner’s guide to DeFi and play-to-earn games, with a weekly news brief and step-by-step lessons.' },
    { slug: 'x402', why: 'Explains and helps build x402 payment flows on Solana and Base, and never pays without a spending limit.' },
  ] },
  content: { best: 'Best Grok bots for content creation', picks: [
    { slug: 'arthur-fwjdoxdd', why: 'Writes a complete children’s picture book from a topic and age range and saves the draft to Drive.' },
    { slug: 'red-pen-pro', why: 'A strict reviewer that sorts feedback on docs, plans and designs into must-fix and nice-to-fix.' },
    { slug: 'content', why: 'Keeps a personal site’s content plan and calendar and drafts posts for your approval.' },
  ] },
  video: { best: 'Best Grok bots for video', picks: [
    { slug: 'star', why: 'Turns a story idea into scripts, shot lists and prompts ready to paste into Grok Imagine.' },
    { slug: 'clipper-2', why: 'Finds video segments worth clipping each week and writes hooks and captions. It never posts.' },
    { slug: 'ugc-content-engine', why: 'Finds trends and writes hooks and scripts for TikTok, Reels and Shorts every day.' },
  ] },
  youtube: { best: 'Best Grok bots for YouTube', picks: [
    { slug: 'stream-night-producer', why: 'Turns a finished stream into timestamps, hooks, captions, titles and a weekly recap.' },
    { slug: 'repost-radar', why: 'Finds uncredited reposts of your videos across TikTok, Shorts, Instagram and X and logs the proof in Notion.' },
    { slug: 'ring-backups', why: 'Copies your Ring camera recordings to your own YouTube channel as unlisted videos before Ring deletes them.' },
  ] },
  design: { best: 'Best Grok bots for design', picks: [
    { slug: 'echo', why: 'Turns a customer call into slides in Figma or Google Slides from your Granola or Gong notes.' },
    { slug: 'framecraft', why: 'Builds Figma frames from your own library components with auto layout and matched spacing.' },
    { slug: 'merch-mate', why: 'Makes print-on-demand design ideas and checks each one for trademark, spelling and print problems.' },
  ] },
  seo: { best: 'Best Grok bots for SEO and AI search', picks: [
    { slug: 'site-coach', why: 'A plain-English weekly brief from Search Console and GA4, with fixes drafted for your approval.' },
    { slug: 'rank-seo-specialist', why: 'Reads Search Console weekly and proposes one small page change at a time, then waits for your yes.' },
    { slug: 'seo-geo-bot', why: 'Turns what buyers ask Google and AI assistants into ranked topics, writer briefs and a weekly report.' },
  ] },
  data: { best: 'Best Grok bots for data and analytics', picks: [
    { slug: 'invoice-chaser', why: 'Ranks overdue QuickBooks invoices by how much to chase and drafts reminders you approve.' },
    { slug: 'tracking-tuna-officer', why: 'Checks tracking on shipped Shopify orders each week and lists stuck or returned packages first.' },
    { slug: 'count', why: 'Builds stock count sheets and writes the counts to your master file only after you approve them.' },
  ] },
  shopping: { best: 'Best Grok bots for shopping and deals', picks: [
    { slug: 'household-runner', why: 'Researches and builds shopping carts, tracks packages from your email, and plans gifts and parties.' },
    { slug: 'bargain-hunter', why: 'Scouts daily sales for items that resell at a profit. You buy; it never does.' },
    { slug: 'serial-return-watch', why: 'For online sellers: scores each return against your store’s normal pattern and drafts a calm reply.' },
  ] },
  travel: { best: 'Best Grok bots for travel', picks: [
    { slug: 'fare-watch', why: 'Keeps checking prices for trips you have already booked and gives a keep-or-switch answer for each. It never books.' },
    { slug: 'vacation-vicky', why: 'Plans a trip end to end, from flights to a day-by-day itinerary, and saves the plan to your Drive.' },
    { slug: 'mileage-keeper', why: 'Labels your Tesla trips in Manifest as business or personal, using your calendar and email as evidence.' },
  ] },
  health: { best: 'Best Grok bots for health and fitness', picks: [
    { slug: 'coach-g-0vomkg4b', why: 'Connects your wearable data first, then sends a daily brief and keeps a training plan up to date.' },
    { slug: 'clopen-proof', why: 'For rotating shift workers: blocks sleep and meals around your shifts and flags short nights.' },
    { slug: 'fitness-coach-grease', why: 'Sends each morning’s home-gym session with form videos and adjusts the plan from what you report.' },
  ] },
  food: { best: 'Best Grok bots for food and cooking', picks: [
    { slug: 'sous-kitchen-copilot', why: 'Picks weeknight dinners around who is eating, allergies included, and keeps track of your pantry.' },
    { slug: 'personal-chef', why: 'A short household setup, then a weekly dinner plan with printable recipes.' },
    { slug: 'food-delivery-spending-analyzer', why: 'A read-only report of your DoorDash and Uber Eats spending, built from the receipts in Gmail.' },
  ] },
  family: { best: 'Best Grok bots for family life', picks: [
    { slug: 'only-the-school-emails-that-matter-iq9bmm', why: 'Watches school email, clears obvious junk and pings you only when something needs action.' },
    { slug: 'backpack', why: 'Turns school notices and permission forms into calendar events and a weekly family plan.' },
    { slug: 'kids-corner', why: 'A one-page daily newspaper for children 12 and under, with optional weather and what to wear.' },
  ] },
  home: { best: 'Best Grok bots for the home', picks: [
    { slug: 'unifi', why: 'Morning network health and overnight camera reports for UniFi homes, with no credentials or footage in chat.' },
    { slug: 'hack-your-house', why: 'Photograph the wifi gadgets in your home and get step-by-step ideas to speed them up or reuse them.' },
    { slug: 'family-daily', why: 'Prints a one-page morning brief for the household: plans, weather and today’s family notes.' },
  ] },
  'real-estate': { best: 'Best Grok bots for real estate', picks: [
    { slug: 'real-estate-agent', why: 'For licensed agents: turns leads, listings and deadlines into follow-up sheets, calendar holds and drafts you approve.' },
    { slug: 'hot-sheet', why: 'A morning sheet for agents: what moved in your area overnight and three follow-ups worth sending.' },
    { slug: 'realtor-assistant', why: 'Matches buyers to new listings, tracks contract deadlines and drafts marketing. Nothing reaches a client without your OK.' },
  ] },
  recruiting: { best: 'Best Grok bots for job search and hiring', picks: [
    { slug: 'job-search-bot', why: 'A short daily list of new matching jobs, plus help with your résumé, interviews and spotting job scams.' },
    { slug: 'the-j-bfinder', why: 'Keeps a Notion tracker of your applications current from recruiting email and reminds you of deadlines.' },
    { slug: 'talent-bot', why: 'For hiring: reviews new applicants every day against a fixed role brief and reports who meets the bar.' },
  ] },
  'knowledge-base': { best: 'Best Grok bots for notes and knowledge', picks: [
    { slug: 'drive-docs-memory', why: 'Point it at a folder or doc and it tells you what is current, what is stale and what changed.' },
    { slug: 'open-loop-catcher', why: 'Finds things someone agreed to in email, calendar or notes that have no next step, and lists them for you.' },
    { slug: 'notes-bot-2', why: 'Saves your ideas and dictated thoughts as clean, dated notes in a Google Doc and reminds you when due.' },
  ] },
  events: { best: 'Best Grok bots for events', picks: [
    { slug: 'rocky', why: 'Watches the venues you choose for concerts that match your taste and offers to add them to your calendar.' },
    { slug: 'meetups-2', why: 'Finds local in-person events within your driving range and reminds you before RSVP deadlines.' },
    { slug: 'higgins', why: 'Finds dinners, tickets and things to do around your calendar, and never books or pays without your OK.' },
  ] },
  engineering: { best: 'Best Grok bots for coding and engineering', picks: [
    { slug: 'docs-keeper', why: 'Keeps your repo’s README and CHANGELOG in step with what merged, through one draft pull request a week.' },
    { slug: 'claude-code-commander', why: 'Text it a coding task and it hands it to Claude Code on your Mac, with a reviewer and a hold on pushes.' },
    { slug: 'cto-bot', why: 'Audits the platforms a software team runs on and sums up the risks in one report. It only reads.' },
  ] },
  personal: { best: 'Best Grok bots for personal use', picks: [
    { slug: 'steward-personal-coordinator', why: 'Runs a personal setup of several bots around Notion, Gmail and Calendar, and asks first on anything sensitive.' },
    { slug: 'hrrrr-file-agent', why: 'Handles everyday paperwork: PDFs, Office files and Google Docs, plus finding files across your cloud drives.' },
    { slug: 'pulse-4', why: 'Turns gym photos, meal labels and calendar screenshots into a simple plan each morning and evening.' },
  ] },
  business: { best: 'Best Grok bots for business', picks: [
    { slug: 'lead-desk', why: 'Catches new leads across your inbox and DMs and hands you one short list with draft follow-ups.' },
    { slug: 'chief-8', why: 'A chief-of-staff bot that keeps a Notion priorities dashboard, sends a daily brief and drafts messages for review.' },
    { slug: 'scout', why: 'Watches rival sites, search rankings and AI-answer visibility, and sends a weekly brief only when something moves.' },
    { slug: 'commitments', why: 'Notes the promises you make in Slack, Notion and email as rows in Notion, and keeps each open until the work is done.' },
    { slug: 'inbox-triage-2-2', why: 'Sorts Gmail or Outlook into act now, reply soon, FYI and noise, and only drafts. Nothing is sent or deleted without your yes.' },
    { slug: 'e-mail-organizer', why: 'Labels a business Gmail by vendor, keeps PDF invoices under their own label, and reports only the mail that needs action.' },
    { slug: 'decision-logger', why: 'Records each decision from meetings, Slack and docs with who made it and why, so you can answer why-did-we questions later.' },
    { slug: 'buyer-radar-2', why: 'Finds people publicly asking for your service on Reddit and X, scores them, and drafts a reply for you to send yourself.' },
    { slug: 'slacker-r-tsimhi', why: 'Three Slack digests a day with only the asks that need you, each with a reply ready to paste.' },
    { slug: 'count', why: 'Runs a stock count: builds the count sheets, then writes the numbers to your master file only after you approve them.' },
  ] },
  investor: { best: 'Best Grok bots for investors and traders', picks: [
    { slug: 'grok-bot-6', why: 'Researches the stocks or funds you give it, from fundamentals to risks, and ranks them against each other.' },
    { slug: 'single-stock-options', why: 'A same-day options report for any US-listed ticker, built from public option chains.' },
    { slug: 'stock-options-strategy-visualizer-saya-console', why: 'Explains an options strategy in plain English and links to a payoff chart.' },
  ] },
  sales: { best: 'Best Grok bots for sales', picks: [
    { slug: 'pre-call-intelligence', why: 'Before a call, pulls your calendar, CRM, email and Slack into one short decision card. It only reads.' },
    { slug: 'prospect-drafts', why: 'Finds prospects in your area and industries and writes first-touch Gmail drafts in your voice. You send.' },
    { slug: 'salesforce-guide', why: 'Connects to your Salesforce step by step, then works pipeline and leads and sends a daily brief.' },
  ] },
  scheduled: { best: 'Best scheduled Grok bots', picks: [
    { slug: 'the-page', why: 'Checks three to five web pages each morning and stays silent until the thing you care about changes.' },
    { slug: 'whatsapper', why: 'Drafts WhatsApp replies in your voice, sends only the exact text you approve, and keeps an encrypted backup.' },
    { slug: 'knowledgemax', why: 'Every night, turns your Notion, Drive and saved links into searchable summaries with citations.' },
  ] },
  'agent-team': { best: 'Best Grok agent teams', picks: [
    { slug: 'team-builder-2-2', why: 'Sets up a small team of bots with clear lanes and no double work, and suggests improvements weekly.' },
    { slug: 'bot-change-reviewer', why: 'Reviews any rule or schedule change another bot proposes and gives a go, stop or fix-first verdict. You decide.' },
    { slug: 'scopie', why: 'Keeps a board of which bot owns what, flags blockers and late work, and sends the owner a short digest.' },
  ] },
};
