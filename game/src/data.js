// BLENDSMITH — the word list.
// Each puzzle is two everyday words that melt into one new word.
// def: the clue the player reads. a, b: the two tiles to pick (either order).
// answer: the blended word they forge.
export const BLENDS = [
  { def: 'The meal at 11 a.m., when breakfast is over but lunch feels too soon.', a: 'breakfast', b: 'lunch', answer: 'brunch' },
  { def: 'The grey haze that hangs over a busy city.', a: 'smoke', b: 'fog', answer: 'smog' },
  { def: 'A roadside hotel where you park right outside your room.', a: 'motor', b: 'hotel', answer: 'motel' },
  { def: 'One utensil that is half spoon, half fork.', a: 'spoon', b: 'fork', answer: 'spork' },
  { def: 'An online journal you read on the web.', a: 'web', b: 'log', answer: 'blog' },
  { def: 'A camera that also records moving pictures.', a: 'camera', b: 'recorder', answer: 'camcorder' },
  { def: 'A little face made of punctuation that shows how you feel.', a: 'emotion', b: 'icon', answer: 'emoticon' },
  { def: 'Camping, but with a real bed and fairy lights.', a: 'glamour', b: 'camping', answer: 'glamping' },
  { def: 'A very long advert that pretends to be a TV show.', a: 'information', b: 'commercial', answer: 'infomercial' },
  { def: 'A friend who is also, secretly, your rival.', a: 'friend', b: 'enemy', answer: 'frenemy' },
  { def: 'Bigger than big — huge beyond measure.', a: 'gigantic', b: 'enormous', answer: 'ginormous' },
  { def: 'So hungry that you turn grumpy.', a: 'hungry', b: 'angry', answer: 'hangry' },
  { def: 'A holiday spent at home instead of travelling.', a: 'stay', b: 'vacation', answer: 'staycation' },
  { def: 'A very long TV fundraiser that never seems to end.', a: 'television', b: 'marathon', answer: 'telethon' },
  { def: 'Someone who cannot stop working.', a: 'work', b: 'alcoholic', answer: 'workaholic' },
  { def: 'Learning disguised as fun.', a: 'education', b: 'entertainment', answer: 'edutainment' },
  { def: 'A film that tells a real person\u2019s life story.', a: 'biography', b: 'picture', answer: 'biopic' },
  { def: 'Dressing up as a character from a game or film.', a: 'costume', b: 'play', answer: 'cosplay' },
  { def: 'A child who is not quite a teenager yet.', a: 'between', b: 'teen', answer: 'tween' },
  { def: 'A bride who becomes a monster while planning her wedding.', a: 'bride', b: 'Godzilla', answer: 'bridezilla' },
  { def: 'Someone who cannot resist chocolate.', a: 'chocolate', b: 'alcoholic', answer: 'chocoholic' },
  { def: 'A show that is sad and funny at the same time.', a: 'drama', b: 'comedy', answer: 'dramedy' },
  { def: 'Soft, tangy frozen yoghurt in a cup.', a: 'frozen', b: 'yogurt', answer: 'froyo' },
  { def: 'A rough guess dressed up as a calculation.', a: 'guess', b: 'estimate', answer: 'guestimate' },
  { def: 'A friendly dog that is half Labrador, half poodle.', a: 'Labrador', b: 'poodle', answer: 'labradoodle' },
  { def: 'Software that sneaks in to do harm.', a: 'malicious', b: 'software', answer: 'malware' },
  { def: 'A phone so big it is almost a tablet.', a: 'phone', b: 'tablet', answer: 'phablet' },
  { def: 'A funny film about falling in love.', a: 'romantic', b: 'comedy', answer: 'romcom' },
  { def: 'A citrus fruit that is half tangerine, half pomelo.', a: 'tangerine', b: 'pomelo', answer: 'tangelo' },
  { def: 'A video diary posted online.', a: 'video', b: 'blog', answer: 'vlog' },
  { def: 'A seminar you attend from your sofa.', a: 'web', b: 'seminar', answer: 'webinar' },
  { def: 'A striped horse, half zebra.', a: 'zebra', b: 'horse', answer: 'zorse' },
  { def: 'An advert written to look like a magazine article.', a: 'advertisement', b: 'editorial', answer: 'advertorial' },
  { def: 'A drama based on real events.', a: 'documentary', b: 'drama', answer: 'docudrama' },
  { def: 'A small bike with a motor and pedals.', a: 'motor', b: 'pedal', answer: 'moped' },
  { def: 'The tiniest dot of light on a screen.', a: 'picture', b: 'element', answer: 'pixel' },
  { def: 'A funny TV show about everyday life.', a: 'situation', b: 'comedy', answer: 'sitcom' },
  { def: 'When prices rise but the economy stands still.', a: 'stagnation', b: 'inflation', answer: 'stagflation' },
  { def: 'When a man explains something you already know.', a: 'man', b: 'explain', answer: 'mansplain' },
  { def: 'A very close friendship between two men.', a: 'bro', b: 'romance', answer: 'bromance' },
];

// Every pair of words that is a real blend in this list, keyed "a|b" in
// alphabetical order. Used to keep distractor tiles honest: no two tiles on
// the board may form a blend other than the round's own answer.
export const BLEND_PAIR_KEYS = new Set(
  BLENDS.map((p) => [p.a.toLowerCase(), p.b.toLowerCase()].sort().join('|')),
);

export function pairKey(wordA, wordB) {
  return [wordA.toLowerCase(), wordB.toLowerCase()].sort().join('|');
}

export function isKnownBlend(wordA, wordB) {
  return BLEND_PAIR_KEYS.has(pairKey(wordA, wordB));
}
