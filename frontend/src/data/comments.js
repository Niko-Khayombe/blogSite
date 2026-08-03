const commentBodies = [
  "This matches almost exactly what we ran into last quarter — the part about naming the complexity honestly really lands.",
  "Curious whether you considered the managed alternative before building this in-house? Would love a follow-up post on the cost comparison.",
  "Saved this for our next architecture review. The boring-technology point is one I need to keep reminding my team of.",
  "Small nit: the second section reads like it contradicts the first, but I think I get what you mean after re-reading it twice.",
  "We tried something similar and hit a wall around the six-month mark. Interested to see if you hit the same ceiling.",
];

let idCounter = 1;

export function makeCommentsFor(blogId, count, userIds) {
  const list = [];
  for (let i = 0; i < count; i++) {
    list.push({
      id: `cm${idCounter++}`,
      blogId,
      authorId: userIds[i % userIds.length],
      body: commentBodies[i % commentBodies.length],
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * (i + 1) * 7).toISOString(),
      likes: (i * 5) % 24,
    });
  }
  return list;
}
