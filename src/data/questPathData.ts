import { QuestBracket } from '../types/chronicle';

export const QUEST_BRACKETS: QuestBracket[] = [
  {
    id: '1-5',
    levelRangeLabel: 'Lv. 1–5 (Starter Sanctuary)',
    spoilerProtected: false,
    lockedCodeName: 'Lv. 1–5 Starter Sanctuary',
    unlockedZoneTitle: 'Zephras Isle — Thendal Village to Shen’dar Village',
    loopOverview:
      'Complete Lv. 1–5 loop on Zephras Isle: sweep Thendal Village, Thendal Grove, Standing Stones, and Thendal Cave, then transition south via The Next Step into Shen’dar Village for Hearthstone, Boosted Rest, and Apprentice Cooking (+5% Kill XP).',
    steps: [
      {
        id: 'step-1-coming-of-age',
        bracketId: '1-5',
        title: '1. Thendal Village Ring: Coming of Age, Harmony in Balance, Encroachment & Windstones',
        questLevel: 1,
        minCharacterLevel: 1,
        loopOrder: 1,
        zoneName: 'Zephras Isle (Thendal Village & Grove)',
        zoneLoopTag: 'Step 1 · Lv. 1–2 Opening Hub',
        category: 'story-loop',
        isMissable: true,
        missableWarning:
          'Keep the Ancient Heirloom ring from Coming of Age permanently (required later for the Dawn Waker secret; if lost, recover it upstairs at 41.7, 23.4).',
        coordinates:
          'Ailee Farheart (42.8, 23.4) · Rorian (42.1, 23.5) · Valreaa (42.4, 25.2) · Dalia (43.4, 24.0)',
        objectives: [
          'Speak with Ailee Farheart (42.8, 23.4) to complete Coming of Age and equip/bank the Ancient Heirloom ring.',
          'Pick up Harmony in Balance from Rorian the Dayseeker (42.1, 23.5) for 8 Vuldren Juveniles, Aggressive Encroachment from Valreaa Valewind (42.4, 25.2) for Scrawny Ursera Claws, and Harvesting Windstones from Dalia the Collector (43.4, 24.0) for 15 Windstone Clusters.',
          'In WoW: Forever, Rogues start at Lv. 1 with Stealth, Sinister Strike, Eviscerate, and Pick Lock—open from Stealth with Wind Blessed (+2–3% Haste) and Elemental Insight (+5% vs. Elementals) in one clockwise sweep.',
        ],
        rewardsAndSynergy:
          'Stacks all four opening Lv. 1–2 grove objectives into one lap while securing Ancient Heirloom.',
        wpvpProtocol: {
          threatLevel: 'safe-sanctuary',
          openerPriority:
            'Drill !Stealth -> Sinister Strike -> Eviscerate rhythm on Vuldren and Ursera.',
          requiredConsumables: ['Starter Rations', 'Early Bandage Slots'],
          escapePlan:
            'Safe sanctuary—toggle /console outlineModeShowLootEffectWhenDisabled 1 so Windstone clusters sparkle without mouse hover.',
          spyAlertNote:
            'Confirm Spy Forever (v1.3.8-forever28+) and Enemy Nameplates (V) at 41 yd before leaving the isle.',
        },
      },
      {
        id: 'step-2-at-home-in-shadows',
        bracketId: '1-5',
        title: '2. Watchtower Rogue & Aerial Loop: At Home in the Shadows, Falling With Style & Cirrusflies',
        questLevel: 2,
        minCharacterLevel: 2,
        loopOrder: 2,
        zoneName: 'Zephras Isle (Thendal Watchtower & Outer Grove)',
        zoneLoopTag: 'Step 2 · Lv. 2–3 Rogue & Flight Trial',
        category: 'wpvp-readiness',
        isMissable: true,
        missableWarning:
          'Class-exclusive Rogue initiation—complete At Home in the Shadows and Falling With Style before pushing into Shen’dar.',
        coordinates:
          'Akeri Duskblade (43.7, 24.3) · Myriaal (43.7, 24.1) · Halaan (43.8, 24.1) · Elatrell (43.4, 24.8)',
        objectives: [
          'Accept At Home in the Shadows from Rorian (42.1, 23.5), read the Simple Note in your bags, and report inside the watchtower to Lv. 5 Rogue Trainer Akeri Duskblade (43.7, 24.3).',
          'Step outside to grab Falling With Style from Myriaal Mistwake (43.7, 24.1 — jump off the watchtower and trigger Walk on Air 10s glide) plus The Anchors of Zephras from Halaan Hawk-Eye (43.8, 24.1).',
          'Pick up Elemental Unrest from Rorian (breadcrumb to Yala) and Infestation Investigation from Elatrell Featherlight (43.4, 24.8) to slay 8 Pesky Cirrusflies while finishing Dalia’s 15 Windstone Clusters.',
        ],
        rewardsAndSynergy:
          'Teaches Walk on Air cliff escapes, unlocks Rogue watchtower upgrades, and clears the outer grove ring cleanly.',
        wpvpProtocol: {
          threatLevel: 'safe-sanctuary',
          openerPriority:
            'Bind L4 (D-Pad Left) and R4 (D-Pad Right / A) cleanly with zero [@mouseover] macros; keep NugEnergy ON and FiveSecondRule OFF.',
          requiredConsumables: ['Linen Bandage x5'],
          escapePlan:
            'Practice jumping off watchtower/grove ledges with Walk on Air -> !Stealth mid-air.',
          spyAlertNote:
            'Keep Narcissus_GamePad disabled so GameSir Nova 2 Lite inputs never drift.',
        },
      },
      {
        id: 'step-2b-reading-the-leylines',
        bracketId: '1-5',
        title: '3. Grove & Cave Finale: Agitators, Reading the Leylines, Cirrusfly Queen & Foul Matriarch',
        questLevel: 4,
        minCharacterLevel: 3,
        loopOrder: 3,
        zoneName: 'Zephras Isle (Thendal Grove, Standing Stones & Thendal Cave)',
        zoneLoopTag: 'Step 3 · Lv. 3–5 Grove & Cave Cleanup',
        category: 'story-loop',
        isMissable: true,
        missableWarning:
          'Reading the Leylines is High Order Alliance-only, and Foul Matriarch / The Cirrusfly Queen drop key early chest/gear upgrades—clear all before taking The Next Step south.',
        coordinates:
          'Yala (47.3, 22.0) · Falorne (43.3, 24.9) · Leyline (46.3, 17.9) · Aetheen (42.7, 23.6)',
        objectives: [
          'At Lv. 4, train Backstab (Rank 1) & Pick Pocket from Akeri Duskblade (43.7, 24.3); turn in Elemental Unrest to Yala Windwatcher (47.3, 22.0), clear Agitators (Roiling Winds & Pick Pocket Al’Aketh Converts via KaydeesPockets), and complete Return to Rorian (42.1, 23.5).',
          'Accept Reading the Leylines from Falorne Fallwind (43.3, 24.9) and channel Read Ley Line at the northeast Standing Stones (46.3, 17.9) for the 1-hour Attuned regen buff (always cast BEFORE !Stealth since channeling breaks Stealth).',
          'Defeat The Cirrusfly Queen (Elatrell 43.4, 24.8 -> Exterminator’s Vest) and Foul Matriarch (Aetheen of the Gales 42.7, 23.6 -> 8 Ursera Scavengers + Urs’anah inside Thendal Cave; watch RareScanner for Snapbeak the Quick at 36.0, 58.0), then accept The Next Step (42.8, 23.7).',
        ],
        rewardsAndSynergy:
          'Unlocks Lv. 4 Backstab/Pick Pocket, 1-hour Attuned Leyline recovery, Exterminator’s Vest, and the southbound bridge to Shen’dar Village.',
        wpvpProtocol: {
          threatLevel: 'safe-sanctuary',
          openerPriority:
            'Always channel Read Ley Line outside combat, then press !Stealth -> Backstab opener behind Roiling Winds and Al’Aketh Converts.',
          requiredConsumables: ['Linen Bandage x5'],
          escapePlan: 'Kite out of Thendal Cave toward Thendal guards or Walk on Air off grove ridges.',
          spyAlertNote:
            'Ensure Questie (#1), OneForAll (#2), and RareScanner (#3) track Snapbeak the Quick (Thendal Watcher’s Boots).',
        },
      },
      {
        id: 'step-3-cooking-5xp-camp',
        bracketId: '1-5',
        title: '4. Shen’dar Village Hub: Welcome, The Great Outdoors & Apprentice Cooking (+5% XP)',
        questLevel: 5,
        minCharacterLevel: 4,
        loopOrder: 4,
        zoneName: 'Zephras Isle (Shen’dar Village)',
        zoneLoopTag: 'Step 4 · Lv. 4–5 Camp, Hearth & Cooking Hub',
        category: 'cooking-xp',
        isMissable: false,
        breadcrumbTarget: 'Shen’dar Village (45.7, 45.5) -> Camping 101 Trainers',
        coordinates:
          'Constable Aonda (45.7, 45.5) · Raan (41.7, 44.8) · Zerril (43.9, 43.8) · Coriella (43.0, 43.0)',
        objectives: [
          'Turn in The Next Step to Constable Aonda (45.7, 45.5) for Welcome to Shen’dar Village, speak with Elder Rathiril Sunlance (45.0, 46.4), and bind your Hearthstone at Innkeeper Coriella Calmbreeze (43.0, 43.0).',
          'Pick up The Great Outdoors from Raan Wildwind (41.7, 44.8) and /sit beside his Basic Campfire for 60s until Boosted Rest (double XP shadow bar) triggers—type /sit twice if crowded server latency delays registration.',
          'Follow into Camping 101: Cooking -> Zerril Softbreeze (43.9, 43.8) to maintain Well Fed (+5% Kill XP for 15 min) permanently, and note First Aid (Naleeia 43.0, 46.2), Skinning (Mendalass 43.2, 43.4), and Fishing/Supplies (Fenn Fairweather 45.0, 48.4) for Lv. 6 Camping 101.',
        ],
        rewardsAndSynergy:
          'Locks in Shen’dar Hearthstone, Boosted Rest double XP, continuous +5% bonus kill XP, and skill-20 Camping 101 readiness.',
        wpvpProtocol: {
          threatLevel: 'safe-sanctuary',
          openerPriority:
            'Keep Well Fed (+5% XP) + Read Ley Line -> !Stealth muscle memory active before pushing into Shen’dar Highlands.',
          requiredConsumables: ['Well Fed (+5% XP) Food x10', 'Basic Campfire Kit (Cooking 1)'],
          escapePlan:
            'Never idle AFK beside an open campfire once entering contested zones—re-stealth as soon as camp buffs apply.',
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
        coordinates: 'Naleeia Tattermend (43.0, 46.2) / Melasa Fairmend (63.1, 72.6)',
        objectives: [
          'Train First Aid in Shen’dar Village (skill 20) and complete Camping 101: First Aid Trainer to learn First Aid Kit.',
          'Craft Minor Healing Potions (Tier 1 of 6 First Aid Healing Potions) and stock Linen Bandages; train Lv. 6 Gouge from your Rogue trainer.',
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
        zoneName: 'Zephras Isle (Shen’dar Highlands & Nightfang Ridge)',
        zoneLoopTag: 'Beast Grind & Camp Chair Loop',
        category: 'camping-101',
        isMissable: false,
        coordinates: 'Mendalass Tattermend (43.2, 43.4)',
        objectives: [
          'Train Skinning from Mendalass Tattermend (43.2, 43.4) to skill 20 and complete Camping 101: Skinning for Camp Chair (+2% Critical Strike buff) and Track Beasts utility.',
          'Skin Vuldren, Striders, and Prideclaw beasts around Shen’dar Highlands and Nightfang Ridge (plus WANTED: Vulgara the Insatiable Lv. 9 Elite and rare fox Slydris at 49.5, 52.1).',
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
          spyAlertNote: 'RareScanner (Priority #3) watches for Slydris (49.5, 52.1) and Zephras rare elites.',
        },
      },
      {
        id: 'step-6-zephras-departure',
        bracketId: '6-10',
        title: 'Valanaar Finale & What Comes Next (Eastern Dalaran Skycutter)',
        questLevel: 10,
        minCharacterLevel: 9,
        loopOrder: 3,
        zoneName: 'Valanaar Docks -> Dalaran Crater Border',
        zoneLoopTag: 'Island Finale & Continent Breadcrumb',
        category: 'breadcrumb',
        isMissable: true,
        missableWarning:
          'Turn in ALL remaining Zephras Isle quests (including Bloody Note / A Last Request with Peacekeeper Vaaniel and Ripped Missive from Commander Haalien) before boarding the EASTERN Skycutter dock (65.9, 83.5; western dock 57.9, 80.9 is Horde Mulgore!).',
        breadcrumbTarget: 'Dalaran -> Skyborne Portal to Stormwind City',
        coordinates: 'Eastern Skycutter Dock (65.9, 83.5) · Genn Fairweather (54.0, 81.0)',
        objectives: [
          'Clear every Lv. 8–12 quest across Falaath Village, Valanaar, and Shadowgale Forest, including Bloody Note (Peacekeeper Vaaniel) and Ripped Missive (Commander Haalien -> Elegael Thornpaw).',
          'Board the EASTERN Skycutter dock (65.9, 83.5) for Dalaran (Alliance), then take the Skyborne-only portal straight to Stormwind.',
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