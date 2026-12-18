/**
 * ============================================================================
 * SITE CONTENT - the copy and status that changes without touching code.
 * ============================================================================
 */

export const site = {
  wordmark: 'DevBison',
  role: 'Programmer and Developer',
  tagline:
    'Combining imagination with professional quality to create scalable, maintainable and creative systems.',

  /**
   * AVAILABILITY - flip `open` between true and false. That is the only change
   * needed; the badge in the hero and the badge in the contact section both
   * read from here, and the label and colour follow automatically.
   */
  availability: {
    open: true,
    openLabel: 'Open for Commissions',
    closedLabel: 'Closed for Commissions',
  },

  /**
   * QUICK FACTS - real numbers only. Do not add client counts, revenue, or
   * anything that cannot be pointed at.
   */
  quickFacts: [
    { value: '4 yrs', label: 'developing on Roblox' },
    { value: '6 yrs', label: 'programming overall' },
    { value: '5,000', label: 'minimum project, in Robux', mono: true },
  ],

  provides: [
    'Clean, scalable gameplay systems',
    'Secure client-server development',
    'Both front and backend systems depending on the need',
    'Stable, performance-focused and expandable code',
    'Well-documented, maintainable guarantee',
    'Results specific to your timescale',
  ],

  /**
   * CURRENT STUDIO - sits just before the wheel. The visits are the team's
   * combined total, not mine, so keep the wording clear about that.
   */
  studio: {
    name: 'Wendigo Studios',
    logo: 'studios/wendigoIcon.png',
    body: 'I currently work for Wendigo Studios, alongside experienced and verified developers who have contributed to games with billions of combined visits on Roblox.',
    note: 'My projects with them are still in development and under NDA, so I cannot share them here yet.',
  },

  /**
   * 3D modelling and environment building is real work, but it is not
   * scripting - it sits beside the wheel rather than inside one of the arcs.
   */
  supplementary: {
    title: 'Note: this is a selection to best reflect the work I have completed',
    body: 'There are many more systems within games themselves, so if a system you wish for isnt here does not mean that I cannot make it. Just ask :)',
  },

  about: [
    'Around four years developing on Roblox specifically, and five to six years programming overall.',
    'I prioritise clean, maintainable and performant code to ensure that my clients are always satisfied and dont run into issues down the line.',
  ],

  aiPolicy: {
    label: 'AI policy',
    body: 'Since many people worry about the use of AI, I can guarantee that my systems are designed and checked by myself. Remember, Ive been programming a long time before AI came out so I know if and when it produces nonsense. AI is used solely as a development tool to streamline tasks such as debugging and finding optimisations to deliver the best results to clients as possible.',
  },

  siteNote: {
    label: 'Note',
    body: 'I am not a web developer so this site was made with the assistance of Fable 5 as a better alternative to a website builder like Framer or Wix Studio. I am not trying to claim it as something I have programmed myself.',
  },

  contact: {
    discordUrl: 'https://discord.com/users/674329973540126734',
    discordLabel: 'Discord',
    discordHandle: null, // optional: e.g. 'devbison' shown as plain text
    body: 'Discord is the fastest way to reach me. Send a short description of the system you need and a rough scope, and I will come back with a timescale and a price if available.',
  },

  games: [
    {
      id: 'launch-a-penguin',
      title: 'Launch a Penguin!',
      role: 'Helped maintain the game for a period of time, worked with Boss Studios LLC',
      description:
        'Grow your penguin and try to get stronger ones - load your penguin into the cannon and launch as far as you can!',
      visits: '6.1M+',
      visitsNote:
        'I was not working on the game at its peak of 10k CCU but was involved later on',
      url: 'https://www.roblox.com/games/135973019386884/Launch-a-Penguin',
      image: 'games/launch-a-penguin.webp',
    },
    {
      id: 'final-shot',
      title: 'Final Shot',
      role: 'Lead programmer and project manager, providing game design insights as well as development expertise',
      description:
        'Play a fast-paced PvP experience where players battle in an arena to control the axe and eliminate all other players',
      visits: 'N/A',
      visitsNote:
        'The game is not in the algorithm at this time.',
      url: 'https://www.roblox.com/games/111838686314309/Final-Shot',
      image: 'games/final-shot.png',
    },
    {
      id: 'brainrot-dungeon',
      title: 'Brainrot Dungeon',
      role: 'Lead developer and programmer, working alongside other developers',
      description:
        'Players descend into a dungeon collecting brainrots while avoiding patrolling monsters. The rarer brainrots are found further down.',
      visits: '50,000 visits',
      visitsNote:
        'The game was pulled before the Roblox algorithm picked it up.',
      url: 'https://www.roblox.com/games/81264486106059/Brainrot-Dungeon',
      image: 'games/brainrot-dungeon.webp',
    },
  ],
};

/** Current availability, resolved to a label and a state string. */
export function availability() {
  const { open, openLabel, closedLabel } = site.availability;
  return { open, label: open ? openLabel : closedLabel };
}
