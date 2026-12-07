/**
 * Page-aware copy for the shared opening sequence.
 * Every page gets its own headings, intros, card copy, section selection and order,
 * derived from the page's own name, topic and a stable hash of its path.
 * The home page ("/") keeps the original copy.
 */

import { useRouterState } from "@tanstack/react-router";

export type Ctx = { path: string; home: boolean; label: string; subj: string; seed: number };

export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  const r = rng(seed);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j] as T, a[i] as T];
  }
  return a;
}

export function rot<T>(arr: T[], c: Ctx, salt: string): T[] {
  if (c.home || arr.length < 2) return arr;
  const k = hash(salt + c.path) % arr.length;
  return [...arr.slice(k), ...arr.slice(0, k)];
}

const ACR: Record<string, string> = {
  hr: "HR", rpo: "RPO", pro: "PRO", cv: "CV", it: "IT", uk: "UK", uae: "UAE", faq: "FAQ", l: "L", d: "D",
};
const AMBIGUOUS = new Set(["global-network", "management-consultancy", "training-programs"]);

const human = (slug: string) =>
  slug
    .split("-")
    .map((w, i) => ACR[w] ?? (i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(" ");

export function pageLabel(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return "H-Hunters";
  const parts = clean.split("/").filter(Boolean);
  const last = parts[parts.length - 1] as string;
  let label = human(last);
  if (AMBIGUOUS.has(last) && parts.length > 1) label = `${label} (${human(parts[0] as string)})`;
  return label;
}

export function makeCtx(pathname: string, subj: string): Ctx {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return { path: clean, home: clean === "/", label: pageLabel(clean), subj, seed: hash(clean) };
}

const fill = (t: string, c: Ctx) => t.split("{label}").join(c.label).split("{subj}").join(c.subj);
const pick = <T,>(a: T[], c: Ctx, salt: string): T => a[hash(salt + "|" + c.path) % a.length] as T;
const P = (a: string[], c: Ctx, salt: string) => fill(pick(a, c, salt), c);

export type Copy = {
  feedTitle: string;
  feedIntro: string;
  colTitle: string;
  colIntro: string;
  mandTitle: string;
  mandIntro: string;
  method: [string, string, string][];
  libTitle: string;
  libIntro: string;
  blog: { eyebrow: string; title: string; body: string; cta: string };
  insTitle: string;
  insIntro: string;
  inst: { eyebrow: string; title: string; body: string; cta: string; cards: [string, string, string][] };
  offTitle: string;
  offIntro: string;
  expTitle: string;
  sub: { eyebrow: string; title: string; label: string };
  car: { eyebrow: string; title: string; body: string; bullets: string[]; cta: string };
  promo: { eyebrow: string; title: string; label: string; body: string }[];
};

export const ORIGINAL: Copy = {
  feedTitle: "",
  feedIntro:
    "We dig deep into the hires, structures and markets that decide how organisations perform. Read the current ideas and perspectives on the challenges facing owners and senior leaders.",
  colTitle: "Campaigns and collections",
  colIntro: "",
  mandTitle: "Mandates in practice",
  mandIntro: "Anonymised examples of how we have worked with clients. Details are shared in conversation.",
  method: [
    ["01", "One named consultant", "A single accountable lead from brief to appointment, reachable throughout."],
    ["02", "Market first", "We map the market and test the brief before a single candidate is approached."],
    ["03", "Evidence on file", "Written scorecards, verified references and assessment notes a board can rely on."],
    ["04", "Discreet by default", "Confidential approaches, anonymised reporting and clear handling of sensitive data."],
  ],
  libTitle: "The H-Hunters practice library",
  libIntro:
    "Our practices are built for high-value situations: make the appointment, build the team and secure the property that moves the business forward.",
  blog: {
    eyebrow: "The H-Hunters journal",
    title: "The Search Notes: our official journal",
    body: "At the intersection of talent, advisory and property, H-Hunters consultants navigate the appointments, trends and markets transforming business in the Gulf and beyond.",
    cta: "Visit the journal",
  },
  insTitle: "News and insights",
  insIntro:
    "We dig deep to uncover the latest insights in a changing market, for owners, boards and senior leaders across the region.",
  inst: {
    eyebrow: "Research & standards",
    title: "The H-Hunters Talent Institute",
    body: "In partnership with employers, assessors and sector specialists, the Institute turns what we see across thousands of appointments into evidence that drives better hiring.",
    cta: "Discover what’s next",
    cards: [
      ["Research", "Market reads on demand, pay and supply for the roles our clients hire most.", "/sectors"],
      ["Assessment", "Structured methods that test judgement and capability before an offer is made.", "/services"],
      ["Standards", "Published expectations for households, teams and appointments, verified on file.", "/about"],
    ],
  },
  offTitle: "Dubai and London",
  offIntro:
    "Headquartered in Dubai, with a second desk in London for international search and for clients who sit between Europe and the Gulf.",
  expTitle: "Explore related expertise",
  sub: {
    eyebrow: "Featured insights",
    title: "Our most considered thinking on leadership and the region’s markets",
    label: "Get the latest insights delivered to you",
  },
  car: {
    eyebrow: "H-Hunters careers",
    title: "Go beyond the expected",
    body: "We are dedicated to helping our clients make the appointments that change their business, and to unlocking the potential of the people who do the work. Join us, and you can too.",
    bullets: [
      "Own named mandates from brief to appointment",
      "Research-led method with senior consultants alongside you",
      "Work across the Gulf, the UK and Europe",
    ],
    cta: "Explore careers",
  },
  promo: [
    {
      eyebrow: "About H-Hunters",
      title: "Where search discipline meets commercial judgement, applied to every mandate",
      label: "See how we work",
      body: "Named owners, written scorecards and evidence a board can rely on. See how we run every mandate.",
    },
    {
      eyebrow: "Our people",
      title: "Seeing the whole mandate: how our consultants decide",
      label: "Meet the team",
      body: "The partners and consultants behind every search, and how they weigh evidence before they recommend.",
    },
    {
      eyebrow: "Our practices",
      title: "The H-Hunters practice library",
      label: "Explore",
      body: "Recruitment, real estate, consultancy and household staffing: every practice, capability and sector brief in one place.",
    },
  ],
};

export function copyFor(c: Ctx): Copy {
  if (c.home) return ORIGINAL;
  const s = (salt: string, a: string[]) => P(a, c, salt);
  return {
    feedTitle: s("feedT", [
      "Latest on {label}",
      "{label}: what we are reading",
      "Fresh thinking for {label}",
      "The {label} desk: latest perspectives",
    ]),
    feedIntro: s("feedI", [
      "What our consultants are seeing in {subj}: the hires, structures and market moves behind {label}, written for owners and senior leaders.",
      "Current ideas and field notes from the people who run {label} mandates, with the context a board needs before it decides.",
      "A running read on {label}: pay, supply, risk and the judgement calls that separate a good appointment from a costly one.",
      "Perspectives on {label} from consultants who work it daily, covering {subj} across Dubai, London and the wider Gulf.",
    ]),
    colTitle: s("colT", [
      "Collections for {label}",
      "Hand-picked reading on {label}",
      "{label}: featured perspectives",
      "Start here: {label} collections",
    ]),
    colIntro: s("colI", [
      "Curated perspectives on {label} and the practices around it, chosen by the consultants who run the mandates.",
      "A short reading list for anyone weighing {label}: the briefs, benchmarks and field notes we point clients to first.",
      "Where {label} meets the rest of {subj}: the collections our consultants reach for most often.",
      "Selected by our team for readers working on {label}, from first brief to final appointment.",
    ]),
    mandTitle: s("mandT", [
      "{label}: mandates in practice",
      "How we have worked on {label}",
      "{label} in the field",
      "Recent {label} mandates",
    ]),
    mandIntro: s("mandI", [
      "Anonymised examples from {label} work. Names and figures are shared in conversation, never in print.",
      "Three situations our team has met in {label}, and how the mandate was shaped to solve them.",
      "What a {label} brief looks like once it reaches our desk, with details held back for confidentiality.",
      "Field examples tied to {label}: the problem, the approach and the outcome, anonymised.",
    ]),
    method: [
      ["01", s("m1", ["One named lead for {label}", "A single owner for {label}", "{label} has one accountable consultant", "Your {label} lead, by name"]), s("m1b", ["From first brief to appointment, one person answers for the work and stays reachable.", "One consultant carries the {label} mandate end to end, so nothing is lost between handovers.", "A named lead reports on {label} weekly, in writing, until the appointment is made.", "You deal with the person doing the work on {label}, not a queue."])],
      ["02", s("m2", ["Market first, then the brief", "We read the market for {label}", "Map before we approach", "The market comes before the shortlist"]), s("m2b", ["For {label} we map the field and test the brief before a single candidate is contacted.", "Supply, pay and competing demand in {label} are checked first, so the brief is realistic.", "Names are mapped and sorted for {label} before any approach is made.", "We test your {label} brief against who is actually available and at what cost."])],
      ["03", s("m3", ["Evidence on file", "Written proof, not impressions", "A file you can defend", "Scorecards a board can read"]), s("m3b", ["Scorecards, verified references and assessment notes sit on file for every {label} decision.", "Each {label} recommendation is backed by written evidence you can review and keep.", "References are verified and notes recorded, so a {label} decision can be explained later.", "Structured assessment and checks, documented for {label} from the first interview."])],
      ["04", s("m4", ["Discreet by default", "Confidential from day one", "Quiet, careful handling", "Privacy built into the process"]), s("m4b", ["Confidential approaches and anonymised reporting protect everyone involved in {label}.", "Sensitive details on {label} are shared only with named people, only when needed.", "{label} work is handled quietly: restricted files, limited names and clear data handling.", "Candidates, owners and households in {label} are protected by default."])],
    ],
    libTitle: s("libT", [
      "{label}: related practices",
      "Where {label} sits in our practice library",
      "Practices that work alongside {label}",
      "From {label} to the wider practice library",
    ]),
    libIntro: s("libI", [
      "{label} rarely stands alone. These are the practices our consultants combine with it most often.",
      "Each practice below is built for a high-value situation, and each connects to {label} in a different way.",
      "Explore the neighbouring practices behind {label}, from search to advisory to property.",
      "The practices most often paired with {label} on real mandates.",
    ]),
    blog: {
      eyebrow: s("blogE", ["The Search Notes", "Journal · {label}", "Field notes", "From the journal"]),
      title: s("blogT", [
        "{label}, in our own words",
        "Notes from the {label} desk",
        "What the journal says about {label}",
        "{label}: the Search Notes view",
      ]),
      body: s("blogB", [
        "Our consultants write up what they see in {label}: appointments, trends and markets shaping business in the Gulf and beyond.",
        "Short, dated field notes on {label}, written by the people on the mandate and edited for clarity.",
        "Read how our team reasons about {label}, including the calls we got wrong and what we changed.",
        "Opinion and evidence on {label} from H-Hunters consultants in Dubai and London.",
      ]),
      cta: s("blogC", ["Read the {label} notes", "Open the journal", "See recent notes", "Browse the journal"]),
    },
    insTitle: s("insT", [
      "{label}: news and insights",
      "Insights on {label}",
      "What is changing in {label}",
      "{label}: the latest reads",
    ]),
    insIntro: s("insI", [
      "Short, useful reads on {label}, picked for owners, boards and senior leaders across the region.",
      "The newest thinking on {label} and the {subj} market around it.",
      "Market signals, benchmarks and commentary that bear on {label}.",
      "Insights our consultants share with clients on {label}, a few minutes each.",
    ]),
    inst: {
      eyebrow: s("instE", ["Research & standards", "Talent Institute", "Evidence behind {label}", "Institute · {label}"]),
      title: s("instT", [
        "The Talent Institute on {label}",
        "Evidence and standards for {label}",
        "Research behind {label}",
        "{label}: what the Institute has found",
      ]),
      body: s("instB", [
        "The Institute turns what we see across thousands of appointments into evidence, including what it shows for {label}.",
        "With employers, assessors and specialists, we publish the research and standards that apply to {label}.",
        "Benchmarks, assessment methods and published standards that our {label} consultants work to.",
        "Evidence-led material for {label}, from pay and supply reads to structured assessment.",
      ]),
      cta: s("instC", ["See the {label} evidence", "Discover what’s next", "Read the standards", "Open the Institute"]),
      cards: [
        ["Research", s("ic1", ["Market reads on demand, pay and supply that affect {label}.", "Recent data on {label}: who is hiring, at what price, and why.", "A rolling view of supply and demand in {label}.", "Pay, supply and competition benchmarks for {label}."]), "/sectors"],
        ["Assessment", s("ic2", ["Structured methods that test judgement before a {label} offer is made.", "How we assess capability for {label}, and what each method can and cannot show.", "Interviews, work samples and references used on {label} mandates.", "The tools behind a defensible {label} recommendation."]), "/services"],
        ["Standards", s("ic3", ["Published expectations for {label}, verified on file.", "What good looks like in {label}, written down and checked.", "The standard we hold {label} appointments to.", "Written criteria for {label}, applied the same way every time."]), "/about"],
      ],
    },
    offTitle: s("offT", [
      "Where we work on {label}",
      "Two desks for {label}",
      "{label}: Dubai and London",
      "Reach the {label} team",
    ]),
    offIntro: s("offI", [
      "{label} is led from Dubai, with a London desk for international search and for clients between Europe and the Gulf.",
      "Our Dubai headquarters runs {label} mandates, and London supports international briefs and candidates.",
      "Talk to the team handling {label} in Dubai, or arrange a conversation with our London desk.",
      "Two offices, one standard: Dubai for {label} in the Gulf, London for the international side.",
    ]),
    expTitle: s("expT", [
      "Related to {label}",
      "Explore around {label}",
      "More expertise near {label}",
      "Next to {label}",
    ]),
    sub: {
      eyebrow: s("subE", ["Featured insights", "Stay informed", "{label} updates", "The monthly read"]),
      title: s("subT", [
        "Thinking on {label}, in your inbox",
        "A short note on {label}, when it matters",
        "Get the {label} read, without the noise",
        "Follow {label} as it changes",
      ]),
      label: s("subL", [
        "Get {label} insights delivered to you",
        "Send me {label} updates",
        "Subscribe to the {label} notes",
        "Keep me posted on {label}",
      ]),
    },
    car: {
      eyebrow: s("carE", ["H-Hunters careers", "Work with us", "Join the team", "Careers · {label}"]),
      title: s("carT", [
        "Build a career around {label}",
        "Do your best work on {label}",
        "Join the people behind {label}",
        "{label} needs people like you",
      ]),
      body: s("carB", [
        "We help clients make the appointments that change their business, including in {label}. Join us and own the work.",
        "Consultants on {label} are trusted with named mandates early and supported by senior partners throughout.",
        "If {label} interests you, you will find research-led work, real ownership and colleagues who care about the craft.",
        "Our {label} team is growing. We hire for judgement, curiosity and care for the people we place.",
      ]),
      bullets: [
        s("cb1", ["Own named {label} mandates from brief to appointment", "Lead {label} work with a senior partner alongside", "Take responsibility for {label} outcomes early", "Run {label} briefs end to end"]),
        s("cb2", ["Research-led method with senior consultants alongside you", "Evidence-first practice and clear standards", "Structured coaching and review", "Written scorecards, not guesswork"]),
        s("cb3", ["Work across the Gulf, the UK and Europe", "Dubai headquarters, London desk", "Clients and candidates across the region", "International briefs from day one"]),
      ],
      cta: s("carC", ["Explore careers", "See open roles", "Meet the team", "Apply today"]),
    },
    promo: [
      {
        eyebrow: "About H-Hunters",
        title: s("pAT", [
          "How we run {label}, in plain terms",
          "The discipline behind {label}",
          "Judgement applied to {label}",
          "What sets our {label} work apart",
        ]),
        label: s("pAL", ["See how we work", "Read our approach", "Understand the method", "How we decide"]),
        body: s("pAB", [
          "Named owners, written scorecards and evidence a board can rely on, applied to {label}.",
          "A clear method for {label}: map, test, recommend, and keep a record.",
          "How our team weighs evidence on {label} before putting a name forward.",
          "The standards that govern every {label} mandate we take on.",
        ]),
      },
      {
        eyebrow: "Our people",
        title: s("pBT", [
          "The consultants behind {label}",
          "Meet who works on {label}",
          "People who decide on {label}",
          "Seeing the whole {label} mandate",
        ]),
        label: s("pBL", ["Meet the team", "See our people", "Who we are", "Talk to us"]),
        body: s("pBB", [
          "Partners and consultants who run {label} searches, and how they weigh evidence.",
          "Senior people, named and reachable, with direct experience of {label}.",
          "The team that carries {label} from the first conversation to the final appointment.",
          "Experience in {subj} and a habit of writing down why we recommend someone.",
        ]),
      },
      {
        eyebrow: "Our practices",
        title: s("pCT", [
          "{label} in the practice library",
          "Every practice near {label}",
          "The wider practice library",
          "Practices that support {label}",
        ]),
        label: s("pCL", ["Explore", "Open the library", "Browse practices", "See all practices"]),
        body: s("pCB", [
          "Recruitment, real estate, consultancy and household staffing, with {label} in context.",
          "Find the practice, capability or sector brief that sits closest to {label}.",
          "Everything we do, organised so {label} is easy to place.",
          "From search to advisory to property: the practices that connect to {label}.",
        ]),
      },
    ],
  };
}

export type Kind =
  | "collections" | "mandates" | "method" | "library" | "blog" | "insights"
  | "institute" | "explore" | "subscribe" | "careers" | "promo";

const KINDS: Kind[] = [
  "collections", "mandates", "method", "library", "blog", "insights",
  "institute", "explore", "subscribe", "careers", "promo",
];

/** Pages other than home get their own selection and order of sections (feed always opens). */
export function composeKinds(c: Ctx): Kind[] {
  if (c.home) return KINDS;
  const n = 6 + (c.seed % 3);
  return shuffle(KINDS, c.seed).slice(0, n);
}

const FACTS: [string, string][] = [
  ["12 months", "Guarantee on retained search"],
  ["Confidential", "By default, on every brief"],
  ["Named lead", "One accountable consultant"],
  ["Written evidence", "Scorecards and verified references"],
  ["Two desks", "Dubai headquarters, London office"],
  ["One working day", "To a first reply on enquiries"],
  ["Market first", "We map before we approach"],
  ["Vetted", "Checks on file before any introduction"],
  ["Gulf and UK", "Briefs on both sides of the route"],
  ["Plain fees", "Agreed in writing, up front"],
];

/** Three at-a-glance chips: the first is about this page, the other two rotate per page. */
export function chipsFor(pathname: string): [string, string][] {
  const x = makeCtx(pathname, "");
  const r = shuffle(FACTS, x.seed).slice(0, 2);
  const lead: [string, string] = x.home
    ? ["Dubai · London", "Two desks, one standard"]
    : [x.label, ["Briefed in Dubai", "Handled by a named lead", "Run to a written standard", "Supported from London"][x.seed % 4] as string];
  return [lead, ...r];
}

const TITLE_POOL: Record<string, string[]> = {
  "Ready to talk?": ["Ready to talk about {label}?", "Questions on {label}? Talk to us", "{label}: start the conversation", "Discuss {label} with a consultant"],
  "Join our talent community": ["Join the {label} talent community", "Register interest in {label}", "{label}: roles and briefings for you", "Stay close to {label} opportunities"],
  "Sign up for our newsletter": ["Get {label} updates by email", "The {label} newsletter", "{label}: sign up for briefings", "Follow {label} by email"],
  "Results clients measure": ["{label}: results clients measure", "What clients measure on {label}", "{label} by the numbers", "Proof points for {label}"],
  "Explore our practices": ["Practices that touch {label}", "Where {label} connects", "Work alongside {label}", "{label}: explore related practices"],
  "What is your next mandate?": ["What is your next {label} mandate?", "Your next {label} step", "Bring us the {label} brief", "{label}: what happens next?"],
  "Adjacent practices": ["Practices adjacent to {label}", "{label}: neighbouring practices", "Alongside {label}", "Practices that support {label}"],
  "From the firm": ["From the firm: {label}", "More from H-Hunters on {label}", "Related to {label}", "{label}: elsewhere in the firm"],
  "Related paths": ["Paths related to {label}", "{label}: where next", "Next steps from {label}", "Around {label}"],
  Related: ["Related to {label}", "{label}: related reading", "Around {label}", "Also on {label}"],
  Briefings: ["{label} briefings", "Briefings relevant to {label}", "{label}: current briefings", "Read next on {label}"],
};

/** Turns a generic section title into a page-specific one; other titles pass through unchanged. */
export function uniqTitle<T extends string | undefined>(base: T, pathname: string): T {
  if (base === undefined) return base;
  const pool = TITLE_POOL[base];
  if (!pool) return base;
  const x = makeCtx(pathname, "");
  if (x.home) return base;
  return fill(pool[hash(base + "|" + x.path) % pool.length] as string, x) as T;
}

export function useUniq<T extends string | undefined>(base: T): T {
  const path = useRouterState({ select: (st) => st.location.pathname });
  return uniqTitle(base, path);
}

export function usePageLabel(): string {
  const path = useRouterState({ select: (st) => st.location.pathname });
  return makeCtx(path, "").label;
}
