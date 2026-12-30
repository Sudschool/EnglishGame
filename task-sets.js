// One draw per new game. Keep each mode independent across visits in the same tab.
const lastSets = new Map();
function nextTaskSet(mode = '') {
  const key = 'english:set:' + location.pathname + ':' + mode;
  let last = lastSets.get(key);
  try { last ??= sessionStorage.getItem(key); } catch {}
  const choices = [0, 1, 2].filter(n => String(n) !== last);
  const pick = choices[Math.floor(Math.random() * choices.length)];
  lastSets.set(key, String(pick));
  try { sessionStorage.setItem(key, String(pick)); } catch {}
  return pick;
}

// Keep illustrated arrows and penalties fixed. Move each picture with its answer.
function boardTaskPicker(images, words, tiles, fixed) {
  const ids = Object.keys(words).map(Number).filter(i => !fixed.includes(i));
  const pairs = ids.map(i => [images[i], words[i]]);
  return () => {
    const offset = nextTaskSet() * Math.floor(ids.length / 3);
    ids.forEach((i, j) => {
      const [image, word] = pairs[(j + offset) % ids.length];
      images[i] = image;
      words[i] = word;
      tiles[i].querySelector('img').src = image;
    });
  };
}
