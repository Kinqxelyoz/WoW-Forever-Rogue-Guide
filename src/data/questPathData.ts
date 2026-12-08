import { QuestBracket } from '../types/chronicle';

export const QUEST_BRACKETS: QuestBracket[] = [
  {
    id: '1-5',
    levelRangeLabel: 'Lv. 1–5 (Starter Sanctuary)',
    spoilerProtected: false,
    lockedCodeName: 'Lv. 1–5 Starter Sanctuary',
    unlockedZoneTitle: 'Zephras Isle — Thendal Village to Shen’dar Village',
    loopOverview:
      'Chronological Lv. 1–5 loop on Zephras Isle: start at Ailee Farheart in Thendal Village, complete your Rogue class quest and Leyline ritual, then push south to Shen’dar Village for The Great Outdoors (Basic Campfire) and Apprentice Cooking (+5% Kill XP).',
    steps: [
      {
        id: 'step-1-coming-of-age',
        bracketId: '1-5',
        title: '1. Thendal Arrival: Coming of Age, Harmony in Balance & Elemental Unrest',
        questLevel: 1,
        minCharacterLevel: 1,
        loopOrder: 1,
        zoneName: 'Zephras Isle (Thendal Village & Grove)',
        zoneLoopTag: 'Step 1 · Lv. 1–2 Village Ring',
        category: 'story-loop',
        isMissable: true,
        missableWarning:
          'Keep the Ancient Heirloom ring rewarded by Coming of Age (needed later for Dawn Waker / hidden isle clues; if lost, recover it upstairs at 41.7, 23.4).',
        coordinates: 'Ailee Farheart (42.8, 23.4) · Rorian (42.1, 23.5)',
        objectives: [
          'Speak with Ailee Farheart (42.8, 23.4) to turn in Coming of Age and claim the Ancient Heirloom ring.',
          'Take Harmony in Balance from Rorian the Dayseeker (42.1, 23.5), cull Juvenile Vuldren in Thendal Grove, and immediately pick up Elemental Unrest.',
          'Keep quest sparkles crisp without mouse hover via /console outlineModeShowLootEffectWhenDisabled 1, and vendor grey drops as bags fill.',
        ],
        rewardsAndSynergy:
          'Pushes cleanly to Lv. 2 in one clockwise grove loop while securing Ancient Heirloom.',
        wpvpProtocol: {
          threatLevel: 'safe-sanctuary',
          openerPriority:
            'Build clean controller/keyboard muscle memory for Sinister Strike -> Eviscerate and passive Wind Blessed (+2% Haste).',
          requiredConsumables: ['Starter Rations', 'Early Bandage Slots'],
          escapePlan:
            'Safe starter sanctuary—practice Walk on Air glides down Thendal ledges without fall damage.',
          spyAlertNote:
            'Confirm Spy Forever (v1.3.8-forever28+) and Enemy Nameplates (V) at 41 yd before leaving the isle.',
        },
      },
      {
        id: 'step-2-at-home-in-shadows',
        bracketId: '1-5',
        title: '2. Skyborne Rogue Trial: At Home in the Shadows',
        questLevel: 2,
        minCharacterLevel: 2,
        loopOrder: 2,
        zoneName: 'Zephras Isle (Thendal Watchtower)',
        zoneLoopTag: 'Step 2 · Lv. 2 Class Quest',
        category: 'wpvp-readiness',
        isMissable: true,
        missableWarning:
          'Class-exclusive Rogue initiation—complete at Lv. 2 before leaving Thendal Village.',
        coordinates: 'Rorian (42.1, 23.5) -> Akeri Duskblade (43.7, 24.3)',
        objectives: [
          'At Lv. 2, accept At Home in the Shadows from Rorian the Dayseeker (42.1, 23.5).',
          'Report inside the nearby watchtower to Rogue trainer Akeri Duskblade (43.7, 24.3) and train new Rogue skills.',
          'Set up L4 (D-Pad Left) and R4 (D-Pad Right / A) with target/focus bindings and zero [@mouseover] macros.',
        ],
        rewardsAndSynergy:
          'Unlocks core Stealth/Evasion pacing and your first Skyborne Rogue weapon/armor upgrade.',
        wpvpProtocol: {
          threatLevel: 'safe-sanctuary',
          openerPriority:
            'Drill !Stealth opener discipline without [@mouseover]; keep NugEnergy visible and FiveSecondRule disabled.',
          requiredConsumables: ['Linen Bandage x5'],
          escapePlan: 'Line-of-sight around the watchtower steps + Walk on Air.',
          spyAlertNote:
            'Keep Narcissus_GamePad disabled so GameSir Nova 2 Lite inputs never drift.',
        },
      },
      {
        id: 'step-2b-reading-the-leylines',
        bracketId: '1-5',
        title: '3. Grove Finale: Agitators, Reading the Leylines & Return to Rorian',
        questLevel: 4,
        minCharacterLevel: 3,
        loopOrder: 3,
        zoneName: 'Zephras Isle (Thendal Grove Standing Stones)',
        zoneLoopTag: 'Step 3 · Lv. 3–4 Grove Cleanup',
        category: 'story-loop',
        isMissable: true,
        missableWarning:
          'Reading the Leylines is High Order Alliance-only—clear all remaining Thendal Grove quests before heading south to Shen’dar Village.',
        coordinates: 'Falorne Fallwind (43.3, 24.9) · Yala Windwatcher',
        objectives: [
          'Clear Agitators (Al’Aketh converts around Yala Windwatcher) and chain directly into Return to Rorian.',
          'Speak with Falorne Fallwind (43.3, 24.9) for Reading the Leylines, move northeast to the standing stones, and cast your racial Read Leyline.',
          'Practice Read Leyline BEFORE pressing !Stealth between pulls—channeling Read Leyline while stealthed breaks Stealth.',
        ],
        rewardsAndSynergy:
          'Turns downtime between combat pulls into near-instant HP recovery via attuned Read Leyline.',
        wpvpProtocol: {
          threatLevel: 'safe-sanctuary',
          openerPriority:
            'Always open from !Stealth after channeling Read Leyline outside Stealth.',
          requiredConsumables: ['Linen Bandage x5'],
          escapePlan: 'Kite toward Thendal guards or glide off grove ledges with Walk on Air.',
          spyAlertNote:
            'Check OneForAll (Priority #2) and Questie (Priority #1) markers so no grove side quest is left behind.',
        },
      },
      {
        id: 'step-3-cooking-5xp-camp',
        bracketId: '1-5',
        title: '4. Shen’dar Village: The Great Outdoors (Campfire) & Cooking +5% XP',
        questLevel: 5,
        minCharacterLevel: 4,
        loopOrder: 4,
        zoneName: 'Zephras Isle (Shen’dar Village)',
        zoneLoopTag: 'Step 4 · Lv. 4–5 Camp & Cooking Hub',
        category: 'cooking-xp',
        isMissable: false,
        breadcrumbTarget: 'Shen’dar Village (41.7, 44.8) -> Camping 101 Trainers',
        coordinates: 'Raan Wildwind (41.7, 44.8) · Zerril Softbreeze (43.8, 43.8)',
        objectives: [
          'Travel south to Shen’dar Village (Lv. 4+ hub with mailbox, class trainers, and profession trainers).',
          'Pick up The Great Outdoors from Raan Wildwind (41.7, 44.8) and /sit next to his Basic Campfire until Boosted Rest triggers (type /sit twice if it does not register immediately).',
          'Train Apprentice Cooking from Zerril Softbreeze (43.8, 43.8) and cook early rations so Well Fed (+5% Kill XP for 15 min) stays active from Lv. 5 onward.',
        ],
        rewardsAndSynergy:
          'Unlocks Basic Campfire resting + continuous +5% bonus kill XP and sets up Camping 101 (First Aid & Skinning at Lv. 6).',
        wpvpProtocol: {
          threatLevel: 'safe-sanctuary',
          openerPriority:
            'Maintain Well Fed (+5% XP) + Read Leyline -> !Stealth rhythm before venturing into southern wilds.',
          requiredConsumables: ['Well Fed (+5% XP) Food x10', 'Basic Campfire Kit (Cooking 1)'],
          escapePlan:
            'Never sit AFK beside an open campfire once entering contested zones—re-stealth as soon as camp buffs apply.',
          spyAlertNote:
            'Uncheck "Disable Spy when not flagged for PvP" in /spy before departing Zephras Isle.',
        },
      },
    ],
  },
  {
    id: '6-10',
    levelRangeLabel: 'Lv. 6–10',
    spoilerProtected: true,
    lockedCodeName: 'Bracket II — Lv. 6–10 [Locked Zone & Professions]',
    unlockedZoneTitle: 'Zephras Isle — Shen’dar Camping 101, Valanaar & Skycutter',
    loopOverview:
      'Priority 1 completion of Shen’dar Village Camping 101 (First Aid + Skinning at skill 20), southern Valanaar & Nightfang quests, and the eastern Skycutter departure to Dalaran.',
    steps: [
      {
        id: 'step-4-camping-first-aid',
        bracketId: '6-10',
        title: 'Camping 101: First Aid Kit & Minor Healing Potion (1/6)',
        questLevel: 6,
        minCharacterLevel: 5,
        loopOrder: 1,
        zoneName: 'Zephras Isle (Shen’dar -> Mid-South Ridge)',
        zoneLoopTag: 'Profession & Camp Stop',
        category: 'first-aid',
        isMissable: true,
        missableWarning:
          'Unlock First Aid Kit (Camping 101 at skill 20) early to gain the scaling Stamina camp aura and start the 6-potion curative track.',
        coordinates: 'Naleeia Tattermend (43.1, 46.3) / Melasa Fairmend (63.1, 72.6)',
        objectives: [
          'Train First Aid in Shen’dar Village (skill 20) and complete Camping 101: First Aid Trainer to learn First Aid Kit.',
          'Craft Minor Healing Potions (Tier 1 of 6 First Aid Healing Potions) and stock Linen Bandages.',
        ],
        rewardsAndSynergy:
          'Provides Scaling Stamina camp buff + combat Healing Potions without needing Alchemy.',
        wpvpProtocol: {
          threatLevel: 'safe-sanctuary',
          openerPriority:
            'Bind Minor Healing Potion to a fast single-press button for emergency skirmishes.',
          requiredConsumables: ['Minor Healing Potion x5', 'Heavy Linen Bandage x10'],
          escapePlan: 'Gouge -> Bandage reset drill on tough island elites.',
          spyAlertNote: 'Ensure OneForAll (Priority #2) tracks new First Aid recipes immediately.',
        },
      },
      {
        id: 'step-5-camping-skinning',
        bracketId: '6-10',
        title: 'Camping 101: Skinning (Camp Chair +2% Crit & Track Beasts)',
        questLevel: 7,
        minCharacterLevel: 6,
        loopOrder: 2,
        zoneName: 'Zephras Isle (Prideclaw / Nightfang Ridge)',
        zoneLoopTag: 'Beast Grind & Camp Chair Loop',
        category: 'camping-101',
        isMissable: false,
        objectives: [
          'Complete Camping 101: Skinning to unlock the Camp Chair (+2% Critical Strike buff) and Track Beasts utility.',
          'Skin every Cirrusfly/Prideclaw beast killed during Infestation Investigation.',
        ],
        rewardsAndSynergy:
          '+2% Critical Strike camp buff + gold income from Light Leather and Scarce Pristine skins.',
        wpvpProtocol: {
          threatLevel: 'safe-sanctuary',
          openerPriority:
            '+2% Crit from Camp Chair paired with Wind Blessed amplifies early Ambush/Sinister Strike openers.',
          requiredConsumables: ['Camp Chair Ready', 'Well Fed (+5% XP)'],
          escapePlan:
            'Use Track Beasts to avoid unintended beast social-aggro during stealth approaches.',
          spyAlertNote: 'RareScanner (Priority #3) watches for Zephras rare beasts.',
        },
      },
      {
        id: 'step-6-zephras-departure',
        bracketId: '6-10',
        title: 'Aetheen of the Gales -> What Comes Next (Dalaran Skycutter)',
        questLevel: 10,
        minCharacterLevel: 9,
        loopOrder: 3,
        zoneName: 'Valanaar Docks -> Dalaran Crater Border',
        zoneLoopTag: 'Island Finale & Continent Breadcrumb',
        category: 'breadcrumb',
        isMissable: true,
        missableWarning:
          'Turn in ALL remaining Zephras Isle quests before boarding the eastern Skycutter dock to Dalaran (western dock is Horde Mulgore!).',
        breadcrumbTarget: 'Dalaran -> Skyborne Portal to Stormwind City',
        objectives: [
          'Clear every Lv. 8–10 quest around Valanaar and Nightfang Den.',
          'Board the EASTERN Skycutter dock for Dalaran (Alliance), then take the Skyborne-only portal to Stormwind.',
        ],
        rewardsAndSynergy:
          'Lands in Stormwind cleanly around Lv. 12–13 with full rested/camping setup.',
        wpvpProtocol: {
          threatLevel: 'skirmish-risk',
          openerPriority:
            'Stealth before stepping off the Dalaran skycutter onto contested Alterac borders; guard any Read Leyline cast with !Stealth.',
          requiredConsumables: ['Minor Healing Potion x5', 'Well Fed (+5% XP)'],
          escapePlan:
            'Sprint + Walk on Air across Dalaran crater waterways straight through the Skyborne portal to Stormwind.',
          spyAlertNote:
            'Spy Forever v1.3.8-forever28+ becomes live the moment you touch Alterac/Dalaran; verify unflagged scan is ON.',
        },
      },
    ],
  },
  {
    id: '11-15',
    levelRangeLabel: 'Lv. 11–15',
    spoilerProtected: true,
    lockedCodeName: 'Bracket III — Lv. 11–15 [Locked Alliance Mainland]',
    unlockedZoneTitle: 'Stormwind Mage Tower, Elwynn Books & Westfall Entry',
    loopOverview:
      'Priority 1 sweep of low-level Elwynn/Northshire collectibles, Library Books & Northshire Hammer check, plus Fishing Fish Bowl (+8–10% Stats) & First Aid Anti-Venom upgrade.',
    steps: [
      {
        id: 'step-7-library-books-stormwind',
        bracketId: '11-15',
        title: 'Friend of the Library & Northshire Hammer / Rare Books Check',
        questLevel: 11,
        minCharacterLevel: 10,
        loopOrder: 1,
        zoneName: 'Stormwind Mage Tower & Elwynn / Northshire Loop',
        zoneLoopTag: 'Library Books & Rare Books Circuit',
        category: 'library-book',
        isMissable: true,
        missableWarning:
          'Grab early Eastern Kingdoms Library Books in Northshire, Goldshire, and Stormwind before heading to Westfall; ensure Leatrix_Plus Automate Quests stays OFF.',
        coordinates: 'Garion Wendell — Stormwind Mage Tower (49.0, 86.3)',
        objectives: [
          'Speak with Garion Wendell in Stormwind Mage Tower to register the Library Book turn-in chain.',
          'Collect Northshire Abbey & Goldshire Library Books; note Northshire Hammer is a Rare Books reward option for alt/collection tracking.',
        ],
        rewardsAndSynergy:
          'Accelerates path to 10 Books (Scholarly Pendant / Erudite’s Amulet) and unlocks OneForAll book checklist.',
        wpvpProtocol: {
          threatLevel: 'safe-sanctuary',
          openerPriority:
            'Upgrade Rogue weapon trainers (Swords/Daggers) in Stormwind before leaving.',
          requiredConsumables: ['Lesser Healing Potion x5 (at First Aid 55)', 'Anti-Venom (1/4) x5'],
          escapePlan: 'Set Hearthstone in Goldshire or Sentinel Hill depending on current loop.',
          spyAlertNote:
            'Keep Spy Forever enabled (uncheck "Disable Spy when not flagged for PvP") in case Horde rogues raid Goldshire.',
        },
      },
      {
        id: 'step-8-fishing-fishbowl-firstaid',
        bracketId: '11-15',
        title: 'Fish Bowl (+8–10% Stats), Repair Bot Prep & First Aid Upgrade',
        questLevel: 13,
        minCharacterLevel: 12,
        loopOrder: 2,
        zoneName: 'Elwynn Rivers -> Westfall Coastline',
        zoneLoopTag: 'Secondary Professions & Camp Synergy',
        category: 'profession-stop',
        isMissable: false,
        objectives: [
          'Train Fishing (keep ForeverFishing v0.9.315+ active; avoid bugged Blueprint: Fishing Rack 140) and place/upgrade Camping Fish Bowl (+8% to +10% increased stats buff).',
          'Level First Aid to 55+ for Lesser Healing Potion (2/6) and Tier 1 Anti-Venom (1/4); prepare Engineering/Camp Repair Bot utility.',
        ],
        rewardsAndSynergy:
          'Fish Bowl (+8–10% Stats) + Camp Chair (+2% Crit) + Cooking (+5% XP) forms the core Forever leveling triad.',
        wpvpProtocol: {
          threatLevel: 'skirmish-risk',
          openerPriority:
            'Anti-Venom removes enemy Rogue/Hunter poisons instantly in early duels; Walk on Air lets you kite across Elwynn/Westfall water.',
          requiredConsumables: [
            'Lesser Healing Potion x5',
            'Anti-Venom (1/4) x5',
            'Fish Bowl Stat Buff',
          ],
          escapePlan:
            'Never fish with back exposed to roads; angle camera toward water edge and step onto water with Walk on Air -> Stealth.',
          spyAlertNote:
            'Verify /console nameplateMaxDistance 41 and nameplatePlayerMaxDistance 41 are both active near Horde coast routes.',
        },
      },
    ],
  },
  {
    id: '16-20',
    levelRangeLabel: 'Lv. 16–20',
    spoilerProtected: true,
    lockedCodeName: 'Bracket IV — Lv. 16–20 [Locked Coastal & Foothill Loop]',
    unlockedZoneTitle: 'Westfall, Loch Modan & Redridge Entry Loop',
    loopOverview:
      'Lowest-level Westfall & Loch Modan quest loops, Moonbrook/Sentinel Hill Library Books, plus unlocking the 4 out-of-combat Poultices (Disease) & 3 out-of-combat Tourniquets (Bleed) tracks.',
    steps: [
      {
        id: 'step-9-westfall-books-poultice',
        bracketId: '16-20',
        title: 'Westfall Books, Out-of-Combat Poultices (4) & Tourniquets (3)',
        questLevel: 16,
        minCharacterLevel: 15,
        loopOrder: 1,
        zoneName: 'Westfall (Sentinel Hill & Moonbrook)',
        zoneLoopTag: 'Westfall Clockwise Farm & Coast Loop',
        category: 'first-aid',
        isMissable: true,
        missableWarning:
          'Grab "Bewitchments and Glamours" in Moonbrook and "Rumi of Gnomeregan" in Sentinel Hill Inn (52.7, 53.7) in one trip.',
        objectives: [
          'Sweep lowest-level Westfall Defias & harvest quests in one loop toward Moonbrook.',
          'Train First Aid Healing Potion (3/6), Simple Poultice (start of 4 out-of-combat Disease cleanses, skill 90), and Bleed Tourniquet (start of 3 out-of-combat Bleed cleanses).',
        ],
        rewardsAndSynergy:
          'Builds the Rogue curative suite against Warrior Rend/Deep Wounds and Priest/Undead diseases.',
        wpvpProtocol: {
          threatLevel: 'skirmish-risk',
          openerPriority:
            'Stock Crippling & Instant Poisons at Rogue trainer (Lv. 20 milestone approaching); pair Wind Blessed with Stealth openers.',
          requiredConsumables: [
            'Healing Potion (3/6) x5',
            'Anti-Venom x5',
            'Out-of-Combat Poultice x5',
            'Out-of-Combat Tourniquet x5',
          ],
          escapePlan:
            'Poultices (4 tiers) & Tourniquets (3 tiers) are OUT-OF-COMBAT only: Gouge/Blind -> sprint or Walk on Air off-coast to drop combat (or Vanish cleanly) before cleansing bleeds/diseases and re-stealthing.',
          spyAlertNote:
            'Spy Forever alerts on stealthing Horde players visiting Deadmines entrance; keep KaydeesPockets v1.1.7-R updated.',
        },
      },
    ],
  },
  {
    id: '21-30',
    levelRangeLabel: 'Lv. 21–30',
    spoilerProtected: true,
    lockedCodeName: 'Bracket V — Lv. 21–30 [Locked Contested Borders]',
    unlockedZoneTitle: 'Redridge Mountains, Duskwood & Wetlands / Ashenvale Loop',
    loopOverview:
      'Priority 1 zone-hopping from lowest-level Redridge quests into Duskwood & Ashenvale Expert Cookbook. Full WPvP contested readiness begins here.',
    steps: [
      {
        id: 'step-10-redridge-duskwood-loop',
        bracketId: '21-30',
        title: 'Redridge -> Duskwood 25 Library Books & Toxin Study Camp',
        questLevel: 22,
        minCharacterLevel: 20,
        loopOrder: 1,
        zoneName: 'Redridge Mountains -> Duskwood -> Ashenvale',
        zoneLoopTag: 'Tri-Zone Contested Completion Loop',
        category: 'camping-101',
        isMissable: false,
        breadcrumbTarget: 'Mystral Lake (Ashenvale) for Expert Cookbook',
        objectives: [
          'Clear lowest-level Redridge bridge/gnoll quests before stepping into Duskwood.',
          'Unlock First Aid Toxin Study camp (skill 140), Greater Healing Potion (4/6), and Tier 2 Anti-Venom / Poultice / Tourniquet upgrades while reaching 20–25 Library Books for Field Researcher’s Loop.',
          'Pick up Expert Cookbook in Ashenvale (Shandrina at Mystral Lake) to push Cooking past 150 for +5% XP Tier 2 food.',
        ],
        rewardsAndSynergy:
          'Combines Field Researcher’s Loop ring + Toxin Study potion storage + Expert Cooking.',
        wpvpProtocol: {
          threatLevel: 'contested-hotspot',
          openerPriority:
            'Always travel Duskwood & Ashenvale roads in Stealth; use Wind Blessed + Cheap Shot -> Backstab/Sinister, and guard Read Leyline interactions with !Stealth.',
          requiredConsumables: [
            'Greater Healing Potion (4/6) x5',
            'Anti-Venom (2/4) x5',
            'Out-of-Combat Poultice / Tourniquet x5',
            'Thistle Tea x3',
            'Flash Powder x10',
            'Crippling Poison',
          ],
          escapePlan:
            'Blind -> Sprint -> Walk on Air across Lakeshire/Mystral Lake water to drop combat cleanly for an out-of-combat Tourniquet/Poultice cleanse before re-stealth.',
          spyAlertNote:
            '41-yard Spy Forever nameplate scan catches Horde patrols outside Darkshire & Astranaar.',
        },
      },
    ],
  },
  {
    id: '31-40',
    levelRangeLabel: 'Lv. 31–40',
    spoilerProtected: true,
    lockedCodeName: 'Bracket VI — Lv. 31–40 [Locked High-Risk Warfronts]',
    unlockedZoneTitle: 'Stranglethorn Vale, Arathi Highlands & Desolace Loop',
    loopOverview:
      'Artisan First Aid Triage (300 cap), Skinning Trapper’s Workbench, Galestrider Mount at 40, and survival routing through heavy WPvP corridors.',
    steps: [
      {
        id: 'step-11-arathi-triage-stv',
        bracketId: '31-40',
        title: 'Arathi First Aid Manuals, Superior Healing Potion (5/6) & Galestrider',
        questLevel: 34,
        minCharacterLevel: 32,
        loopOrder: 1,
        zoneName: 'Arathi Highlands -> Stranglethorn Vale',
        zoneLoopTag: 'Manual Purchase & STV Page Loop',
        category: 'wpvp-readiness',
        isMissable: true,
        missableWarning:
          'Buy Expert First Aid - Under Wraps & Mageweave Manuals from Deneb Walker (Stromgarde) before committing to STV.',
        coordinates: 'Deneb Walker — Arathi Highlands (27.0, 58.8)',
        objectives: [
          'Purchase Expert First Aid manuals in Arathi Highlands and craft Superior Healing Potions (5/6) alongside higher-tier Anti-Venoms (up to 4), out-of-combat Poultices (up to 4), and Tourniquets (up to 3).',
          'Collect Blueprint: Field Guide / Trapper’s Workbench for upgraded Skinning camp bonuses.',
          'Hit Lv. 40 to acquire a Zephras Galestrider mount (20g) and reach 25+ Library Books (Lv. 40 Truthseeker’s Bow milestone).',
        ],
        rewardsAndSynergy:
          'Mounted mobility + Superior Healing Potions + upgraded Skinning crit camp.',
        wpvpProtocol: {
          threatLevel: 'kill-on-sight',
          openerPriority:
            'STV Nesingwary Camp is Kill-On-Sight; pre-pop Fish Bowl (+8–10% Stats) + Camp Chair (+2% Crit) + +5% XP Food and trigger Wind Blessed on opener.',
          requiredConsumables: [
            'Superior Healing Potion (5/6) x5',
            'Strong Anti-Venom x5',
            'Out-of-Combat Poultice / Tourniquet x5',
            'Thistle Tea x5',
            'Vanishing Powder x10',
          ],
          escapePlan:
            'Preparation resets Evasion/Sprint/Vanish—use Walk on Air across STV river gaps to drop combat safely before using out-of-combat Bleed/Disease wraps.',
          spyAlertNote: 'Add repeat gankers to Spy KOS (/spy kos) immediately.',
        },
      },
    ],
  },
  {
    id: '41-50',
    levelRangeLabel: 'Lv. 41–50',
    spoilerProtected: true,
    lockedCodeName: 'Bracket VII — Lv. 41–50 [Locked Deep Continent]',
    unlockedZoneTitle: 'Tanaris, Feralas & The Hinterlands Loop',
    loopOverview:
      'Artisan Cooking ("Clamlette Surprise" in Gadgetzan), Repair Bot camp deployment, and sweeping Lv. 40+ Library Books.',
    steps: [
      {
        id: 'step-12-gadgetzan-artisan-cooking',
        bracketId: '41-50',
        title: 'Artisan Cooking (Clamlette Surprise), Repair Bot & 40+ Books',
        questLevel: 43,
        minCharacterLevel: 40,
        loopOrder: 1,
        zoneName: 'Tanaris (Gadgetzan) -> Feralas -> Hinterlands',
        zoneLoopTag: 'Desert & Ancient Forest Sweep',
        category: 'missable',
        isMissable: true,
        missableWarning:
          'Bring 12 Giant Eggs, 10 Zesty Clam Meat, and 20 Alterac Swiss to Dirge Quikcleave in Gadgetzan in one trip.',
        objectives: [
          'Complete Artisan Cooking quest in Gadgetzan to unlock 225–300 recipes.',
          'Deploy Camp Repair Bot / Reagent Bot utility between long Feralas and Hinterlands quest loops.',
          'Collect Level 40+ Library Books across Tanaris, Feralas, and Hinterlands.',
        ],
        rewardsAndSynergy:
          'Zero downtime in remote zones via Repair Bot + sustained +5% XP + stat food.',
        wpvpProtocol: {
          threatLevel: 'contested-hotspot',
          openerPriority:
            'Use Cold Blood / Kidney Shot + Wind Blessed control chains around Gadgetzan neutral guards; keep Read Leyline -> !Stealth active near ley beacons.',
          requiredConsumables: [
            'Superior Healing Potion (5/6) x10',
            'Anti-Venom x5',
            'Out-of-Combat Poultice x5',
            'Out-of-Combat Tourniquet x5',
            'Free Action Potion / Thistle Tea',
          ],
          escapePlan:
            'Never trigger Gadgetzan bruisers; kite outside gates or use Walk on Air off Feralas cliffs to reset combat.',
          spyAlertNote:
            'Spy Forever (BetterBlizzPlates v2.2.6d+) flags hostile stealthers camping Tanaris pirate cove.',
        },
      },
    ],
  },
  {
    id: '51-59',
    levelRangeLabel: 'Lv. 51–59',
    spoilerProtected: true,
    lockedCodeName: 'Bracket VIII — Lv. 51–59 [Locked Endgame Approaches]',
    unlockedZoneTitle: 'Un’Goro Crater, Felwood & Plaguelands / Dire Maul Border',
    loopOverview:
      'Plague Doctor’s Laboratory (First Aid 300: Major Healing Potion 6/6, 4 Anti-Venoms, 4 out-of-combat Poultices, 3 out-of-combat Tourniquets), Devilsaur/Pristine Skinning, and Lv. 60 breadcrumbs.',
    steps: [
      {
        id: 'step-13-plague-lab-pre60',
        bracketId: '51-59',
        title: 'Plague Doctor’s Laboratory, Major Healing Potion (6/6) & Breadcrumbs',
        questLevel: 54,
        minCharacterLevel: 52,
        loopOrder: 1,
        zoneName: 'Un’Goro Crater -> Felwood -> Western/Eastern Plaguelands',
        zoneLoopTag: 'Pre-60 Completion & Dawn Waker Trail',
        category: 'first-aid',
        isMissable: true,
        missableWarning:
          'Do not skip Plaguelands cleansing quests or Dire Maul East / Blackrock Depths pre-attunement breadcrumbs.',
        objectives: [
          'Reach First Aid 300 for Plague Doctor’s Laboratory and complete all curative tiers: 6 Healing Potions (ending with Major Healing Potion), 4 Anti-Venoms, 4 out-of-combat Poultices, and 3 out-of-combat Tourniquets.',
          'Farm Devilsaur / Fel / Pristine hides with Trapper’s Workbench (+2% Crit / Track Beasts) active.',
          'Complete all 40 Library Books turn-ins and prepare Year 25 ADP level-60 dungeon keys.',
        ],
        rewardsAndSynergy: 'Full First Aid 300 curative suite + maxed camp buffs entering Lv. 60.',
        wpvpProtocol: {
          threatLevel: 'kill-on-sight',
          openerPriority:
            'High-stakes WPvP at Un’Goro Devilsaur spawns and Felwood songflowers; pair Wind Blessed with full ambush pooling.',
          requiredConsumables: [
            'Major Healing Potion (6/6) x10',
            'Tier 4 Anti-Venom x5',
            'Tier 4 Out-of-Combat Poultice x5',
            'Tier 3 Out-of-Combat Tourniquet x5',
            'Thistle Tea x5',
          ],
          escapePlan:
            'Double Vanish + Sprint + Walk on Air routing across crater lakes/ridges; remember Poultice & Tourniquet require out-of-combat status after dropping dots.',
          spyAlertNote: 'Spy Forever KOS list active for rival Devilsaur/Fel Leather farmers.',
        },
      },
    ],
  },
  {
    id: '60-endgame',
    levelRangeLabel: 'Lv. 60+ End Game',
    spoilerProtected: true,
    lockedCodeName: 'Bracket IX — Lv. 60+ End Game [Locked Year 25 ADP Cap]',
    unlockedZoneTitle: 'Forever Level 60 Cap — Pre-BiS, Full Camp Stack & WPvP Mastery',
    loopOverview:
      'Permanent Level 60 progression inside WoW: Forever Year 25 ADP ("Year 1" Time Bubble): Pre-BiS dungeons, full Camp Buff stack, and peak Skyborne Rogue WPvP.',
    steps: [
      {
        id: 'step-14-forever-60-mastery',
        bracketId: '60-endgame',
        title: 'Year 25 ADP Full Camp Stack & Rogue WPvP Apex',
        questLevel: 60,
        minCharacterLevel: 60,
        loopOrder: 1,
        zoneName: 'Blackrock Depths / Dire Maul / Stratholme / Scholomance',
        zoneLoopTag: 'Permanent Lv. 60 Time Bubble Loop',
        category: 'wpvp-readiness',
        isMissable: false,
        objectives: [
          'Maintain full Camping synergy before Level 60 dungeons, elites, and WPvP: Fish Bowl (+8–10% Stats), Trapper’s Workbench/Camp Chair (+2% Crit), Plague Doctor’s Lab (+Stamina/Potions), and Repair Bot.',
          'Pursue Year 25 ADP Level 60 Pre-BiS gear, Swift Galestrider (200g), and Dawn Waker / Dire Maul secrets.',
          'Keep SpellQueueWindow locked at pingMs + 100, zero [@mouseover] bindings across all PvP specs, and Read Leyline -> !Stealth discipline intact.',
        ],
        rewardsAndSynergy:
          'Peak High Order Skyborne Rogue readiness across every Forever Year 1 Time Bubble encounter.',
        wpvpProtocol: {
          threatLevel: 'kill-on-sight',
          openerPriority:
            'Full opener mastery with +2% Crit Camp Chair, +8–10% Stats Fish Bowl, Wind Blessed burst, and +40 AP / +20 Agi Endgame Cooking.',
          requiredConsumables: [
            'Major Healing Potion (6/6) x10',
            '4 Anti-Venom Tiers (in-combat)',
            '4 Out-of-Combat Poultices / 3 Out-of-Combat Tourniquets',
            'Thistle Tea x10',
            'Blinding & Vanishing Powder x20',
          ],
          escapePlan:
            'Preparation reset + Walk on Air vertical/lava-channel escapes + 41yd Spy nameplate awareness ensures uncontested disengagement.',
          spyAlertNote:
            'Monitor Blackrock Mountain & Dire Maul entrances continuously with Spy Forever v1.3.8-forever28+ (unflagged scan ON).',
        },
      },
    ],
  },
];