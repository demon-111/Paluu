/**
 * Single Source of Truth for ALL text, photos, games, letters, and video sequences.
 * Replace names, dates, photos, flip cards, hidden letters, or wheel prizes right here.
 */
export const SITE_CONTENT = {
  meta: {
    name: 'Camille',
    monogram: 'C.',
    date: '24 . 12 . 2026',
    title: 'For Camille — 24 . 12 . 2026',
    footerNote: 'Made with love for Camille',
  },

  audio: {
    enabled: false,
    src: './assets/audio/ambient.mp3',
    volume: 0.35,
  },

  /**
   * Future Scroll-Scrubbed Video Frame Sequences (ffmpeg -> WebP frames).
   */
  sequences: {
    hero: {
      enabled: false,
      frameCount: 48,
      pathTemplate: './assets/frames/hero/frame_{index}.webp',
      padLength: 4,
    },
    storyMotion: {
      enabled: false,
      frameCount: 60,
      pathTemplate: './assets/frames/coast/frame_{index}.webp',
      padLength: 4,
    },
  },

  storyBeats: [
    {
      index: '01 — THE FIRST LAUGH',
      titleLineOne: 'Three hours by the water,',
      titleEmphasis: 'forgetting the last train',
      copy: 'Everything felt effortless from the very first sentence—two strangers talking until the streetlamps flickered on.',
    },
    {
      index: '02 — RAIN IN LISBON',
      titleLineOne: 'Waiting out the storm',
      titleEmphasis: 'under a cedar awning',
      copy: 'Two warm espressos, wet cobblestones, and the realization that nowhere else mattered.',
    },
    {
      index: '03 — MIDNIGHT ON THE COAST',
      titleLineOne: 'Quiet tide, warm air,',
      titleEmphasis: 'and a year ahead',
      copy: 'Walking home barefoot with your coat over your shoulders and the whole sky to ourselves.',
    },
  ],

  /**
   * Interactive 3D Flip Cards ("Tap to reveal")
   */
  flipCards: [
    {
      number: '01',
      frontTitle: 'Your Laugh',
      frontHint: 'Tap to flip',
      backNote: 'The half-second pause where your eyes sparkle first before the whole room laughs with you.',
      tag: 'FAVORITE SOUND',
    },
    {
      number: '02',
      frontTitle: 'Our Mornings',
      frontHint: 'Tap to flip',
      backNote: 'Quiet coffee, messy hair, and ten unhurried minutes where we don’t need a single word.',
      tag: 'SMALL RITUAL',
    },
    {
      number: '03',
      frontTitle: 'Your Kindness',
      frontHint: 'Tap to flip',
      backNote: 'How effortlessly you remember tiny details about the people you care about.',
      tag: 'SUPERPOWER',
    },
    {
      number: '04',
      frontTitle: 'Late Drives',
      frontHint: 'Tap to flip',
      backNote: 'Windows cracked open, your playlist on low, and nowhere else we need to be.',
      tag: 'BEST MEMORIES',
    },
    {
      number: '05',
      frontTitle: 'Your Margin Notes',
      frontHint: 'Tap to flip',
      backNote: 'Every book you love turns into a little map of how beautifully you see the world.',
      tag: 'DETAIL I LOVE',
    },
    {
      number: '06',
      frontTitle: 'Next Year',
      frontHint: 'Tap to flip',
      backNote: 'Every new city, Sunday walk, and ordinary afternoon I still get to share with you.',
      tag: 'PROMISE',
    },
  ],

  /**
   * Hidden Wax-Sealed Letters (Click envelope to break seal & read)
   */
  hiddenLetters: [
    {
      id: 'letter-smile',
      stamp: 'I',
      label: 'SECRET NOTE 01',
      title: 'Open when you want to smile',
      salutation: 'My favorite person,',
      body: 'If today ever gets too loud or too busy, remember that you are the calmest, brightest part of my life. Thank you for being exactly who you are—warm, thoughtful, funny, and endlessly easy to love.',
      signoff: 'Always rooting for you',
    },
    {
      id: 'letter-miss',
      stamp: 'II',
      label: 'SECRET NOTE 02',
      title: 'Open when you miss me',
      salutation: 'Hey you,',
      body: 'Close your eyes for three seconds and picture us grabbing iced coffee, arguing playfully about where to eat, and ending up laughing over something completely random. I am only one call away.',
      signoff: 'Sending you the biggest hug',
    },
    {
      id: 'letter-future',
      stamp: 'III',
      label: 'SECRET NOTE 03',
      title: 'Open on our next adventure',
      salutation: 'Dearest Camille,',
      body: 'Here is to unplanned turns, sunsets we stay late for, terrible road-trip singing, and collecting a hundred more stories together. Happy Birthday—the best chapters are still ahead of us.',
      signoff: 'Let’s make this year unforgettable',
    },
  ],

  /**
   * Spin the Wheel — Little Birthday Surprises
   */
  wheelOptions: [
    { label: 'Bear Hug', detail: 'Come here, Paluu. You get the biggest hug, and you decide when to let go.', color: '#F0DFDC' },
    { label: 'Forehead Kiss', detail: 'One gentle kiss on your forehead, just because you’re you.', color: '#F6EBD8' },
    { label: 'Hold Hands', detail: 'Give me your hand. Three little squeezes mean “I love you.”', color: '#E8DDD5' },
    { label: 'Cheek Kisses', detail: 'One for each cheek, plus one more if you smile.', color: '#F3E5E3' },
    { label: 'Slow Dance', detail: 'Put your arms around me. I’ll hum while we sway.', color: '#F5E6CB' },
    { label: 'Cuddle Time', detail: 'Five minutes, just us. My shoulder is all yours.', color: '#E5DCD6' },
    { label: 'Sweet Words', detail: 'I’ll whisper three little things I love about you.', color: '#EFE1DE' },
    { label: 'Nose Boop', detail: 'One tiny boop on the nose. Try to keep a straight face.', color: '#F2E7D3' },
  ],

  cake: {
    blessingBefore: 'Click each candle to blow it out—or use the button below and make a wish.',
    blessingAfter: 'All candles out! May every quiet dream you wished for today come true. Happy Birthday!',
  },
};
