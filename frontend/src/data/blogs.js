const paragraphs = [
  "There's a particular kind of relief that comes from deleting code instead of writing it. The best refactors I've shipped this year removed more lines than they added, and the systems got easier to reason about, not harder.",
  "Most of the complexity we fight day to day isn't essential — it's accidental, bolted on by six months of deadlines and good intentions. Naming it honestly is the first step to removing it.",
  "I used to think the goal was to write code that impressed the next engineer who read it. Now I think the goal is to write code that never needs to be impressive, because it's obvious.",
  "None of this works without tests you actually trust. A green suite that nobody believes is worse than no suite at all, because it buys false confidence at the exact moment you need real confidence.",
  "The teams that move fastest long-term are rarely the ones with the cleverest abstractions. They're the ones who kept their systems boring enough to change without fear.",
];

function makeContent(seed) {
  const shuffled = [...paragraphs].sort(() => (seed % 2 === 0 ? 1 : -1));
  return [
    `This is a topic I keep coming back to, because every time I think I've settled on an opinion, a new project proves me wrong in some small way.`,
    ...shuffled,
    "If you take one thing from this post, let it be this: default to the boring solution first, and make the interesting one earn its place.",
  ].join("\n\n");
}

const titles = [
  { title: "Why We Rewrote Our Queue System From Scratch", cat: "c1", tags: ["backend", "architecture", "queues"] },
  { title: "A Design System Is a Product, Not a Style Guide", cat: "c2", tags: ["design-systems", "ui", "figma"] },
  { title: "Fine-Tuning Isn't Always the Answer", cat: "c3", tags: ["llm", "ml-ops", "fine-tuning"] },
  { title: "What Nobody Tells You About Your First Engineering Manager Role", cat: "c4", tags: ["management", "career", "leadership"] },
  { title: "Cutting Our Kubernetes Bill in Half Without Losing Sleep", cat: "c5", tags: ["kubernetes", "cost", "devops"] },
  { title: "Shipping a Solo SaaS in Six Weekends", cat: "c6", tags: ["indie-hacking", "saas", "shipping"] },
  { title: "The Case for Boring Technology", cat: "c1", tags: ["architecture", "pragmatism"] },
  { title: "Typography Rules I Break on Purpose", cat: "c2", tags: ["typography", "design"] },
  { title: "Embeddings Explained With Grocery Lists", cat: "c3", tags: ["embeddings", "ml", "explainer"] },
  { title: "How I Run 1:1s That Don't Waste Anyone's Time", cat: "c4", tags: ["management", "1-1s"] },
  { title: "Zero-Downtime Migrations, the Slow and Honest Way", cat: "c5", tags: ["migrations", "postgres", "devops"] },
  { title: "Pricing My Side Project Felt Worse Than Building It", cat: "c6", tags: ["pricing", "indie-hacking"] },
  { title: "A Field Guide to Reading Someone Else's Codebase", cat: "c1", tags: ["code-review", "onboarding"] },
  { title: "Dark Mode Is a Design Problem, Not a Toggle", cat: "c2", tags: ["dark-mode", "css", "design"] },
  { title: "Evaluating LLM Output Without Fooling Yourself", cat: "c3", tags: ["evals", "llm"] },
  { title: "The Meeting I Cancelled That Fixed My Calendar", cat: "c4", tags: ["productivity", "career"] },
  { title: "Terraform Modules We Actually Reuse", cat: "c5", tags: ["terraform", "iac", "devops"] },
  { title: "What Changed the Second Time I Launched on Product Hunt", cat: "c6", tags: ["launch", "marketing"] },
];

const userIds = ["u1", "u2", "u3", "u4", "u5"];
const images = [820, 821, 822, 823, 824, 825, 826, 827, 828, 829, 830, 831, 832, 833, 834, 835, 836, 837];

export const blogs = titles.map((t, i) => {
  const daysAgo = 2 + i * 4;
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  const content = makeContent(i);
  const words = content.split(/\s+/).length + 220;
  return {
    id: `b${i + 1}`,
    slug: t.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    title: t.title,
    excerpt:
      "A closer look at the tradeoffs, the false starts, and the decision that actually moved the needle — with the parts most write-ups leave out.",
    content,
    coverImage: `https://picsum.photos/id/${images[i]}/1200/700`,
    categoryId: t.cat,
    tags: t.tags,
    authorId: userIds[i % userIds.length],
    publishedAt: date.toISOString(),
    readingTime: Math.max(3, Math.round(words / 200)),
    likes: 12 + ((i * 37) % 260),
    commentsCount: 2 + (i % 9),
    status: "published",
  };
});

export const drafts = [
  {
    id: "d1",
    title: "Notes on Rewriting Our Auth Layer (unfinished)",
    excerpt: "Half-formed thoughts on session tokens, refresh rotation, and the migration plan.",
    categoryId: "c1",
    tags: ["auth", "security"],
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
  },
  {
    id: "d2",
    title: "Why Our Onboarding Flow Converts Better in Dark Mode",
    excerpt: "A draft I'm not ready to defend in public yet — the data is suggestive, not conclusive.",
    categoryId: "c2",
    tags: ["onboarding", "conversion"],
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 70).toISOString(),
  },
];
