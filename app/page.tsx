import { LeadTable, type Lead } from '@/components/LeadTable';
import { SearchSimulation } from '@/components/SearchSimulation';

const leads: Lead[] = [
  {
    name: 'Ali Abdaal',
    platform: 'YouTube',
    link: 'https://www.youtube.com/@aliabdaal',
    bio: 'Doctor-turned-creator teaching productivity, YouTube, and building online businesses. Sells courses and digital products.',
    email: 'Business email available via YouTube About page',
    message:
      'Loved your content on creator businesses. I help digital-product creators identify high-intent leads using free search workflows (Google, YouTube, and marketplace signals). 10-min audit showing 30+ prospects in your niche?interested?'
  },
  {
    name: 'Vanessa Lau',
    platform: 'Instagram',
    link: 'https://www.instagram.com/vanessalau.co/',
    bio: 'Social media and course creator coach. Teaches audience growth and offers digital programs.',
    email: 'Not publicly listed ? use website contact form',
    message:
      'Your coaching funnels are strong on Instagram. I can surface warm leads (coaches/course buyers) using free search operators and IG bio link mapping?no paid tools. Quick sample list ready to share.'
  },
  {
    name: 'Justin Welsh',
    platform: 'X (Twitter)',
    link: 'https://x.com/justinwelsh',
    bio: 'Solopreneur building repeatable creator systems. Sells digital products and a course.',
    email: 'Contact via website form',
    message:
      'I analyze creator audiences to find purchase-ready prospects for digital products using only free methods (Google, X search, newsletters). I can deliver 50+ verified prospects weekly?want a quick pilot?'
  },
  {
    name: 'Codie Sanchez',
    platform: 'YouTube',
    link: 'https://www.youtube.com/@CodieSanchezCT',
    bio: 'Contrarian Thinking: acquisitions, small businesses, and monetization. Courses and community offers.',
    email: 'Business email available via YouTube About page',
    message:
      'Your SMB acquisition content attracts operators. I map community and course buyers via free sources (YouTube About, LinkedIn bios, marketplace listings) to feed targeted outreach?happy to share a 1-page sample.'
  },
  {
    name: 'Sahil Bloom',
    platform: 'X (Twitter)',
    link: 'https://x.com/SahilBloom',
    bio: 'Investor and creator. Teaches business/finance concepts and sells digital products/courses.',
    email: 'Contact via website form',
    message:
      'I can compile a clean, permission-friendly list of high-intent prospects who actively engage with your threads and course topics?sourced via free tools only. Can I send 20 for review?'
  }
];

export default function Page() {
  return (
    <main className="container">
      <header className="header">
        <div>
          <div className="kicker">Client-Finding AI Assistant</div>
          <div className="h1">Free Tools Version</div>
          <div className="subtle">No paid databases or APIs. Google + platform-native + free extensions.</div>
        </div>
      </header>

      <SearchSimulation />

      <div style={{ height: 16 }} />

      <LeadTable leads={leads} />
    </main>
  );
}
