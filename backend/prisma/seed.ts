import { PrismaClient, Role, BlogStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import slugify from 'slugify';

const prisma = new PrismaClient();

type UserSeed = {
  email: string;
  username: string;
  name: string;
  bio: string;
  role?: Role;
};

const categorySeed = [
  { name: 'Engineering', description: 'Architecture, backend systems, and the tradeoffs behind them.' },
  { name: 'Design', description: 'Interfaces, design systems, and the craft of making software feel good.' },
  { name: 'AI & ML', description: 'Machine learning in production, explained without the hand-waving.' },
  { name: 'Career', description: 'Growth, leadership, and navigating the messy parts of tech work.' },
  { name: 'DevOps', description: 'Infrastructure, deployment pipelines, and staying sane on-call.' },
  { name: 'Startups', description: 'Building, shipping, and sometimes shutting things down.' },
];

const tagSeed = [
  'backend', 'architecture', 'design-systems', 'ui', 'llm', 'ml-ops',
  'management', 'career', 'kubernetes', 'devops', 'indie-hacking', 'saas',
];

const userSeed: UserSeed[] = [
  { email: 'amara@Konect.dev', username: 'amaracole', name: 'Amara Cole', bio: 'Systems engineer writing about distributed databases and coffee.' },
  { email: 'devon@Konect.dev', username: 'devonreyes', name: 'Devon Reyes', bio: 'Product designer turned frontend engineer.' },
  { email: 'priya@Konect.dev', username: 'priyanair', name: 'Priya Nair', bio: 'ML researcher explaining neural nets one post at a time.' },
  { email: 'marcus@Konect.dev', username: 'marcuswebb', name: 'Marcus Webb', bio: 'Indie hacker building small, profitable things.' },
  { email: 'admin@Konect.dev', username: 'admin', name: 'Konect Admin', bio: 'Keeping the lights on.', role: Role.ADMIN },
];

const content = `There's a particular kind of relief that comes from deleting code instead of writing it. The best refactors I've shipped this year removed more lines than they added, and the systems got easier to reason about, not harder.

Most of the complexity we fight day to day isn't essential — it's accidental, bolted on by six months of deadlines and good intentions. Naming it honestly is the first step to removing it.

If you take one thing from this post, let it be this: default to the boring solution first, and make the interesting one earn its place.`;

const titleSeed = [
  'Why We Rewrote Our Queue System From Scratch',
  'A Design System Is a Product, Not a Style Guide',
  "Fine-Tuning Isn't Always the Answer",
  'What Nobody Tells You About Your First EM Role',
  'Cutting Our Kubernetes Bill in Half',
  'Shipping a Solo SaaS in Six Weekends',
  'The Case for Boring Technology',
  'Typography Rules I Break on Purpose',
  'Embeddings Explained With Grocery Lists',
];

async function main() {
  console.log('Seeding database…');

  const passwordHash = await bcrypt.hash('Password123!', 10);

  const users: any[] = [];
  for (const u of userSeed) {
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: { ...u, password: passwordHash, role: u.role ?? Role.USER },
    });
    users.push(user);
  }

  const categories: any[] = [];
  for (const c of categorySeed) {
    const category = await prisma.category.upsert({
      where: { name: c.name },
      update: {},
      create: { ...c, slug: slugify(c.name, { lower: true }) },
    });
    categories.push(category);
  }

  const tags: any[] = [];
  for (const t of tagSeed) {
    const tag = await prisma.tag.upsert({
      where: { name: t },
      update: {},
      create: { name: t, slug: slugify(t, { lower: true }) },
    });
    tags.push(tag);
  }

  for (let i = 0; i < titleSeed.length; i++) {
    const title = titleSeed[i];
    const slug = slugify(title, { lower: true, strict: true });
    const author = users[i % (users.length - 1)]; // skip admin as author
    const category = categories[i % categories.length];
    const blogTags = [tags[i % tags.length], tags[(i + 1) % tags.length]];

    await prisma.blog.upsert({
      where: { slug },
      update: {},
      create: {
        title,
        slug,
        excerpt: 'A closer look at the tradeoffs, the false starts, and the decision that actually moved the needle.',
        content,
        coverImage: `https://picsum.photos/id/${820 + i}/1200/700`,
        status: BlogStatus.PUBLISHED,
        readingTime: 3 + (i % 6),
        publishedAt: new Date(Date.now() - (2 + i * 4) * 24 * 60 * 60 * 1000),
        authorId: author.id,
        categoryId: category.id,
        tags: { create: blogTags.map((t) => ({ tagId: t.id })) },
      },
    });
  }

  console.log('Seed complete. Demo login: admin@Konect.dev / Password123!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
