import { Article, CommunityPost, Deal, NavSection, Video } from "@/lib/types";

export const navSections: NavSection[] = [
  {
    title: "Home",
    slug: "",
    description: "Top stories, reviews, guides, and videos from across TechVerse.",
    categories: [],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "News & Updates",
    slug: "news-updates",
    description: "Fast-moving stories across AI, mobile, software, and the wider tech industry.",
    categories: [
      "Breaking Tech News",
      "AI & Future Tech",
      "Mobile News",
      "PC & Hardware News",
      "Software Updates",
      "Industry Trends"
    ],
    image: "https://images.unsplash.com/photo-1516321310764-8d66d6c3a3b1?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Product Reviews",
    slug: "product-reviews",
    description: "Hands-on reviews built around real use, measurable value, and buying clarity.",
    categories: [
      "Smartphones",
      "Laptops",
      "PC Components",
      "Accessories",
      "Smart Gadgets",
      "Wearables"
    ],
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Software Hub",
    slug: "software-hub",
    description: "The best apps, AI tools, security platforms, and SaaS picks for work and life.",
    categories: [
      "Productivity Tools",
      "AI Tools",
      "Security Software",
      "Mobile Apps",
      "SaaS Reviews"
    ],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Buying Guides",
    slug: "buying-guides",
    description: "Curated recommendations for budgets, premium builds, gaming, and productivity.",
    categories: [
      "Best Under Budget",
      "Premium Picks",
      "Student Tech",
      "Gaming Setups",
      "Professional Tools"
    ],
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Tutorials & How-To",
    slug: "tutorials-how-to",
    description: "Actionable guides for troubleshooting, setup, and better day-to-day tech habits.",
    categories: [
      "Troubleshooting",
      "Windows Guides",
      "Mac Guides",
      "Android Guides",
      "iPhone Guides",
      "Smart Home Setup"
    ],
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Comparisons",
    slug: "comparisons",
    description: "Clear side-by-side breakdowns for hardware, software, operating systems, and AI.",
    categories: [
      "Product vs Product",
      "Software vs Software",
      "OS Comparisons",
      "AI Tool Comparisons"
    ],
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Deals & Discounts",
    slug: "deals-discounts",
    description: "Fresh tech deals from major stores and trusted software brands.",
    categories: ["Amazon Deals", "Flipkart Deals", "Software Discounts", "Seasonal Offers"],
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "YouTube Channel",
    slug: "youtube-channel",
    description: "Video-first reviews, tutorials, shorts, and livestreams from TechVerse.",
    categories: ["Latest Videos", "Reviews", "Tutorials", "Shorts", "Live Streams"],
    image: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Community",
    slug: "community",
    description: "Discussion-driven feedback, user reviews, and practical advice from readers.",
    categories: ["User Reviews", "Forums", "Q&A", "Tech Discussions"],
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80"
  }
];

export const articles: Article[] = [
  {
    slug: "ai-assistants-are-shifting-from-chat-to-actions",
    title: "AI Assistants Are Shifting From Chat to Real Workflows",
    excerpt: "The next wave of AI tools is less about answering prompts and more about taking actions across apps, documents, and research tasks.",
    section: "news-updates",
    category: "AI & Future Tech",
    author: "Maya Chen",
    authorRole: "AI editor",
    publishedAt: "2026-05-20",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    body: [
      "AI tooling is moving beyond chat windows and into the flow of work. Instead of only summarizing information, modern assistants now retrieve sources, compare options, prepare drafts, and coordinate tasks across software stacks.",
      "That shift matters because users increasingly care about outcomes rather than model novelty. A good assistant is becoming less of a chatbot and more of an operations layer that connects research, planning, and execution.",
      "For publishers and reviewers, this creates a new coverage category: how well a product actually helps someone complete meaningful work in context."
    ],
    keyPoints: [
      "AI products are being evaluated by workflow impact, not just model quality.",
      "Tool integration and reliability now matter as much as speed.",
      "Readers need practical comparisons that map to real jobs to be done."
    ]
  },
  {
    slug: "best-camera-phone-trends-this-year",
    title: "Camera Phones Are Winning With Smarter Processing, Not Bigger Sensors Alone",
    excerpt: "Flagship phone imaging now depends as much on computational tuning and consistency as on raw hardware size.",
    section: "product-reviews",
    category: "Smartphones",
    author: "Aarav Patel",
    authorRole: "Mobile reviewer",
    publishedAt: "2026-05-18",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    body: [
      "The best phone cameras have become balanced systems. Low-light performance, skin tone handling, stabilization, and shot-to-shot consistency now separate great devices from merely impressive spec sheets.",
      "Reviewing a smartphone camera in 2026 means testing edge cases. Fast motion, backlit portraits, night video, and social-ready exports are often more revealing than controlled studio scenes."
    ],
    keyPoints: [
      "Consistency matters more than peak image quality.",
      "Video stabilization remains a major differentiator.",
      "AI image processing can improve or over-process results depending on brand tuning."
    ]
  },
  {
    slug: "windows-cleanup-guide-for-faster-boot-times",
    title: "How to Clean Up Windows for Faster Boot Times",
    excerpt: "A practical guide to startup apps, storage cleanup, and hidden settings that noticeably improve a sluggish Windows laptop.",
    section: "tutorials-how-to",
    category: "Windows Guides",
    author: "Jordan Blake",
    authorRole: "Platform writer",
    publishedAt: "2026-05-14",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&w=1200&q=80",
    body: [
      "Windows performance issues often come from clutter rather than weak hardware. Excess startup items, storage pressure, and outdated drivers can stretch boot time and reduce responsiveness.",
      "A good tune-up starts with visibility. Users should identify background processes, disable unnecessary startup apps, and free up fast storage before moving to more advanced fixes."
    ],
    keyPoints: [
      "Disable high-impact startup apps first.",
      "Keep at least 15 to 20 percent storage free on SSDs.",
      "Driver and BIOS updates can solve unexplained slowdowns."
    ]
  },
  {
    slug: "budget-laptops-that-dont-feel-budget",
    title: "The Best Budget Laptops That Do Not Feel Cheap",
    excerpt: "These picks prioritize display quality, keyboard comfort, and day-to-day smoothness instead of misleading spec inflation.",
    section: "buying-guides",
    category: "Best Under Budget",
    author: "Sofia Reyes",
    authorRole: "Buying guides editor",
    publishedAt: "2026-05-19",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    body: [
      "Budget laptops often look similar on paper, but the experience changes dramatically depending on thermal behavior, screen brightness, and input quality.",
      "The strongest value picks are the ones that keep the compromises hidden during daily work. That means responsive SSD storage, enough memory for browser-heavy workflows, and a chassis that feels trustworthy."
    ],
    keyPoints: [
      "A good keyboard and screen outlast small CPU differences.",
      "16GB RAM is becoming the sweet spot for longevity.",
      "Battery life claims are usually less useful than real mixed-use testing."
    ]
  },
  {
    slug: "chatbot-vs-agentic-tools",
    title: "Chatbots vs Agentic Tools: What Actually Changes for Users?",
    excerpt: "The line between conversational AI and agent-style software is getting blurrier, but the user experience is still very different.",
    section: "comparisons",
    category: "AI Tool Comparisons",
    author: "Noah Kim",
    authorRole: "AI analyst",
    publishedAt: "2026-05-16",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
    body: [
      "Chatbots are optimized for dialogue. Agentic products are optimized for completion. That distinction affects reliability, transparency, and the kinds of tasks a tool should be trusted to handle.",
      "For most users, the main question is not whether a tool sounds smart. It is whether the product keeps context, shows its work, and fails gracefully."
    ],
    keyPoints: [
      "Conversational fluency is not the same as task reliability.",
      "Trust increases when tools expose steps and sources.",
      "The right choice depends on whether you need brainstorming or execution."
    ]
  },
  {
    slug: "password-managers-worth-paying-for",
    title: "Are Premium Password Managers Still Worth Paying For?",
    excerpt: "Built-in browser solutions are improving, but paid password managers still offer stronger sharing, auditing, and recovery options.",
    section: "software-hub",
    category: "Security Software",
    author: "Priya Nair",
    authorRole: "Security writer",
    publishedAt: "2026-05-17",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    body: [
      "Security tools are easiest to recommend when they reduce friction. The best password managers do exactly that by making strong login habits automatic across devices and teams.",
      "Premium tiers earn their price when they include breach alerts, secure sharing, emergency access, and clear admin controls for families or small businesses."
    ],
    keyPoints: [
      "The right tool depends on your sharing and recovery needs.",
      "Browser password stores are convenient but often limited.",
      "Security products should be judged by recovery design as much as encryption claims."
    ]
  },
  {
    slug: "gpu-upgrade-timing-for-creators-and-gamers",
    title: "When a GPU Upgrade Makes Sense for Creators and Gamers",
    excerpt: "A smart GPU upgrade is about workloads, frame targets, codec support, and power limits, not just chasing the newest release.",
    section: "news-updates",
    category: "PC & Hardware News",
    author: "Liam Foster",
    authorRole: "PC hardware editor",
    publishedAt: "2026-05-13",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80",
    body: [
      "Creators and gamers often look at upgrade decisions differently, but both groups benefit from the same process: identify bottlenecks, define target outcomes, and calculate total platform impact.",
      "A GPU that is overkill for a current monitor or export pipeline may be worse value than balancing storage, cooling, or CPU performance first."
    ],
    keyPoints: [
      "Refresh rate targets matter for gaming value.",
      "Video encoders and VRAM matter for creative apps.",
      "Total system balance beats isolated component spending."
    ]
  },
  {
    slug: "creator-laptops-vs-gaming-laptops",
    title: "Creator Laptops vs Gaming Laptops: Which One Ages Better?",
    excerpt: "They often share core components, but display tuning, battery behavior, and acoustics change the ownership experience.",
    section: "comparisons",
    category: "Product vs Product",
    author: "Elena Ross",
    authorRole: "Review lab lead",
    publishedAt: "2026-05-15",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
    body: [
      "Gaming laptops emphasize peak bursts of performance. Creator laptops tend to focus more on screen accuracy, thermals under sustained loads, and quieter professional use.",
      "The better long-term buy depends on whether your workflow rewards portability and consistency more than raw frame-rate overhead."
    ],
    keyPoints: [
      "Displays often define the day-to-day difference.",
      "Creator laptops usually optimize better for meetings and travel.",
      "Gaming laptops can offer stronger raw value if noise is not a concern."
    ]
  },
  {
    slug: "android-privacy-settings-worth-changing",
    title: "Five Android Privacy Settings Worth Changing Right Away",
    excerpt: "A small privacy tune-up can sharply reduce background tracking, lock screen leakage, and app permission creep.",
    section: "tutorials-how-to",
    category: "Android Guides",
    author: "Tessa Moore",
    authorRole: "Mobile how-to writer",
    publishedAt: "2026-05-21",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?auto=format&fit=crop&w=1200&q=80",
    body: [
      "Modern Android phones ship with strong privacy controls, but many remain buried in settings menus that most people never revisit after setup.",
      "A quick review of permissions, ad personalization, and lock-screen visibility can meaningfully improve privacy without harming convenience."
    ],
    keyPoints: [
      "Location access should be temporary whenever possible.",
      "Lock-screen content previews are often the easiest privacy win.",
      "Unused app permissions tend to accumulate over time."
    ]
  },
  {
    slug: "best-ai-note-taking-apps-for-meetings",
    title: "Best AI Note-Taking Apps for Meetings, Ranked by Clarity",
    excerpt: "The best meeting assistants do more than transcribe. They summarize, structure, and make follow-up tasks easier to trust.",
    section: "software-hub",
    category: "AI Tools",
    author: "Rina Das",
    authorRole: "Productivity tools editor",
    publishedAt: "2026-05-22",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    body: [
      "Meeting assistants are now judged by how quickly someone can move from discussion to action. That means strong highlights, accurate task extraction, and useful search after the call ends.",
      "Transcription quality still matters, but formatting discipline and dependable summaries often make a bigger day-to-day difference."
    ],
    keyPoints: [
      "Structure beats raw transcription for most teams.",
      "Trust rises when tools link summaries back to source moments.",
      "Calendar and task integrations are now table stakes."
    ]
  },
  {
    slug: "midrange-smartwatch-review-week",
    title: "A Midrange Smartwatch After 7 Days: Better Battery, Still Weak Coaching",
    excerpt: "This wearable nails comfort and battery life, but its health insights still lag behind the best premium competitors.",
    section: "product-reviews",
    category: "Wearables",
    author: "Kira Lawson",
    authorRole: "Wearables reviewer",
    publishedAt: "2026-05-21",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=1200&q=80",
    body: [
      "The midrange wearable market has become more competitive because comfort, battery life, and reliable notifications now matter more than novelty sensors for many buyers.",
      "This watch gets the basics right, but its coaching ecosystem and companion app design still need work before it becomes an easy default recommendation."
    ],
    keyPoints: [
      "Battery performance is a genuine strength.",
      "Comfort is strong enough for sleep tracking.",
      "Health guidance remains too generic."
    ]
  },
  {
    slug: "student-tech-setup-under-1000",
    title: "A Complete Student Tech Setup Under $1,000",
    excerpt: "A realistic college-ready bundle means balancing the laptop, earbuds, charger, and storage without wasting money on flashy extras.",
    section: "buying-guides",
    category: "Student Tech",
    author: "Marcus Hale",
    authorRole: "Campus tech contributor",
    publishedAt: "2026-05-22",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    body: [
      "A student setup should be optimized for endurance, not just specifications. Battery life, portability, webcam quality, and repairability tend to matter more over a school year than headline benchmark wins.",
      "The strongest bundles save money by investing in the core machine and choosing accessories that solve everyday friction."
    ],
    keyPoints: [
      "The laptop should take most of the budget.",
      "A fast charger and backup SSD quietly add a lot of value.",
      "Weight matters more than people expect across a semester."
    ]
  },
  {
    slug: "mac-clean-desktop-automation-guide",
    title: "How to Build a Cleaner Mac Workflow With Desktop Automation",
    excerpt: "Use Focus modes, file actions, and lightweight automations to cut visual clutter and reduce repeated tasks on macOS.",
    section: "tutorials-how-to",
    category: "Mac Guides",
    author: "Leah Bennett",
    authorRole: "Mac productivity writer",
    publishedAt: "2026-05-22",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    body: [
      "Desktop clutter often reflects workflow friction. Mac users can reclaim focus by automating repetitive downloads, using app-specific Focus rules, and tightening up Finder defaults.",
      "These changes are small on their own, but together they make a machine feel calmer and more deliberate."
    ],
    keyPoints: [
      "Automate the messy folders first.",
      "Focus modes work best when they hide, not just mute.",
      "Visual calm improves task switching more than most tweaks."
    ]
  }
];

export const videos: Video[] = [
  {
    id: "vid-1",
    title: "Top 5 AI Tools That Save Real Time Every Week",
    category: "Tutorials",
    duration: "11:42",
    publishedAt: "2026-05-18",
    description: "A practical walkthrough of AI apps that help with note-taking, research, scheduling, and writing workflows.",
    thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80",
    views: "182K views"
  },
  {
    id: "vid-2",
    title: "Laptop Buying Guide 2026: Avoid These Costly Mistakes",
    category: "Reviews",
    duration: "14:05",
    publishedAt: "2026-05-16",
    description: "What actually matters when buying a laptop for college, creative work, or gaming.",
    thumbnail: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80",
    views: "96K views"
  },
  {
    id: "vid-3",
    title: "Shorts: 3 Hidden Android Features You Should Turn On",
    category: "Shorts",
    duration: "0:54",
    publishedAt: "2026-05-15",
    description: "Three fast Android tweaks that improve privacy, battery, and usability.",
    thumbnail: "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?auto=format&fit=crop&w=1200&q=80",
    views: "221K views"
  },
  {
    id: "vid-4",
    title: "Studio Tour: The Gear Behind TechVerse Reviews",
    category: "Latest Videos",
    duration: "9:20",
    publishedAt: "2026-05-21",
    description: "A behind-the-scenes look at the cameras, lights, test rigs, and audio setup used in production.",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    views: "41K views"
  },
  {
    id: "vid-5",
    title: "Live Stream Recap: Best Creator Laptops This Season",
    category: "Live Streams",
    duration: "37:11",
    publishedAt: "2026-05-19",
    description: "A rapid-fire Q&A and shortlist discussion for editors, designers, and video teams.",
    thumbnail: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80",
    views: "17K views"
  }
];

export const deals: Deal[] = [
  { id: "deal-1", title: "Noise-cancelling wireless earbuds", store: "Amazon", savings: "28% off", price: "$89", category: "Accessories", expiresAt: "Ends tonight" },
  { id: "deal-2", title: "Ultrabook productivity laptop", store: "Flipkart", savings: "18% off", price: "$749", category: "Laptops", expiresAt: "2 days left" },
  { id: "deal-3", title: "Team password manager annual plan", store: "Software Store", savings: "35% off", price: "$39/user", category: "Software Discounts", expiresAt: "Weekend sale" },
  { id: "deal-4", title: "4TB creator SSD", store: "Amazon", savings: "22% off", price: "$209", category: "PC Components", expiresAt: "Limited stock" },
  { id: "deal-5", title: "Smart home starter bundle", store: "Flipkart", savings: "31% off", price: "$129", category: "Smart Gadgets", expiresAt: "Ends in 6 hours" }
];

export const communityPosts: CommunityPost[] = [
  {
    id: "post-1",
    title: "Best upgrade path for a 3-year-old gaming PC?",
    author: "FramePilot",
    replies: 24,
    likes: 63,
    category: "Forums",
    excerpt: "Trying to decide whether to upgrade GPU first or move to a new platform."
  },
  {
    id: "post-2",
    title: "Which AI note-taking tool actually works in meetings?",
    author: "ClarityLoop",
    replies: 16,
    likes: 41,
    category: "Q&A",
    excerpt: "Looking for a dependable meeting assistant with clean summaries and search."
  },
  {
    id: "post-3",
    title: "Reader review: a month with a budget smartwatch",
    author: "NexaUser",
    replies: 9,
    likes: 27,
    category: "User Reviews",
    excerpt: "Surprisingly solid battery life, but notifications still need work."
  },
  {
    id: "post-4",
    title: "MacBook Air or gaming laptop for a design student?",
    author: "PixelDorm",
    replies: 33,
    likes: 79,
    category: "Tech Discussions",
    excerpt: "Trying to balance portability, Adobe apps, and occasional gaming."
  },
  {
    id: "post-5",
    title: "Show us your under-desk cable management setup",
    author: "TidyBytes",
    replies: 12,
    likes: 54,
    category: "Forums",
    excerpt: "Need inspiration for a cleaner work-from-home setup without drilling into furniture."
  }
];

export function getFeaturedArticles() {
  return articles.filter((article) => article.featured);
}

export function getLatestArticles(limit = 6) {
  return [...articles]
    .sort((left, right) => new Date(right.publishedAt).getTime() - new Date(left.publishedAt).getTime())
    .slice(0, limit);
}

export function getTrendingArticles(limit = 4) {
  return [
    "best-ai-note-taking-apps-for-meetings",
    "ai-assistants-are-shifting-from-chat-to-actions",
    "student-tech-setup-under-1000",
    "midrange-smartwatch-review-week"
  ]
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter((article): article is Article => Boolean(article))
    .slice(0, limit);
}

export function getSectionBySlug(slug: string) {
  return navSections.find((section) => section.slug === slug);
}

export function getArticlesBySection(slug: string) {
  return articles.filter((article) => article.section === slug);
}

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function searchAll(query: string) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return [];
  }

  const articleResults = articles.filter((item) =>
    [item.title, item.excerpt, item.category, item.section, item.author].some((field) =>
      field.toLowerCase().includes(normalized)
    )
  );

  const videoResults = videos.filter((item) =>
    [item.title, item.description, item.category].some((field) =>
      field.toLowerCase().includes(normalized)
    )
  );

  return [
    ...articleResults.map((item) => ({ type: "article", ...item })),
    ...videoResults.map((item) => ({ type: "video", ...item }))
  ];
}
