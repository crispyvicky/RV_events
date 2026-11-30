import { getDb, hasMongoConfig } from "./mongodb";

const img = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/** SEO-focused default posts — seeded into Mongo via Admin → Seed defaults */
export const DEFAULT_BLOGS = [
  {
    title: "Wedding Planning Checklist for Hyderabad Celebrations",
    slug: "wedding-planning-checklist-hyderabad",
    excerpt:
      "A practical month-by-month checklist for Hyderabad weddings — venues, vendors, guest flow, and production cues that keep the day calm.",
    content: `Planning a wedding in Hyderabad means balancing tradition, guest comfort, and production polish. Start with guest count and city logistics, then lock venue and catering early — peak wedding dates book out months ahead across Jubilee Hills, Gachibowli, and heritage properties.

Work backwards from the ceremony: seating, mandap or aisle, lighting cues, and hospitality desks for out-of-town families. Build a shared run-of-show with your planner so vendors arrive in sequence and the evening never feels rushed.

RV EVENTS manages creative direction and on-site orchestration so you stay present for the moments that matter.`,
    coverImage: img("photo-1519741497674-611481863552"),
    category: "Weddings",
    tags: ["Hyderabad wedding", "wedding checklist", "event planning"],
    seoTitle: "Wedding Planning Checklist Hyderabad | RV EVENTS",
    seoDescription:
      "Month-by-month wedding planning checklist for Hyderabad — venues, vendors, guest hospitality, and production tips from RV EVENTS.",
    published: true,
    featured: true,
    publishedAt: "2025-09-12T10:00:00.000Z",
  },
  {
    title: "Corporate Event Ideas That Feel Premium in Hitech City",
    slug: "corporate-event-ideas-hitech-city",
    excerpt:
      "From product launches to leadership offsites — how to design corporate gatherings in Hyderabad that feel intentional, not generic.",
    content: `Corporate audiences notice production quality instantly. In Hitech City and the Financial District, the strongest events pair clear narrative with disciplined guest flow: arrival experience, stage moments, networking pockets, and a closing cue that lands the message.

Invest in lighting and AV that photographs well for brand channels, then protect timing with a show-caller. Hospitality details — badge desks, VIP lounges, dietary care — turn a launch into a reputation asset.

RV EVENTS partners as creative and execution lead for launches, conferences, and client hospitality across Hyderabad.`,
    coverImage: img("photo-1540575467063-178a50c2df87"),
    category: "Corporate",
    tags: ["corporate events Hyderabad", "product launch", "Hitech City"],
    seoTitle: "Corporate Event Ideas Hyderabad | RV EVENTS",
    seoDescription:
      "Premium corporate event ideas for Hyderabad and Hitech City — launches, offsites, and hospitality designed by RV EVENTS.",
    published: true,
    featured: true,
    publishedAt: "2025-10-03T10:00:00.000Z",
  },
  {
    title: "Planning a Destination Celebration Around Kakinada",
    slug: "destination-celebration-kakinada",
    excerpt:
      "Coastal light, guest travel, and multi-day pacing — what to plan when your celebration centres on Kakinada.",
    content: `Kakinada destination celebrations work best when place is part of the story. Factor guest arrivals, hotel blocks, and transfer timings before locking entertainment or late-night cues. Soft coastal evenings reward warm lighting, open-air dining, and unhurried hospitality.

Multi-day itineraries should alternate high-energy moments with recovery time. Share a single guest guide covering dress codes, weather, and transport so families feel oriented from day one.

RV EVENTS builds destination weekends from scouting through on-site production across Kakinada and beyond.`,
    coverImage: img("photo-1500530855697-b586d89ba3ee"),
    category: "Destination",
    tags: ["Kakinada events", "destination wedding", "Andhra Pradesh"],
    seoTitle: "Destination Celebration Kakinada | RV EVENTS",
    seoDescription:
      "How to plan a destination celebration in Kakinada — travel, venues, pacing, and production with RV EVENTS.",
    published: true,
    featured: false,
    publishedAt: "2025-10-18T10:00:00.000Z",
  },
  {
    title: "How to Choose an Event Planner in Hyderabad",
    slug: "how-to-choose-event-planner-hyderabad",
    excerpt:
      "Questions to ask before you hire — process, city expertise, quotation clarity, and what full-service actually includes.",
    content: `The right planner should show process, not only mood boards. Ask how they run discovery, who owns vendor negotiations, and how quotations are structured (line items vs opaque packages). For Hyderabad, confirm recent work in similar guest counts and venue types.

Clarify communication: single point of contact, response windows, and who is on-site on the day. Transparent GST-ready quotations and a written run-of-show are strong signals of operational maturity.

RV EVENTS shares tailored quotations with clear line items so you can compare scope with confidence.`,
    coverImage: img("photo-1464366400600-7168b8af9bc3"),
    category: "Planning",
    tags: ["event planner Hyderabad", "hire planner", "quotation"],
    seoTitle: "Choose an Event Planner in Hyderabad | RV EVENTS",
    seoDescription:
      "How to choose an event planner in Hyderabad — questions on process, vendors, GST quotations, and day-of execution.",
    published: true,
    featured: true,
    publishedAt: "2025-11-02T10:00:00.000Z",
  },
  {
    title: "Wedding Budget Guide for Hyderabad & Kakinada",
    slug: "wedding-budget-guide-hyderabad-kakinada",
    excerpt:
      "Where spend actually shows — venue, catering, décor production, and the line items guests remember.",
    content: `Budgets stretch further when priorities are explicit. Guests feel hospitality, lighting, food quality, and flow more than small décor extras. Allocate first to venue and catering, then production that photographs and feels immersive, then entertainment.

Build a 10–15% contingency for guest count shifts and last-mile logistics. Ask planners for GST-inclusive line items so comparisons stay honest across Hyderabad and Kakinada vendors.

RV EVENTS quotations break down production, design, and coordination so you can invest where it changes the evening.`,
    coverImage: img("photo-1478146896981-b80fe463b330"),
    category: "Weddings",
    tags: ["wedding budget", "Hyderabad", "Kakinada"],
    seoTitle: "Wedding Budget Guide Hyderabad & Kakinada | RV EVENTS",
    seoDescription:
      "Wedding budget guide for Hyderabad and Kakinada — where to spend, contingencies, and GST-ready planning with RV EVENTS.",
    published: true,
    featured: false,
    publishedAt: "2025-11-14T10:00:00.000Z",
  },
  {
    title: "Venue Styling & Production Tips Guests Actually Notice",
    slug: "venue-styling-production-tips",
    excerpt:
      "Light, scent pathways, seating geometry, and cue timing — the production details that make a room feel intentional.",
    content: `Great styling starts with guest paths: entrance, photo moments, dining, and farewell. Layer light so faces look good in person and on camera. Avoid overcrowding tables — breathing room reads as luxury.

Production teams should rehearse key cues: first look, speeches, cake or ritual moments, send-off. A quiet show-caller keeps vendors aligned without guests sensing the machinery.

RV EVENTS designs atmosphere and run-of-show together so styling never fights logistics.`,
    coverImage: img("photo-1555244162-803834f70033"),
    category: "Production",
    tags: ["venue styling", "event production", "décor"],
    seoTitle: "Venue Styling & Event Production Tips | RV EVENTS",
    seoDescription:
      "Venue styling and event production tips that guests notice — lighting, flow, and cues from RV EVENTS.",
    published: true,
    featured: false,
    publishedAt: "2025-11-22T10:00:00.000Z",
  },
];

function serialize(doc) {
  const { _id, ...rest } = doc;
  return { id: _id?.toString?.() || doc.id, ...rest };
}

export async function getBlogs({ publishedOnly = true } = {}) {
  if (!hasMongoConfig()) {
    return publishedOnly
      ? DEFAULT_BLOGS.filter((b) => b.published)
      : DEFAULT_BLOGS;
  }
  try {
    const db = await getDb();
    const query = publishedOnly ? { published: true } : {};
    const docs = await db
      .collection("blogs")
      .find(query)
      .sort({ publishedAt: -1, createdAt: -1 })
      .toArray();
    if (!docs.length) {
      return publishedOnly
        ? DEFAULT_BLOGS.filter((b) => b.published)
        : DEFAULT_BLOGS;
    }
    return docs.map(serialize);
  } catch {
    return publishedOnly
      ? DEFAULT_BLOGS.filter((b) => b.published)
      : DEFAULT_BLOGS;
  }
}

export async function getBlogBySlug(slug) {
  const all = await getBlogs({ publishedOnly: false });
  return all.find((b) => b.slug === slug) || null;
}

export async function getPublishedBlogBySlug(slug) {
  const blog = await getBlogBySlug(slug);
  if (!blog || blog.published === false) return null;
  return blog;
}
