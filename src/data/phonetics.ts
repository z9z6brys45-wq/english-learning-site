export interface PhoneticSymbol {
  symbol: string;
  examples: string;
  description: string;
  type: 'vowel' | 'consonant' | 'diphthong';
}

export const vowels: PhoneticSymbol[] = [
  { symbol: 'iː', examples: 'see, eat, beach', description: 'Long "ee" sound — smile widely', type: 'vowel' },
  { symbol: 'ɪ', examples: 'sit, big, fish', description: 'Short "i" — relaxed mouth', type: 'vowel' },
  { symbol: 'e', examples: 'bed, get, tent', description: 'Short "eh" — similar to Chinese "e"', type: 'vowel' },
  { symbol: 'æ', examples: 'cat, bag, apple', description: 'Wide mouth — between "a" and "e"', type: 'vowel' },
  { symbol: 'ɑː', examples: 'car, far, park', description: 'Long "ah" — open mouth wide', type: 'vowel' },
  { symbol: 'ɒ', examples: 'hot, dog, not', description: 'Short "o" — rounded lips', type: 'vowel' },
  { symbol: 'ɔː', examples: 'door, four, walk', description: 'Long "or" — lips very round', type: 'vowel' },
  { symbol: 'ʊ', examples: 'book, good, put', description: 'Short "oo" — relaxed round lips', type: 'vowel' },
  { symbol: 'uː', examples: 'food, school, blue', description: 'Long "oo" — tense round lips', type: 'vowel' },
  { symbol: 'ʌ', examples: 'cup, sun, love', description: 'Short "uh" — very relaxed', type: 'vowel' },
  { symbol: 'ɜː', examples: 'bird, work, learn', description: 'Long "er" — tongue curled back', type: 'vowel' },
  { symbol: 'ə', examples: 'about, banana, teacher', description: 'Schwa — the most common English sound, very relaxed', type: 'vowel' },
];

export const diphthongs: PhoneticSymbol[] = [
  { symbol: 'eɪ', examples: 'day, make, rain', description: 'Like saying "eh" then "ee" quickly', type: 'diphthong' },
  { symbol: 'aɪ', examples: 'my, like, time', description: 'Like "ah" sliding to "ee"', type: 'diphthong' },
  { symbol: 'ɔɪ', examples: 'boy, voice, enjoy', description: 'Like "or" sliding to "ee"', type: 'diphthong' },
  { symbol: 'aʊ', examples: 'now, house, about', description: 'Like "ah" sliding to "oo"', type: 'diphthong' },
  { symbol: 'əʊ', examples: 'go, home, boat', description: 'Like "uh" sliding to "oo"', type: 'diphthong' },
  { symbol: 'ɪə', examples: 'ear, here, beer', description: 'Like "ee" sliding to "uh"', type: 'diphthong' },
  { symbol: 'eə', examples: 'air, care, wear', description: 'Like "eh" sliding to "uh"', type: 'diphthong' },
  { symbol: 'ʊə', examples: 'tour, poor, sure', description: 'Like "oo" sliding to "uh"', type: 'diphthong' },
];

export const consonants: PhoneticSymbol[] = [
  { symbol: 'p', examples: 'pen, stop, happy', description: 'Strong puff of air (aspirated at start)', type: 'consonant' },
  { symbol: 'b', examples: 'big, about, baby', description: 'Like "p" but with voice', type: 'consonant' },
  { symbol: 't', examples: 'tea, water, cat', description: 'Tongue on tooth ridge; puff of air', type: 'consonant' },
  { symbol: 'd', examples: 'day, under, bed', description: 'Like "t" but with voice', type: 'consonant' },
  { symbol: 'k', examples: 'cat, school, back', description: 'Back of tongue to soft palate', type: 'consonant' },
  { symbol: 'ɡ', examples: 'go, begin, bag', description: 'Like "k" but with voice', type: 'consonant' },
  { symbol: 'f', examples: 'food, coffee, leaf', description: 'Top teeth on bottom lip, blow air', type: 'consonant' },
  { symbol: 'v', examples: 'very, never, love', description: 'Like "f" but with voice buzzing', type: 'consonant' },
  { symbol: 'θ', examples: 'think, nothing, bath', description: 'Tongue between teeth, blow air (no voice)', type: 'consonant' },
  { symbol: 'ð', examples: 'this, mother, breathe', description: 'Like "th" but with voice buzzing', type: 'consonant' },
  { symbol: 's', examples: 'see, class, bus', description: 'Air through narrow tongue groove', type: 'consonant' },
  { symbol: 'z', examples: 'zoo, easy, please', description: 'Like "s" but with voice', type: 'consonant' },
  { symbol: 'ʃ', examples: 'she, fashion, push', description: '\"Sh\" — lips rounded, tongue back', type: 'consonant' },
  { symbol: 'ʒ', examples: 'vision, measure, beige', description: 'Like "sh" but with voice', type: 'consonant' },
  { symbol: 'tʃ', examples: 'chair, nature, watch', description: '\"Ch\" — start with "t" then "sh"', type: 'consonant' },
  { symbol: 'dʒ', examples: 'job, enjoy, bridge', description: '\"J\" — like "ch" but with voice', type: 'consonant' },
  { symbol: 'm', examples: 'me, summer, home', description: 'Lips together, voice through nose', type: 'consonant' },
  { symbol: 'n', examples: 'no, many, sun', description: 'Tongue to tooth ridge, voice through nose', type: 'consonant' },
  { symbol: 'ŋ', examples: 'sing, long, bank', description: 'Back of tongue up, voice through nose (like Chinese "ng")', type: 'consonant' },
  { symbol: 'h', examples: 'he, behind, hot', description: 'Just a breath — no voice', type: 'consonant' },
  { symbol: 'l', examples: 'like, hello, fall', description: 'Tongue tip to tooth ridge', type: 'consonant' },
  { symbol: 'r', examples: 'red, very, car', description: 'Tongue curled back (not trilled!)', type: 'consonant' },
  { symbol: 'w', examples: 'we, away, queen', description: 'Lips rounded, like a quick "oo"', type: 'consonant' },
  { symbol: 'j', examples: 'yes, you, music', description: 'Like a quick "ee" sound', type: 'consonant' },
];

export const chineseCommonIssues = [
  {
    issue: 'th-sound confusion',
    description: 'Chinese speakers often say "s" or "z" instead of "th". Put your tongue between your teeth!',
    pairs: [
      { wrong: 'sink', correct: 'think' },
      { wrong: 'zis', correct: 'this' },
      { wrong: 'sree', correct: 'three' },
    ],
  },
  {
    issue: 'v/w confusion',
    description: '"V" uses teeth on lip with voice. "W" uses rounded lips. Very different sounds!',
    pairs: [
      { wrong: 'wery', correct: 'very' },
      { wrong: 'vater', correct: 'water' },
      { wrong: 'wideo', correct: 'video' },
    ],
  },
  {
    issue: 'Long vs short vowels',
    description: 'English has long and short vowels. "Sheep" (long) vs "ship" (short) — different words!',
    pairs: [
      { wrong: 'ship (for sheep)', correct: 'sheep' },
      { wrong: 'full (for fool)', correct: 'fool' },
      { wrong: 'bit (for beat)', correct: 'beat' },
    ],
  },
  {
    issue: 'Ending consonants',
    description: 'Chinese speakers often drop final consonants. Make sure you pronounce the end of every word!',
    pairs: [
      { wrong: 'wha?', correct: 'what' },
      { wrong: 'goo?', correct: 'good' },
      { wrong: 'bes?', correct: 'best' },
    ],
  },
  {
    issue: 'Word stress',
    description: 'English is stress-timed. The stressed syllable is longer, louder, and higher in pitch.',
    examples: ['HAPpy (not hapPY)', 'BEAUtiful (not beauTIfuL)', 'INteresting (not inTEResting)'],
  },
  {
    issue: 'Intonation for questions',
    description: 'Yes/no questions go UP at the end. Wh-questions go DOWN at the end.',
    examples: ['Do you like it? ↗', 'What do you like? ↘', 'Are you ready? ↗'],
  },
];
