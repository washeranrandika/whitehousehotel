export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: "Celebrations" | "Venue Guide" | "Kitchen Notes" | "Events";
  publishedAt: Date;
  author: string;
  isFeatured: boolean;
  coverImage: string;
  content: string;
}

export const JOURNAL_POSTS: JournalArticle[] = [
  {
    id: "1",
    slug: "sri-lankan-wedding-cuisine",
    title: "The Art of the Sri Lankan Wedding Banquet",
    excerpt:
      "Discover the heirloom spices, hospitality rituals, and natural culinary craft behind an unforgettable Sri Lankan wedding feast.",
    category: "Celebrations",
    publishedAt: new Date("2025-12-15"),
    author: "White House Culinary Desk",
    isFeatured: true,
    coverImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    content: `<p>Sri Lankan weddings are remembered long after the final speech for the generosity and aroma of their banquet table. At White House Hotel &amp; Restaurant, every wedding feast is built completely from scratch using 100% natural, Halal-certified ingredients with zero artificial taste enhancers.</p><h2>The Centrepiece: Saffron Dum Biryani</h2><p>No grand celebration is complete without fragrant aged basmati layered with whole green cardamom, Ceylon cinnamon, cloves, and slow-braised chicken or mutton. Cooked under gentle steam, each grain absorbs natural spice aromatics without heaviness.</p><h2>Balancing Twelve Regional Accompaniments</h2><p>A thoughtfully composed Sri Lankan wedding buffet balances rich clay-pot curries with bright, refreshing counterpoints — crisp cashew curry, caramelised brinjal moju, pineapple tempered with mustard seed, and cooling mint raita.</p><h2>Sweet Heritage Endings</h2><p>Our pastry pass closes every reception with silky kithul-jaggery watalappam topped with roasted island cashews alongside fresh tropical fruit platters and Ceylon tea.</p>`,
  },
  {
    id: "2",
    slug: "planning-perfect-wedding-hall",
    title: "Choreographing a 500-Guest Ballroom Reception",
    excerpt:
      "From guest arrival under white colonnades to warm chandelier lighting, our events team shares timeless spatial planning notes.",
    category: "Venue Guide",
    publishedAt: new Date("2025-12-01"),
    author: "White House Events Team",
    isFeatured: false,
    coverImage: "/images/IMG_0998.PNG",
    content: `<p>Hosting 300 to 500 guests requires far more than floor area — it demands intuitive spatial flow so elders, families, and the bridal party feel comfortable at every moment.</p><h2>1. Separate Arrival, Reception &amp; Buffet Zones</h2><p>At White House, guests step from our 200-car courtyard beneath sunlit white colonnades directly into the dedicated Wedding Hall entrance. Keeping the silver-service buffet in our adjacent chandelier promenade ensures the main marble ballroom stays serene and uncluttered for photographs.</p><h2>2. Sightlines &amp; Acoustic Warmth</h2><p>Arrange round banquet tables with generous 1.8-metre aisles radiating toward the floral stage, allowing effortless service and unobstructed views during Poruwa, Nikah, or toast ceremonies.</p><h2>3. Lighting Transitions</h2><p>Begin with bright architectural daylight washes for the grand entrance, then dim chandeliers to a warm amber glow as dinner opens.</p>`,
  },
  {
    id: "3",
    slug: "top-10-seafood-dishes",
    title: "Coastal Catch & Pure Spices: Inside Our Halal Kitchen",
    excerpt:
      "How our Head of Chef builds deep Sri Lankan flavour profiles daily using whole roasted spices and zero artificial enhancers.",
    category: "Kitchen Notes",
    publishedAt: new Date("2025-11-20"),
    author: "Head of Chef · White House",
    isFeatured: false,
    coverImage: "/images/food/garlic_butter_prawns_1785926162414.png",
    content: `<p>Under the stewardship of owner Mr. Tikiri Kumara, our kitchen operates by a simple rule: if a flavour cannot be achieved through fresh produce, whole spices, and patient technique, it does not belong on our plates.</p><h2>Cast-Iron Seared Lagoon Prawns</h2><p>Fresh coastal prawns need minimal intervention — high heat in seasoned cast iron, crushed local garlic, cultured butter, flat-leaf parsley, and charred lemon juice right before service.</p><h2>Wok-Tossed Seafood Basmati</h2><p>Our lagoon seafood fried rice relies on natural aromatics: fresh pandan leaf, curry leaves crisped in coconut oil, tender calamari rings, and cracked black pepper rather than synthetic seasoning powders.</p>`,
  },
  {
    id: "4",
    slug: "celebrating-milestone-anniversaries",
    title: "Hosting Intimate Garden & Milestone Dinners",
    excerpt:
      "From sunset al fresco lawn tables to private chandelier rooms, how to stage an unhurried family celebration.",
    category: "Events",
    publishedAt: new Date("2025-11-05"),
    author: "White House Concierge",
    isFeatured: false,
    coverImage: "/images/outdoor-patio.jpg",
    content: `<p>Not every celebration calls for a 500-seat ballroom. Milestone anniversaries, homecomings, and engagement dinners shine brightest in spaces scaled for conversation.</p><h2>Golden Hour on the Garden Lawn</h2><p>Our bougainvillea-framed garden lawn accommodates private family tables beneath crimson parasols — ideal for late-afternoon high tea transitioning into a bespoke sharing dinner.</p><h2>Tailored Family Sharing Menus</h2><p>Work directly with our concierge desk to pre-select signature platters of saffron biryani, garlic butter prawns, and clay-pot curries served family-style at the table.</p>`,
  },
  {
    id: "5",
    slug: "award-winning-biryani-secret",
    title: "Slow Steam & Whole Saffron: Crafting Our Dum Biryani",
    excerpt:
      "A closer look at the spice roasting, marination, and sealed-vessel steaming behind White House's most requested dish.",
    category: "Kitchen Notes",
    publishedAt: new Date("2025-10-18"),
    author: "White House Culinary Desk",
    isFeatured: false,
    coverImage: "/images/food/chicken_biryani_1785926200420.png",
    content: `<p>Great biryani is an exercise in restraint and timing. Rather than overpowering the palate, every spice should remain distinct and fragrant.</p><h2>Overnight Natural Yoghurt Marinade</h2><p>We marinate Halal chicken cuts in house-set curd, crushed ginger, green chillies, fresh mint, and freshly ground garam masala roasted in small batches each morning.</p><h2>The Final Dum Seal</h2><p>Par-cooked aged basmati is layered over the braised meat with saffron-steeped milk and crisp golden shallots, then finished over low embers so the grains steam gently to fluffy perfection.</p>`,
  },
  {
    id: "6",
    slug: "corporate-event-planning-guide",
    title: "Executive Galas & Conferences: An Event Planner's Checklist",
    excerpt:
      "How corporate teams pair daytime AV presentations with polished evening Halal banquets and overnight executive stays.",
    category: "Events",
    publishedAt: new Date("2025-10-02"),
    author: "White House Events Team",
    isFeatured: false,
    coverImage: "/images/interior-dining.jpg",
    content: `<p>Successful corporate gatherings eliminate logistical friction for attendees from the moment they turn into the driveway.</p><h2>Effortless Arrival &amp; Overnight Suites</h2><p>With 200+ on-site courtyard parking bays and upstairs boutique suites for visiting speakers and directors, delegates stay focused without cross-town transfers.</p><h2>Wholesome Energy Through the Day</h2><p>Replace heavy processed catering with natural hopper stations, fresh coastal seafood buffets, and attentive tea service timed seamlessly around your agenda.</p>`,
  },
];
