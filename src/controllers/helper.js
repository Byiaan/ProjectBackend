function idGenerate(target) {
  const nextId = target.length ? Math.max(...target.map((u) => u.id)) + 1 : 1;
  return nextId;
}

function findIndex(target, targetId) {
  const index = target.findIndex((e) => e.id === targetId);
  return index;
}

export { idGenerate, findIndex };
