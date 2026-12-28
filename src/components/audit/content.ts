// Copy for the sections under the free check. Facts must match the
// cumulus-rank-reporting public audit code (service, report and guards).

export const howItWorks = [
  {
    title: 'Find your business',
    body: 'Search for your Google listing, or type your details in by hand. We read the listing and your home page to suggest the services you offer. You check them, and choose up to three towns you cover.',
  },
  {
    title: 'Write up to 20 customer questions',
    body: 'We write up to 20 questions a customer might ask about your trade in those towns, such as who they would recommend for a job. We don’t add your business name to the questions. They’re written from your type of business, services and towns.',
  },
  {
    title: 'Ask ChatGPT',
    body: 'They all go to ChatGPT through an automated search from the UK. The answers usually come back in 1 to 3 minutes. You can wait on the page or come back to it later.',
  },
  {
    title: 'Score it and show rivals',
    body: 'You see how many answers include you and the businesses ChatGPT named instead. We email you a link to the full report, with every question, answer and source.',
  },
];

export const scoring = [
  {
    badge: 'Named 1st, 2nd…',
    tone: 'named',
    body: 'Your business name, or another name you trade under, appears in the answer. The number is your place among the businesses it names.',
  },
  {
    badge: 'Mentioned',
    tone: 'named',
    body: 'Your name is in the answer, but not as one of the businesses it lists in order, so it gets no place.',
  },
  {
    badge: 'Listed',
    tone: 'listed',
    body: 'The answer counts for you, but your name isn’t in its text. For example, it links to your website or shows your local listing.',
  },
  {
    badge: 'Missing',
    tone: 'missing',
    body: 'You aren’t in the answer at all. The report shows which business it named first instead.',
  },
  {
    badge: 'No answer',
    tone: 'listed',
    body: 'No answer came back for that question, so it isn’t counted in your score either way.',
  },
];

export const diySteps = [
  {
    title: 'Use a fresh chat',
    body: 'Open a temporary chat in ChatGPT, or use it while logged out, so your past chats and saved memories don’t steer the answer.',
  },
  {
    title: 'Ask the way a customer would',
    body: 'Leave your business name out. Try something like “Who would you recommend to fix a leaking roof in Weybridge?” Write five to ten of these across your main services and towns.',
  },
  {
    title: 'Write down what comes back',
    body: 'For each answer, note whether you were named, where you came in the list, whether it linked to your website, and who it named instead.',
  },
  {
    title: 'Look at the sources',
    body: 'Check which websites the answer links to. If the same directory or review site keeps coming up, make sure your business is on it and your details are right.',
  },
  {
    title: 'Try Google too',
    body: 'Search the same questions on Google from where your customers are. See whether an AI Overview appears at the top, and which businesses it mentions.',
  },
  {
    title: 'Repeat it every month',
    body: 'Use the same questions each time and keep your notes. One answer can be a fluke, so the trend over a few months tells you more.',
  },
];

export const faqs = [
  {
    q: 'What does the free check look at?',
    a: 'It asks ChatGPT up to 20 questions a customer might ask about your trade in the towns you cover, then reads each answer. It counts how many name your business or link to your website, which businesses it named instead, and which websites it relied on. The report shows how many questions were asked.',
  },
  {
    q: 'Why does it only check ChatGPT?',
    a: 'We built the free check around ChatGPT to keep it simple. Running each check costs us money, and sticking to one assistant keeps it free. When we work with you on AI search, we look further than ChatGPT. You can read how on our AI SEO page.',
    link: { text: 'our AI SEO page', href: '/services/ai-seo/' },
  },
  {
    q: 'Is it really free?',
    a: 'Yes, there is nothing to pay. To stop it being misused there are limits: three checks from one internet connection in 24 hours, and each business can be checked once a week. If you check the same business again within the week, you get the earlier result. One email address can get up to three full reports in 30 days. There is also a cap on checks each day, so if it is busy, try again later.',
  },
  {
    q: 'What happens to my details?',
    a: 'We use your business details to run the check and keep the results so we can send your report and follow up about it. If we email you a link to confirm your address, your report goes out once you’ve used it. We only send marketing emails if you tick the box, and we store a scrambled version of your IP address to stop the free check being misused. See our privacy notice.',
    link: { text: 'privacy notice', href: '/privacy/' },
  },
  {
    q: 'Why would I get different answers if I ran it again?',
    a: 'ChatGPT writes every answer fresh, and it can search the web as it goes, so the wording and the businesses it names can change from one day to the next. Treat the result as a snapshot of one day, not a fixed ranking.',
  },
  {
    q: 'I have my result. What should I do with it?',
    a: 'Start with the questions where you were missing and the businesses named instead, then look at the sites ChatGPT linked to most. Those pages are often where the gap is. If you would like help closing it, that is what our AI SEO service does.',
    link: { text: 'our AI SEO service', href: '/services/ai-seo/' },
  },
  {
    q: 'Does it work for businesses outside Surrey?',
    a: 'Yes. It works for local businesses anywhere in the UK. The questions are written for UK customers and the answers come from a UK search, so it isn’t set up for businesses outside the UK.',
  },
];

export const compare = {
  free: [
    'ChatGPT only',
    'Up to 20 questions, asked once',
    'Your score, the rivals named instead and the sites ChatGPT relied on',
    'Every question and answer in a full report, with the link sent by email',
    'You decide what to do next',
  ],
  us: [
    'We look at what AI assistants and Google’s AI Overviews say about you',
    'We fix what makes your website hard for AI to read, such as structured data and page structure',
    'We write pages that answer your customers’ questions directly',
    'We work on reviews, listings and the sites AI leans on',
    'We re-run the checks over time and show you what has changed',
  ],
};
