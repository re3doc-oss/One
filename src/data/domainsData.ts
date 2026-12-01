export type TldCategory =
  | 'Popular'
  | 'Tech & Dev'
  | 'Business'
  | 'Creative'
  | 'Country';

export interface TldPricingEntry {
  tld: string;
  category: TldCategory;
  firstYear: string;
  retail: string;
  renewal: string;
  transfer: string;
  saveBadge?: string;
  tag: string;
  promo?: boolean;
  icannFee?: boolean;
}

export const TLD_CATALOG: TldPricingEntry[] = [
  // Popular & Global Generic (18)
  { tld: '.com', category: 'Popular', firstYear: '$7.99', retail: '$19.99', renewal: '$19.99/yr', transfer: '$9.99', saveBadge: 'Save 60%', tag: 'Most Popular Worldwide', promo: true, icannFee: true },
  { tld: '.net', category: 'Popular', firstYear: '$11.49', retail: '$21.99', renewal: '$21.99/yr', transfer: '$11.99', saveBadge: 'Save 48%', tag: 'Networks & Infrastructure', promo: true, icannFee: true },
  { tld: '.org', category: 'Popular', firstYear: '$10.99', retail: '$20.99', renewal: '$20.99/yr', transfer: '$11.49', saveBadge: 'Save 48%', tag: 'Trusted Organizations', promo: true, icannFee: true },
  { tld: '.info', category: 'Popular', firstYear: '$4.49', retail: '$22.99', renewal: '$22.99/yr', transfer: '$18.99', saveBadge: 'Save 80%', tag: 'Information Hubs', promo: true, icannFee: true },
  { tld: '.xyz', category: 'Popular', firstYear: '$2.49', retail: '$14.99', renewal: '$14.99/yr', transfer: '$11.99', saveBadge: 'Save 83%', tag: 'Next-Gen & Creators', promo: true, icannFee: true },
  { tld: '.online', category: 'Popular', firstYear: '$1.99', retail: '$34.99', renewal: '$34.99/yr', transfer: '$26.99', saveBadge: 'Save 94%', tag: 'Digital Brands', promo: true, icannFee: true },
  { tld: '.site', category: 'Popular', firstYear: '$2.49', retail: '$29.99', renewal: '$29.99/yr', transfer: '$22.99', saveBadge: 'Save 92%', tag: 'Web Projects', promo: true, icannFee: true },
  { tld: '.cc', category: 'Popular', firstYear: '$8.99', retail: '$22.99', renewal: '$22.99/yr', transfer: '$18.99', saveBadge: 'Save 61%', tag: 'Short & Brandable', promo: true },
  { tld: '.club', category: 'Popular', firstYear: '$3.99', retail: '$18.99', renewal: '$18.99/yr', transfer: '$14.99', saveBadge: 'Save 79%', tag: 'Communities & Members', promo: true, icannFee: true },
  { tld: '.vip', category: 'Popular', firstYear: '$6.99', retail: '$21.99', renewal: '$21.99/yr', transfer: '$17.99', saveBadge: 'Save 68%', tag: 'Exclusive Brands', promo: true, icannFee: true },
  { tld: '.top', category: 'Popular', firstYear: '$1.99', retail: '$12.99', renewal: '$12.99/yr', transfer: '$9.99', saveBadge: 'Save 85%', tag: 'High-Growth Startups', promo: true, icannFee: true },
  { tld: '.life', category: 'Popular', firstYear: '$3.99', retail: '$29.99', renewal: '$29.99/yr', transfer: '$24.99', saveBadge: 'Save 87%', tag: 'Lifestyle & Coaching', promo: true, icannFee: true },
  { tld: '.world', category: 'Popular', firstYear: '$4.99', retail: '$32.99', renewal: '$32.99/yr', transfer: '$26.99', saveBadge: 'Save 85%', tag: 'Global Initiatives', promo: true, icannFee: true },
  { tld: '.space', category: 'Popular', firstYear: '$2.49', retail: '$24.99', renewal: '$24.99/yr', transfer: '$19.99', saveBadge: 'Save 90%', tag: 'Creative Studios', promo: true, icannFee: true },
  { tld: '.website', category: 'Popular', firstYear: '$2.49', retail: '$24.99', renewal: '$24.99/yr', transfer: '$19.99', saveBadge: 'Save 90%', tag: 'Instant Web Presence', promo: true, icannFee: true },
  { tld: '.today', category: 'Popular', firstYear: '$5.99', retail: '$24.99', renewal: '$24.99/yr', transfer: '$19.99', saveBadge: 'Save 76%', tag: 'Daily News & Updates', icannFee: true },
  { tld: '.mobi', category: 'Popular', firstYear: '$6.99', retail: '$24.99', renewal: '$24.99/yr', transfer: '$19.99', saveBadge: 'Save 72%', tag: 'Mobile Portals', icannFee: true },
  { tld: '.name', category: 'Popular', firstYear: '$7.99', retail: '$11.99', renewal: '$11.99/yr', transfer: '$9.99', saveBadge: 'Save 33%', tag: 'Personal Identity', icannFee: true },

  // Tech, SaaS, AI & Developers (22)
  { tld: '.io', category: 'Tech & Dev', firstYear: '$24.99', retail: '$44.99', renewal: '$44.99/yr', transfer: '$34.99', saveBadge: 'Save 44%', tag: 'Tech & SaaS Standard', promo: true },
  { tld: '.ai', category: 'Tech & Dev', firstYear: '$49.99', retail: '$69.99', renewal: '$69.99/yr', transfer: '$64.99', saveBadge: 'Save 29%', tag: 'AI & Machine Learning', promo: true },
  { tld: '.dev', category: 'Tech & Dev', firstYear: '$14.99', retail: '$22.99', renewal: '$22.99/yr', transfer: '$15.99', saveBadge: 'Save 35%', tag: 'Software Engineers', icannFee: true },
  { tld: '.app', category: 'Tech & Dev', firstYear: '$14.99', retail: '$21.99', renewal: '$21.99/yr', transfer: '$16.99', tag: 'Mobile & Web Apps', icannFee: true },
  { tld: '.tech', category: 'Tech & Dev', firstYear: '$4.99', retail: '$48.99', renewal: '$48.99/yr', transfer: '$38.99', saveBadge: 'Save 90%', tag: 'Startups & Hardware', promo: true, icannFee: true },
  { tld: '.cloud', category: 'Tech & Dev', firstYear: '$6.99', retail: '$24.99', renewal: '$24.99/yr', transfer: '$19.99', saveBadge: 'Save 72%', tag: 'Cloud Infrastructure', promo: true, icannFee: true },
  { tld: '.software', category: 'Tech & Dev', firstYear: '$12.99', retail: '$34.99', renewal: '$34.99/yr', transfer: '$27.99', saveBadge: 'Save 63%', tag: 'SaaS Products', icannFee: true },
  { tld: '.digital', category: 'Tech & Dev', firstYear: '$4.99', retail: '$32.99', renewal: '$32.99/yr', transfer: '$25.99', saveBadge: 'Save 85%', tag: 'Digital Products', promo: true, icannFee: true },
  { tld: '.systems', category: 'Tech & Dev', firstYear: '$8.99', retail: '$24.99', renewal: '$24.99/yr', transfer: '$19.99', saveBadge: 'Save 64%', tag: 'IT & Automation', icannFee: true },
  { tld: '.network', category: 'Tech & Dev', firstYear: '$8.99', retail: '$26.99', renewal: '$26.99/yr', transfer: '$21.99', saveBadge: 'Save 67%', tag: 'ISP & Node Networks', icannFee: true },
  { tld: '.codes', category: 'Tech & Dev', firstYear: '$14.99', retail: '$49.99', renewal: '$49.99/yr', transfer: '$39.99', saveBadge: 'Save 70%', tag: 'Developer Portals', icannFee: true },
  { tld: '.host', category: 'Tech & Dev', firstYear: '$7.99', retail: '$69.99', renewal: '$69.99/yr', transfer: '$54.99', saveBadge: 'Save 89%', tag: 'Cloud & Resellers', promo: true, icannFee: true },
  { tld: '.domains', category: 'Tech & Dev', firstYear: '$12.99', retail: '$34.99', renewal: '$34.99/yr', transfer: '$27.99', saveBadge: 'Save 63%', tag: 'Portfolios & Registrars', icannFee: true },
  { tld: '.engineer', category: 'Tech & Dev', firstYear: '$14.99', retail: '$34.99', renewal: '$34.99/yr', transfer: '$27.99', saveBadge: 'Save 57%', tag: 'Engineering Teams', icannFee: true },
  { tld: '.tools', category: 'Tech & Dev', firstYear: '$11.99', retail: '$34.99', renewal: '$34.99/yr', transfer: '$27.99', saveBadge: 'Save 66%', tag: 'Utilities & SaaS', icannFee: true },
  { tld: '.sh', category: 'Tech & Dev', firstYear: '$29.99', retail: '$44.99', renewal: '$44.99/yr', transfer: '$39.99', saveBadge: 'Save 33%', tag: 'Shell & CLI Apps' },
  { tld: '.gg', category: 'Tech & Dev', firstYear: '$39.99', retail: '$59.99', renewal: '$59.99/yr', transfer: '$49.99', saveBadge: 'Save 33%', tag: 'Gaming & Esports' },
  { tld: '.so', category: 'Tech & Dev', firstYear: '$39.99', retail: '$59.99', renewal: '$59.99/yr', transfer: '$49.99', saveBadge: 'Save 33%', tag: 'Modern Productivity' },
  { tld: '.is', category: 'Tech & Dev', firstYear: '$34.99', retail: '$49.99', renewal: '$49.99/yr', transfer: '$44.99', tag: 'Short Phrase Domains' },
  { tld: '.to', category: 'Tech & Dev', firstYear: '$29.99', retail: '$39.99', renewal: '$39.99/yr', transfer: '$34.99', tag: 'Short Link & Redirects' },
  { tld: '.run', category: 'Tech & Dev', firstYear: '$6.99', retail: '$24.99', renewal: '$24.99/yr', transfer: '$19.99', saveBadge: 'Save 72%', tag: 'Serverless & Runners', icannFee: true },
  { tld: '.build', category: 'Tech & Dev', firstYear: '$19.99', retail: '$64.99', renewal: '$64.99/yr', transfer: '$49.99', saveBadge: 'Save 69%', tag: 'Builders & Makers', icannFee: true },

  // Business, Commerce & Agencies (24)
  { tld: '.co', category: 'Business', firstYear: '$9.99', retail: '$29.99', renewal: '$29.99/yr', transfer: '$22.99', saveBadge: 'Save 67%', tag: 'Startups & Global Co.', promo: true },
  { tld: '.biz', category: 'Business', firstYear: '$5.99', retail: '$21.99', renewal: '$21.99/yr', transfer: '$16.99', saveBadge: 'Save 73%', tag: 'Registered Commerce', icannFee: true },
  { tld: '.store', category: 'Business', firstYear: '$3.99', retail: '$44.99', renewal: '$44.99/yr', transfer: '$34.99', saveBadge: 'Save 91%', tag: 'E-Commerce Flagship', promo: true, icannFee: true },
  { tld: '.shop', category: 'Business', firstYear: '$3.49', retail: '$36.99', renewal: '$36.99/yr', transfer: '$29.99', saveBadge: 'Save 91%', tag: 'Online Retail', promo: true, icannFee: true },
  { tld: '.pro', category: 'Business', firstYear: '$3.99', retail: '$19.99', renewal: '$19.99/yr', transfer: '$15.99', saveBadge: 'Save 80%', tag: 'Certified Pros', promo: true, icannFee: true },
  { tld: '.agency', category: 'Business', firstYear: '$7.99', retail: '$28.99', renewal: '$28.99/yr', transfer: '$22.99', saveBadge: 'Save 72%', tag: 'Marketing & Design', icannFee: true },
  { tld: '.company', category: 'Business', firstYear: '$6.99', retail: '$18.99', renewal: '$18.99/yr', transfer: '$14.99', saveBadge: 'Save 63%', tag: 'Corporate Entities', icannFee: true },
  { tld: '.inc', category: 'Business', firstYear: '$499.00', retail: '$1999.00', renewal: '$1999.00/yr', transfer: '$1799.00', saveBadge: 'Save 75%', tag: 'Incorporated Brands', icannFee: true },
  { tld: '.llc', category: 'Business', firstYear: '$14.99', retail: '$34.99', renewal: '$34.99/yr', transfer: '$27.99', saveBadge: 'Save 57%', tag: 'US & Global LLCs', icannFee: true },
  { tld: '.solutions', category: 'Business', firstYear: '$7.99', retail: '$24.99', renewal: '$24.99/yr', transfer: '$19.99', saveBadge: 'Save 68%', tag: 'B2B Services', icannFee: true },
  { tld: '.services', category: 'Business', firstYear: '$8.99', retail: '$29.99', renewal: '$29.99/yr', transfer: '$23.99', saveBadge: 'Save 70%', tag: 'Service Providers', icannFee: true },
  { tld: '.consulting', category: 'Business', firstYear: '$12.99', retail: '$34.99', renewal: '$34.99/yr', transfer: '$27.99', saveBadge: 'Save 63%', tag: 'Advisory Firms', icannFee: true },
  { tld: '.ventures', category: 'Business', firstYear: '$14.99', retail: '$49.99', renewal: '$49.99/yr', transfer: '$39.99', saveBadge: 'Save 70%', tag: 'VC & Funds', icannFee: true },
  { tld: '.capital', category: 'Business', firstYear: '$14.99', retail: '$49.99', renewal: '$49.99/yr', transfer: '$39.99', saveBadge: 'Save 70%', tag: 'Investment Groups', icannFee: true },
  { tld: '.partners', category: 'Business', firstYear: '$14.99', retail: '$49.99', renewal: '$49.99/yr', transfer: '$39.99', saveBadge: 'Save 70%', tag: 'Law & Accounting', icannFee: true },
  { tld: '.group', category: 'Business', firstYear: '$6.99', retail: '$21.99', renewal: '$21.99/yr', transfer: '$17.99', saveBadge: 'Save 68%', tag: 'Holdings & Teams', icannFee: true },
  { tld: '.global', category: 'Business', firstYear: '$14.99', retail: '$64.99', renewal: '$64.99/yr', transfer: '$52.99', saveBadge: 'Save 77%', tag: 'International Firms', icannFee: true },
  { tld: '.marketing', category: 'Business', firstYear: '$9.99', retail: '$32.99', renewal: '$32.99/yr', transfer: '$25.99', saveBadge: 'Save 70%', tag: 'Growth Teams', icannFee: true },
  { tld: '.finance', category: 'Business', firstYear: '$14.99', retail: '$49.99', renewal: '$49.99/yr', transfer: '$39.99', saveBadge: 'Save 70%', tag: 'Fintech & Tax', icannFee: true },
  { tld: '.trade', category: 'Business', firstYear: '$4.99', retail: '$24.99', renewal: '$24.99/yr', transfer: '$19.99', saveBadge: 'Save 80%', tag: 'Import & Export', promo: true, icannFee: true },
  { tld: '.ltd', category: 'Business', firstYear: '$7.99', retail: '$22.99', renewal: '$22.99/yr', transfer: '$18.99', saveBadge: 'Save 65%', tag: 'UK & Global Ltds', icannFee: true },
  { tld: '.enterprises', category: 'Business', firstYear: '$9.99', retail: '$32.99', renewal: '$32.99/yr', transfer: '$25.99', saveBadge: 'Save 70%', tag: 'Enterprise Groups', icannFee: true },
  { tld: '.industries', category: 'Business', firstYear: '$9.99', retail: '$32.99', renewal: '$32.99/yr', transfer: '$25.99', saveBadge: 'Save 70%', tag: 'Manufacturing', icannFee: true },
  { tld: '.exchange', category: 'Business', firstYear: '$12.99', retail: '$32.99', renewal: '$32.99/yr', transfer: '$25.99', saveBadge: 'Save 61%', tag: 'Trading & Markets', icannFee: true },

  // Creative, Media, Publishing & Education (18)
  { tld: '.studio', category: 'Creative', firstYear: '$9.99', retail: '$29.99', renewal: '$29.99/yr', transfer: '$23.99', saveBadge: 'Save 67%', tag: 'Design & Media', promo: true, icannFee: true },
  { tld: '.design', category: 'Creative', firstYear: '$12.99', retail: '$49.99', renewal: '$49.99/yr', transfer: '$39.99', saveBadge: 'Save 74%', tag: 'UI/UX Portfolios', icannFee: true },
  { tld: '.blog', category: 'Creative', firstYear: '$5.99', retail: '$27.99', renewal: '$27.99/yr', transfer: '$21.99', saveBadge: 'Save 79%', tag: 'Writers & Publishing', promo: true, icannFee: true },
  { tld: '.live', category: 'Creative', firstYear: '$4.49', retail: '$25.99', renewal: '$25.99/yr', transfer: '$19.99', saveBadge: 'Save 83%', tag: 'Streaming & Events', promo: true, icannFee: true },
  { tld: '.tv', category: 'Creative', firstYear: '$29.99', retail: '$39.99', renewal: '$39.99/yr', transfer: '$33.99', tag: 'Video & Broadcast' },
  { tld: '.media', category: 'Creative', firstYear: '$8.99', retail: '$32.99', renewal: '$32.99/yr', transfer: '$25.99', saveBadge: 'Save 73%', tag: 'Production Houses', icannFee: true },
  { tld: '.art', category: 'Creative', firstYear: '$4.99', retail: '$19.99', renewal: '$19.99/yr', transfer: '$15.99', saveBadge: 'Save 75%', tag: 'Galleries & Artists', promo: true, icannFee: true },
  { tld: '.photography', category: 'Creative', firstYear: '$8.99', retail: '$24.99', renewal: '$24.99/yr', transfer: '$19.99', saveBadge: 'Save 64%', tag: 'Visual Portfolios', icannFee: true },
  { tld: '.video', category: 'Creative', firstYear: '$8.99', retail: '$26.99', renewal: '$26.99/yr', transfer: '$21.99', saveBadge: 'Save 67%', tag: 'Creators & Reels', icannFee: true },
  { tld: '.music', category: 'Creative', firstYear: '$14.99', retail: '$29.99', renewal: '$29.99/yr', transfer: '$23.99', saveBadge: 'Save 50%', tag: 'Labels & Musicians', icannFee: true },
  { tld: '.press', category: 'Creative', firstYear: '$6.99', retail: '$59.99', renewal: '$59.99/yr', transfer: '$48.99', saveBadge: 'Save 88%', tag: 'Newsrooms & PR', promo: true, icannFee: true },
  { tld: '.news', category: 'Creative', firstYear: '$9.99', retail: '$26.99', renewal: '$26.99/yr', transfer: '$21.99', saveBadge: 'Save 63%', tag: 'Journalism', icannFee: true },
  { tld: '.zone', category: 'Creative', firstYear: '$8.99', retail: '$32.99', renewal: '$32.99/yr', transfer: '$25.99', saveBadge: 'Save 73%', tag: 'Hubs & Communities', icannFee: true },
  { tld: '.academy', category: 'Creative', firstYear: '$9.99', retail: '$32.99', renewal: '$32.99/yr', transfer: '$25.99', saveBadge: 'Save 70%', tag: 'Courses & EdTech', icannFee: true },
  { tld: '.guide', category: 'Creative', firstYear: '$8.99', retail: '$32.99', renewal: '$32.99/yr', transfer: '$25.99', saveBadge: 'Save 73%', tag: 'Docs & Tutorials', icannFee: true },
  { tld: '.works', category: 'Creative', firstYear: '$8.99', retail: '$29.99', renewal: '$29.99/yr', transfer: '$23.99', saveBadge: 'Save 70%', tag: 'Showcases', icannFee: true },
  { tld: '.bio', category: 'Creative', firstYear: '$14.99', retail: '$59.99', renewal: '$59.99/yr', transfer: '$48.99', saveBadge: 'Save 75%', tag: 'Creator Profiles', icannFee: true },
  { tld: '.ink', category: 'Creative', firstYear: '$5.99', retail: '$29.99', renewal: '$29.99/yr', transfer: '$23.99', saveBadge: 'Save 80%', tag: 'Print & Editorial', promo: true, icannFee: true },

  // Country & Regional ccTLDs (32 Worldwide)
  { tld: '.co.uk', category: 'Country', firstYear: '$6.99', retail: '$12.99', renewal: '$12.99/yr', transfer: '$0.00', saveBadge: 'Save 46%', tag: 'United Kingdom', promo: true },
  { tld: '.uk', category: 'Country', firstYear: '$6.99', retail: '$12.99', renewal: '$12.99/yr', transfer: '$0.00', tag: 'United Kingdom' },
  { tld: '.us', category: 'Country', firstYear: '$4.99', retail: '$11.99', renewal: '$11.99/yr', transfer: '$9.99', saveBadge: 'Save 58%', tag: 'United States', promo: true },
  { tld: '.ca', category: 'Country', firstYear: '$10.99', retail: '$14.99', renewal: '$14.99/yr', transfer: '$11.99', tag: 'Canada' },
  { tld: '.de', category: 'Country', firstYear: '$6.49', retail: '$10.99', renewal: '$10.99/yr', transfer: '$7.99', saveBadge: 'Save 41%', tag: 'Germany' },
  { tld: '.eu', category: 'Country', firstYear: '$5.99', retail: '$11.99', renewal: '$11.99/yr', transfer: '$8.99', saveBadge: 'Save 50%', tag: 'European Union' },
  { tld: '.au', category: 'Country', firstYear: '$11.99', retail: '$17.99', renewal: '$17.99/yr', transfer: '$14.99', saveBadge: 'Save 33%', tag: 'Australia' },
  { tld: '.com.au', category: 'Country', firstYear: '$11.99', retail: '$17.99', renewal: '$17.99/yr', transfer: '$14.99', saveBadge: 'Save 33%', tag: 'Australia Business' },
  { tld: '.pk', category: 'Country', firstYear: '$14.99', retail: '$19.99', renewal: '$19.99/yr', transfer: '$16.99', saveBadge: 'Save 25%', tag: 'Pakistan (.pk)', promo: true },
  { tld: '.com.pk', category: 'Country', firstYear: '$14.99', retail: '$19.99', renewal: '$19.99/yr', transfer: '$16.99', tag: 'Pakistan Commerce' },
  { tld: '.in', category: 'Country', firstYear: '$6.99', retail: '$11.99', renewal: '$11.99/yr', transfer: '$9.99', saveBadge: 'Save 42%', tag: 'India', promo: true },
  { tld: '.co.in', category: 'Country', firstYear: '$5.99', retail: '$10.99', renewal: '$10.99/yr', transfer: '$8.99', saveBadge: 'Save 45%', tag: 'India Commercial' },
  { tld: '.ae', category: 'Country', firstYear: '$34.99', retail: '$44.99', renewal: '$44.99/yr', transfer: '$39.99', saveBadge: 'Save 22%', tag: 'United Arab Emirates' },
  { tld: '.fr', category: 'Country', firstYear: '$8.49', retail: '$12.99', renewal: '$12.99/yr', transfer: '$9.99', saveBadge: 'Save 35%', tag: 'France' },
  { tld: '.nl', category: 'Country', firstYear: '$7.99', retail: '$12.99', renewal: '$12.99/yr', transfer: '$9.99', saveBadge: 'Save 38%', tag: 'Netherlands' },
  { tld: '.es', category: 'Country', firstYear: '$7.99', retail: '$12.99', renewal: '$12.99/yr', transfer: '$9.99', saveBadge: 'Save 38%', tag: 'Spain' },
  { tld: '.it', category: 'Country', firstYear: '$7.99', retail: '$12.99', renewal: '$12.99/yr', transfer: '$9.99', saveBadge: 'Save 38%', tag: 'Italy' },
  { tld: '.ch', category: 'Country', firstYear: '$12.99', retail: '$17.99', renewal: '$17.99/yr', transfer: '$14.99', saveBadge: 'Save 28%', tag: 'Switzerland' },
  { tld: '.se', category: 'Country', firstYear: '$14.99', retail: '$21.99', renewal: '$21.99/yr', transfer: '$17.99', tag: 'Sweden' },
  { tld: '.no', category: 'Country', firstYear: '$14.99', retail: '$21.99', renewal: '$21.99/yr', transfer: '$17.99', tag: 'Norway' },
  { tld: '.jp', category: 'Country', firstYear: '$29.99', retail: '$44.99', renewal: '$44.99/yr', transfer: '$36.99', saveBadge: 'Save 33%', tag: 'Japan' },
  { tld: '.sg', category: 'Country', firstYear: '$34.99', retail: '$44.99', renewal: '$44.99/yr', transfer: '$39.99', tag: 'Singapore' },
  { tld: '.nz', category: 'Country', firstYear: '$17.99', retail: '$24.99', renewal: '$24.99/yr', transfer: '$19.99', tag: 'New Zealand' },
  { tld: '.ie', category: 'Country', firstYear: '$16.99', retail: '$24.99', renewal: '$24.99/yr', transfer: '$19.99', tag: 'Ireland' },
  { tld: '.pl', category: 'Country', firstYear: '$8.99', retail: '$19.99', renewal: '$19.99/yr', transfer: '$14.99', saveBadge: 'Save 55%', tag: 'Poland' },
  { tld: '.br', category: 'Country', firstYear: '$14.99', retail: '$24.99', renewal: '$24.99/yr', transfer: '$19.99', tag: 'Brazil (.com.br / .br)' },
  { tld: '.mx', category: 'Country', firstYear: '$24.99', retail: '$39.99', renewal: '$39.99/yr', transfer: '$34.99', saveBadge: 'Save 38%', tag: 'Mexico' },
  { tld: '.za', category: 'Country', firstYear: '$9.99', retail: '$14.99', renewal: '$14.99/yr', transfer: '$11.99', saveBadge: 'Save 33%', tag: 'South Africa' },
  { tld: '.my', category: 'Country', firstYear: '$24.99', retail: '$34.99', renewal: '$34.99/yr', transfer: '$29.99', tag: 'Malaysia' },
  { tld: '.ph', category: 'Country', firstYear: '$39.99', retail: '$49.99', renewal: '$49.99/yr', transfer: '$44.99', tag: 'Philippines' },
  { tld: '.hk', category: 'Country', firstYear: '$24.99', retail: '$34.99', renewal: '$34.99/yr', transfer: '$29.99', tag: 'Hong Kong' },
  { tld: '.me', category: 'Country', firstYear: '$8.99', retail: '$21.99', renewal: '$21.99/yr', transfer: '$17.99', saveBadge: 'Save 59%', tag: 'Personal & Montenegro', promo: true },
];

export function getTldEntry(tldOrSlug: string): TldPricingEntry | undefined {
  const clean = tldOrSlug.trim().toLowerCase();
  const normalized = clean.startsWith('.') ? clean : `.${clean}`;
  return TLD_CATALOG.find((t) => t.tld.toLowerCase() === normalized);
}

export function tldToSlug(tld: string): string {
  return tld.replace(/^\./, '').toLowerCase();
}

export function isIcannApplicableDomain(domainOrTld: string): boolean {
  const lower = domainOrTld.toLowerCase();
  const matched = [...TLD_CATALOG]
    .sort((a, b) => b.tld.length - a.tld.length)
    .find((t) => lower.endsWith(t.tld));
  if (matched) return Boolean(matched.icannFee);
  // Default ICANN fee for generic non-2-letter TLDs
  const parts = lower.split('.');
  const last = parts[parts.length - 1] || '';
  return last.length > 2;
}

export function generateBrandVariations(base: string): string[] {
  const clean = base.replace(/[^a-z0-9-]/gi, '').toLowerCase() || 'brand';
  return [
    `get${clean}.com`,
    `${clean}hq.com`,
    `try${clean}.io`,
    `${clean}app.com`,
    `${clean}labs.ai`,
    `my${clean}.co`,
  ];
}

export const TAKEN_SAMPLE_DOMAINS = new Set([
  'hostxeon.com',
  'google.com',
  'namecheap.com',
  'example.com',
]);

export function parseDomainQuery(raw: string): {
  base: string;
  requestedTld: string;
  exactDomain: string;
} {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0]
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-.]/g, '');

  if (!cleaned) {
    return {
      base: 'mybrand',
      requestedTld: '.com',
      exactDomain: 'mybrand.com',
    };
  }

  const dotIdx = cleaned.indexOf('.');
  if (dotIdx > 0) {
    const base = cleaned.slice(0, dotIdx);
    const tld = cleaned.slice(dotIdx);
    const matched = TLD_CATALOG.find((t) => t.tld === tld);
    const finalTld = matched ? matched.tld : tld.length >= 2 ? tld : '.com';
    return {
      base,
      requestedTld: finalTld,
      exactDomain: `${base}${finalTld}`,
    };
  }

  return {
    base: cleaned,
    requestedTld: '.com',
    exactDomain: `${cleaned}.com`,
  };
}

export function isDomainAvailable(domain: string): boolean {
  const normalized = domain.toLowerCase();
  if (TAKEN_SAMPLE_DOMAINS.has(normalized)) return false;
  return true;
}
