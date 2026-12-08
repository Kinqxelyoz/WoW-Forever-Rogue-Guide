import { LoreEraEntry } from '../types/chronicle';

export const LORE_TIMELINE_CAP_NOTE =
  'Strict Chronicle Cap: WoW: Forever Year 25 ADP ("Year 1" Time Bubble). All post-launch Classic Era raids and Retail expansions are excluded.';

export const LORE_TIMELINE_ERAS: LoreEraEntry[] = [
  {
    id: 'era-1',
    eraLabel: 'Era I',
    timeframe: 'Ancient Myth & Titan Ordering',
    title: 'The Ordering of Azeroth & Elemental Sundering',
    timeBubbleLocked: true,
    summary:
      'Before mortal kingdoms rose, the Pantheon shattered the Black Empire and bound the Elemental Lords into isolated planes—including Skywall, the tempest realm of air.',
    keyEvents: [
      'Titans imprison Al’Akir and the air elementals within the elemental plane of Skywall.',
      'The Well of Eternity shapes arcane ley-lines across primordial Kalimdor.',
      'The Great Sundering fractures the supercontinent into Kalimdor and the Eastern Kingdoms.',
    ],
    // STRICT RULE: skyborneConnection and rogueOrderConnection are intentionally OMITTED in Era I.
  },
  {
    id: 'era-2',
    eraLabel: 'Era II',
    timeframe: 'Pre-Dark Portal to Year 10 ADP',
    title: 'Kingdoms, Arcane Exiles & The First Wars',
    timeBubbleLocked: true,
    summary:
      'Highborne remnants and human nations forge Dalaran and Stormwind, while covert intelligence networks emerge in the shadows of the First and Second Wars.',
    keyEvents: [
      'Dalaran rises as the citadel of arcane research alongside Silvermoon and Stormwind.',
      'The Opening of the Dark Portal (Year 0 ADP) sparks the First and Second Wars.',
      'SI:7 and clandestine guild networks formalize covert reconnaissance across the Eastern Kingdoms.',
    ],
    skyborneConnection:
      'Isolated Skyborne enclaves persist atop Zephras Isle within Skywall, attuned to ancient air-currents far above Azeroth’s wars.',
    rogueOrderConnection:
      'Early Stormwind Intelligence (SI:7) and Ravenholdt foundations establish the shadowcraft doctrines used by Alliance operatives.',
  },
  {
    id: 'era-3',
    eraLabel: 'Era III',
    timeframe: 'Year 20–22 ADP',
    title: 'The Third War & Aftermath of Hyjal',
    timeBubbleLocked: true,
    summary:
      'The Scourge devastates Lordaeron and Dalaran, leaving Stormwind as the bastion of Alliance survivors while Kalimdor settles into uneasy truce.',
    keyEvents: [
      'The Fall of Lordaeron and arcane dome containment around ruined Dalaran.',
      'The Battle of Mount Hyjal halts the Burning Legion at devastating cost.',
      'Varian Wrynn’s disappearance leaves Stormwind strained by Defias unrest and border skirmishes.',
    ],
    skyborneConnection:
      'Elemental instability begins shaking Skywall’s anchors after the Third War’s cosmic shocks ripple into Zephras Isle.',
    rogueOrderConnection:
      'Shadow operatives expand poison alchemy, lockpicking guilds, and covert courier trails between Stormwind, Westfall, and Ravenholdt Manor.',
  },
  {
    id: 'year-25-adp',
    eraLabel: 'Era IV — Year 25 ADP',
    timeframe: 'Year 25 ADP ("Year 1" Time Bubble)',
    title: 'Awakening of the High Order Skyborne & Azeroth Mobilizes',
    timeBubbleLocked: true,
    summary:
      'Zephras Isle loses elemental stability as air spirits depart. Choosing alignment at the dawn of Year 25 ADP, the High Order Skyborne launch their skycutters toward Dalaran and Stormwind to forge a new path across Azeroth.',
    keyEvents: [
      'High Order Skyborne pledge allegiance to the Alliance and depart Valanaar aboard the eastern skycutter to Dalaran.',
      'Windshaper Skyborne align with the Horde via Mulgore’s Skywatcher Plateau, establishing contested WPvP fronts.',
      'Alliance librarians in Stormwind Mage Tower (Garion Wendell) catalogue 40 Rare Library Books across both continents.',
      'Adventurers master Camping 101, First Aid curative alchemy (6 Healing Potions, Poultices, Tourniquets), and +5% XP field rations.',
    ],
    skyborneConnection:
      'Kinqxelyoz enters Azeroth as a High Order Skyborne—bridging Skywall discipline with Alliance diplomacy from Dalaran to Stormwind.',
    rogueOrderConnection:
      'Trained through "At Home in the Shadows" on Zephras Isle, High Order Skyborne Rogues combine precision stealth openers with field-crafted First Aid survival.',
  },
];