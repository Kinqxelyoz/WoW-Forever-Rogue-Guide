import { AddonInventoryAuditItem, SetupGuideChapter } from '../types/chronicle';

/**
 * Complete 65-Module Audit of User's Live WoW: Forever (Client 1.60.1) AddOn List
 * Breakdown: 10 DBM + 13 Questing + 4 WPvP/Rogue + 23 Immersion/Photo + 9 Economy/QoL + 6 Diagnostics = 65 Modules
 */
export const USER_ADDON_INVENTORY: AddonInventoryAuditItem[] = [
  // --- Combat & DBM (10 modules) ---
  {
    id: 'inv-dbm-core',
    folderName: 'DBM-Core',
    currentState: 'enabled',
    suiteGroup: 'Combat & DBM',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Forever Release)',
    roleSummary:
      'Core Deadly Boss Mods engine for dungeon and raid encounter alerts (Blizzard provides no native boss timeline in Forever).',
    conflictOrPatchNote:
      'Requires compatible DBM-Party-Forever and DBM-Raids-Vanilla modules built for Interface 16001.',
    slashCommand: '/dbm',
  },
  {
    id: 'inv-dbm-gui',
    folderName: 'DBM-GUI',
    currentState: 'enabled',
    suiteGroup: 'Combat & DBM',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Load-on-Demand)',
    roleSummary: 'Options interface opened by /dbm.',
    conflictOrPatchNote: 'Zero idle CPU cost until opened.',
  },
  {
    id: 'inv-dbm-bars',
    folderName: 'DBM-StatusBarTimers',
    currentState: 'enabled',
    suiteGroup: 'Combat & DBM',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled & Reposition',
    roleSummary: 'Boss ability countdown bars.',
    conflictOrPatchNote:
      'Anchor bars away from center screen so NugEnergy and BetterBlizzPlates stay unobstructed.',
  },
  {
    id: 'inv-dbm-sound',
    folderName: 'DBM-SoundEventsPack',
    currentState: 'enabled',
    suiteGroup: 'Combat & DBM',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Standard DBM sound pack events.',
    conflictOrPatchNote: 'Clean replacement for legacy standalone VEM voice pack.',
  },
  {
    id: 'inv-dbm-vpvem',
    folderName: 'DBM-VPVEM',
    currentState: 'enabled',
    suiteGroup: 'Combat & DBM',
    auditStatus: 'fix-required',
    recommendedAction: 'Audit / Remove Standalone Duplicate',
    roleSummary: 'Voicepack VEM module.',
    conflictOrPatchNote:
      'Standalone DBM-VPVEM was deprecated and merged into DBM-Core. Check if this folder is an outdated standalone copy causing double alerts.',
    slashCommand: '/dbm -> Spoken Alerts',
  },
  {
    id: 'inv-dbm-party-forever',
    folderName: 'DBM-Party-Forever',
    currentState: 'enabled',
    suiteGroup: 'Combat & DBM',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Encounter timers for Forever-exclusive 5-player dungeons.',
    conflictOrPatchNote: 'Actively maintained for Forever 1.60.1 boss localizations.',
  },
  {
    id: 'inv-dbm-party-vanilla',
    folderName: 'DBM-Party-Vanilla',
    currentState: 'enabled',
    suiteGroup: 'Combat & DBM',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Classic 5-player dungeon timers (Deadmines through BRD/Dire Maul).',
    conflictOrPatchNote: 'Works seamlessly alongside DBM-Party-Forever.',
  },
  {
    id: 'inv-dbm-pvp',
    folderName: 'DBM-PvP',
    currentState: 'enabled',
    suiteGroup: 'Combat & DBM',
    auditStatus: 'conflict-watch',
    recommendedAction: 'Keep On for BGs; Mute in WPvP',
    roleSummary: 'Battleground objective & capture timers.',
    conflictOrPatchNote: 'Only activates in BGs; ensure BG timers do not overlap Spy window.',
  },
  {
    id: 'inv-dbm-raids-vanilla',
    folderName: 'DBM-Raids-Vanilla',
    currentState: 'enabled',
    suiteGroup: 'Combat & DBM',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Lv. 60+ End Game)',
    roleSummary: 'Vanilla and Forever Year 25 ADP raid boss timers.',
    conflictOrPatchNote: 'Covers Forever-specific raid mechanics alongside classic encounters.',
  },
  {
    id: 'inv-dbm-azeroth',
    folderName: 'DBM-Azeroth',
    currentState: 'enabled',
    suiteGroup: 'Combat & DBM',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'World boss timers across Azeroth.',
    conflictOrPatchNote: 'Zero idle overhead until engaging world bosses.',
  },

  // --- Questing, Tracking & Completionist (13 modules) ---
  {
    id: 'inv-questie',
    folderName: 'Questie',
    currentState: 'enabled',
    suiteGroup: 'Questing & Completionist',
    auditStatus: 'optimal',
    recommendedAction: 'Priority #1 Quest Backbone (Min v12.6.4+; Dec 2026: v12.18.0)',
    roleSummary: 'Lowest-level-first quest pins, objectives, and breadcrumb discovery.',
    conflictOrPatchNote:
      'Must be v12.6.4+ (latest v12.18.0, Dec 2026) to eliminate secret-value chat link errors and icon unload spikes. Optional Questie Forever Fixes patches missing Forever spawns cleanly.',
    slashCommand: '/questie',
  },
  {
    id: 'inv-questiedb',
    folderName: 'QuestieDB',
    currentState: 'enabled',
    suiteGroup: 'Questing & Completionist',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Pair v1.1.10+ with Questie v12.18.0)',
    roleSummary: 'Static pre-compiled quest/NPC database for Questie.',
    conflictOrPatchNote: 'Never disable while Questie is active; keep synced with Questie release.',
  },
  {
    id: 'inv-questietrace',
    folderName: 'QuestieTrace',
    currentState: 'disabled',
    suiteGroup: 'Questing & Completionist',
    auditStatus: 'intentionally-disabled',
    recommendedAction: 'Keep Disabled During Normal Play',
    roleSummary: 'Session event recorder for Questie developers.',
    conflictOrPatchNote: 'Leaving disabled saves disk writes and CPU overhead during WPvP.',
  },
  {
    id: 'inv-oneforall',
    folderName: 'OneForAll',
    currentState: 'enabled',
    suiteGroup: 'Questing & Completionist',
    auditStatus: 'optimal',
    recommendedAction: 'Priority #2 Companion Hub',
    roleSummary:
      'Tracks Library Books (with proximity chime), Camping/Profession recipes, Dungeon quests, Cheap Upgrades, and Armory.',
    conflictOrPatchNote:
      'Every helper starts off by default; keep OneForAll quest automation & junk selling off so Leatrix_Plus and DialogueUI do not double-fire.',
    slashCommand: '/ofa',
  },
  {
    id: 'inv-rarescanner',
    folderName: 'RareScanner',
    currentState: 'enabled',
    suiteGroup: 'Questing & Completionist',
    auditStatus: 'optimal',
    recommendedAction: 'Priority #3 Exploration Radar',
    roleSummary: 'Alerts for rare creatures, Skinning Pristine targets, and world chests.',
    conflictOrPatchNote:
      'Relies on visible enemy nameplates and vignette scanning; keep nameplate scanning enabled.',
    slashCommand: '/rarescanner',
  },
  {
    id: 'inv-allthethings',
    folderName: 'AllTheThings',
    currentState: 'enabled',
    suiteGroup: 'Questing & Completionist',
    auditStatus: 'fix-required',
    recommendedAction: 'Trim Duplicate Tooltips & Hide MiniList in WPvP',
    roleSummary: 'Master completionist database for items, appearances, and quests.',
    conflictOrPatchNote:
      'Verify Forever build v5.5.0 / v5.5.2+ (supports 1.60.1 expanded Item IDs). Disable duplicate quest lines in tooltips so ATT + Questie + OneForAll do not cause frame stutters.',
    slashCommand: '/att',
  },
  {
    id: 'inv-btwquests',
    folderName: 'BtWQuests',
    currentState: 'enabled',
    suiteGroup: 'Questing & Completionist',
    auditStatus: 'fix-required',
    recommendedAction: 'Disable World Map Pins (Use Chain Window Only)',
    roleSummary: 'Visual quest prerequisite and chain tree inspector.',
    conflictOrPatchNote:
      'Update to v2.70.2-forever+. Turn off map exclamation pins so Questie owns the World Map cleanly.',
    slashCommand: '/btwquests',
  },
  {
    id: 'inv-btwquests-classic',
    folderName: 'BtWQuestsClassic',
    currentState: 'enabled',
    suiteGroup: 'Questing & Completionist',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled for BtWQuests Data',
    roleSummary: 'Classic/Forever zone chain dataset module.',
    conflictOrPatchNote: 'Passive data module consumed by BtWQuests.',
  },
  {
    id: 'inv-forever-chronicle',
    folderName: 'ForeverChronicle',
    currentState: 'enabled',
    suiteGroup: 'Questing & Completionist',
    auditStatus: 'fix-required',
    recommendedAction: 'Keep Map Layers Hidden & Update to v1.2.16+ (v0.9.5+ Safe)',
    roleSummary: 'Personal adventure diary and discovery memory journal.',
    conflictOrPatchNote:
      'Shares WoW single User Waypoint slot with TomTom/Questie. Keep map discovery layers hidden so GatherLite/Questie stay clean; keep v0.9.5+ (latest v1.2.16) to guard secret aura/spell values.',
    slashCommand: '/fc',
  },
  {
    id: 'inv-fc-adventures',
    folderName: 'ForeverChronicle_Adventures',
    currentState: 'enabled',
    suiteGroup: 'Questing & Completionist',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Chronicle Module)',
    roleSummary: 'Adventure milestone records for ForeverChronicle.',
    conflictOrPatchNote: 'No overlap when Chronicle map pins stay hidden.',
  },
  {
    id: 'inv-fc-eses',
    folderName: 'ForeverChronicle_esES',
    currentState: 'disabled',
    suiteGroup: 'Questing & Completionist',
    auditStatus: 'intentionally-disabled',
    recommendedAction: 'Keep Disabled (100% English Client)',
    roleSummary: 'Spanish localization pack for ForeverChronicle.',
    conflictOrPatchNote: 'Properly disabled for English codex consistency.',
  },
  {
    id: 'inv-fc-kalimdor',
    folderName: 'ForeverChronicle_Kalimdor',
    currentState: 'enabled',
    suiteGroup: 'Questing & Completionist',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Passive Map Data)',
    roleSummary: 'Kalimdor Chronicle memory dataset.',
    conflictOrPatchNote: 'Keep visual pins toggled OFF until reviewing diary.',
  },
  {
    id: 'inv-fc-ek',
    folderName: 'ForeverChronicle_EasternKingdoms',
    currentState: 'enabled',
    suiteGroup: 'Questing & Completionist',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Passive Map Data)',
    roleSummary: 'Eastern Kingdoms Chronicle memory dataset.',
    conflictOrPatchNote: 'Keep visual pins toggled OFF until reviewing diary.',
  },

  // --- WPvP, Nameplates & Rogue (4 modules) ---
  {
    id: 'inv-spy',
    folderName: 'Spy',
    currentState: 'enabled',
    suiteGroup: 'WPvP, Nameplates & Rogue',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled + Uncheck "Disable when not flagged for PvP"',
    roleSummary: 'Detects nearby hostile Horde players and stealth warnings.',
    conflictOrPatchNote:
      'Forever closes combat log and cross-channel sync to addons; Spy relies 100% on visible enemy nameplates at 41 yards (set both nameplateMaxDistance and nameplatePlayerMaxDistance to 41). Uncheck PvP-flag-only filter and run /spy debug if silent.',
    slashCommand: '/spy',
  },
  {
    id: 'inv-betterblizzplates',
    folderName: 'BetterBlizzPlates',
    currentState: 'enabled',
    suiteGroup: 'WPvP, Nameplates & Rogue',
    auditStatus: 'conflict-watch',
    recommendedAction: 'Verify v2.2.6d+ & Keep Out-of-Combat Enemy Player Plates Visible',
    roleSummary: 'Customizes Blizzard nameplates with class colors, castbars, and CC indicators.',
    conflictOrPatchNote:
      'Do NOT configure BetterBlizzPlates to hide non-combat enemy players or shrink nameplatePlayerMaxDistance below 41, or Spy detection breaks.',
    slashCommand: '/bbp',
  },
  {
    id: 'inv-nugenergy',
    folderName: 'NugEnergy',
    currentState: 'enabled',
    suiteGroup: 'WPvP, Nameplates & Rogue',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Replaces FiveSecondRule)',
    roleSummary: 'Real-time 20-energy tick bar for Rogue burst pooling.',
    conflictOrPatchNote: 'Never run FiveSecondRule alongside NugEnergy on Rogue.',
    slashCommand: '/nugenergy',
  },
  {
    id: 'inv-kaydeespockets',
    folderName: 'KaydeesPockets',
    currentState: 'enabled',
    suiteGroup: 'WPvP, Nameplates & Rogue',
    auditStatus: 'fix-required',
    recommendedAction: 'Verify v1.1.2+ (Latest v1.1.7-R) & Keep Enemy Nameplates ON (V)',
    roleSummary:
      'Rogue Pickpocket coin-pouch badge tracker, loot database, and dungeon entrance map logger.',
    conflictOrPatchNote:
      'Must be v1.1.2+ (latest Forever release v1.1.7-R) to eliminate blocked-action combat tooltip errors. Requires V (enemy nameplates) active.',
    slashCommand: '/kp',
  },

  // --- Immersion, Audio & Photo (23 modules) ---
  {
    id: 'inv-dialogueui',
    folderName: 'DialogueUI',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'fix-required',
    recommendedAction: 'Verify v1.0.7-d+ & Disable Enhanced Hide UI / Gamepad Camera Pan',
    roleSummary:
      'Modern quest & Library Book reader with native Spoken bridge and gamepad button prompts.',
    conflictOrPatchNote:
      'On Client 1.60.1, Enhanced Hide UI can taint UI.TopLevelParentShown, and horizontal camera pan fails when native Gamepad Beta UI is active.',
  },
  {
    id: 'inv-spoken-core',
    folderName: 'Spoken',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'conflict-watch',
    recommendedAction: 'Verify v3.13.2+ & Enable Stop When Window Closes',
    roleSummary:
      'AI voiceover player integrated with DialogueUI for quests, gossip, places, and books (auto-lowers music/ambience).',
    conflictOrPatchNote:
      'Dec 2026 Spoken updates altered several legacy voice styles; check audio pack changelogs before bulk updating.',
  },
  {
    id: 'inv-spoken-bosses-audio',
    folderName: 'SpokenBossesAudio',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Audio pack for boss dialogue.',
    conflictOrPatchNote: 'Lower Spoken volume under DBM alerts during raids.',
  },
  {
    id: 'inv-spoken-gossip-audio',
    folderName: 'SpokenQuestsAudioGossip',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'NPC ambient gossip voice lines.',
    conflictOrPatchNote: 'Pairs cleanly with DialogueUI.',
  },
  {
    id: 'inv-spoken-places-audio',
    folderName: 'SpokenPlacesAudio',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Narrates zone history when entering new regions.',
    conflictOrPatchNote: 'Mute toggle available if entering noisy contested zones.',
  },
  {
    id: 'inv-spoken-alliance-audio',
    folderName: 'SpokenQuestsAudioAlliance',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (High Order Alliance)',
    roleSummary: 'Alliance-specific quest voiceovers.',
    conflictOrPatchNote: 'Required for Zephras Isle, Stormwind, Elwynn, Westfall, and Alliance hub chains.',
  },
  {
    id: 'inv-spoken-shared-audio',
    folderName: 'SpokenQuestsAudioShared',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Neutral & shared quest voiceovers across Azeroth.',
    conflictOrPatchNote: 'Pairs directly with SpokenQuestsAudioAlliance.',
  },
  {
    id: 'inv-spoken-readables-audio',
    folderName: 'SpokenReadablesAudio',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Library Books Audio)',
    roleSummary: 'Narrates in-world books aloud via DialogueUI book view.',
    conflictOrPatchNote:
      'Enhances the Library Books completionist hunt (pair optionally with Books on Map Forever).',
  },
  {
    id: 'inv-spoken-bosses',
    folderName: 'Spoken_Bosses',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Metadata module linking boss triggers to SpokenBossesAudio.',
    conflictOrPatchNote: 'Required by SpokenBossesAudio.',
  },
  {
    id: 'inv-spoken-contributions',
    folderName: 'SpokenContributions',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Community pronunciation & voice data contributions.',
    conflictOrPatchNote: 'Low memory footprint.',
  },
  {
    id: 'inv-spoken-places',
    folderName: 'Spoken_Places',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Zone lore narration metadata.',
    conflictOrPatchNote: 'Required by SpokenPlacesAudio.',
  },
  {
    id: 'inv-spoken-quests',
    folderName: 'Spoken_Quests',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Quest voiceover bridge metadata.',
    conflictOrPatchNote: 'Requires Leatrix_Plus Auto-Quest turned OFF so quests are actually spoken.',
  },
  {
    id: 'inv-spoken-readables',
    folderName: 'Spoken_Readables',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Readable book trigger metadata.',
    conflictOrPatchNote: 'Opens books directly in DialogueUI view without redundant narrator popup.',
  },
  {
    id: 'inv-forever-quest-tint',
    folderName: 'ForeverQuestTint',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'conflict-watch',
    recommendedAction: 'Enable Questie Map Icon Tint + Objective Infinity Marker',
    roleSummary:
      'Marks Forever-exclusive quests in teal across parchment, Questie pins, and quest tracker.',
    conflictOrPatchNote:
      'Use /fqt to tint Questie ! and ? map icons teal and verify quest origin with /fqt id or /fqt preview auto alongside DialogueUI.',
    slashCommand: '/fqt',
  },
  {
    id: 'inv-autobiographer',
    folderName: 'AutoBiographer',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'conflict-watch',
    recommendedAction: 'Keep Milestone Screenshots Here Only (Disable in Chronicle)',
    roleSummary: 'Records kill stats, level timers, Forever indicators, and journey map replay.',
    conflictOrPatchNote:
      'Do not run auto-screenshots in both AutoBiographer and ForeverChronicle simultaneously.',
  },
  {
    id: 'inv-clean-photo',
    folderName: 'CleanPhotoModeForever',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled for Scenic Screenshots',
    roleSummary: 'One-click UI-free screenshot mode tailored for Forever.',
    conflictOrPatchNote: 'Complements Narcissus character-posing mode cleanly.',
  },
  {
    id: 'inv-narcissus',
    folderName: 'Narcissus',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Character gear showcase and transmog photo studio.',
    conflictOrPatchNote: 'Works cleanly as long as Narcissus_GamePad remains disabled.',
  },
  {
    id: 'inv-narcissus-ach',
    folderName: 'Narcissus_Achievements',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Load-on-Demand)',
    roleSummary: 'Narcissus achievement showcase overlay.',
    conflictOrPatchNote: 'Zero combat overhead.',
  },
  {
    id: 'inv-narcissus-bag',
    folderName: 'Narcissus_BagFilter',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Quick bag item category filters.',
    conflictOrPatchNote: 'Safe alongside LootTriage on Blizzard default bags.',
  },
  {
    id: 'inv-narcissus-barber',
    folderName: 'Narcissus_Barbershop',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Load-on-Demand)',
    roleSummary: 'Saves Barbershop appearance presets.',
    conflictOrPatchNote: 'Only loads inside Barbershop chairs.',
  },
  {
    id: 'inv-narcissus-db-item',
    folderName: 'Narcissus_Database_Item',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Load-on-Demand)',
    roleSummary: 'Narcissus transmog/item lookup module.',
    conflictOrPatchNote: 'Minimal idle footprint.',
  },
  {
    id: 'inv-narcissus-db-npc',
    folderName: 'Narcissus_Database_NPC',
    currentState: 'enabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Load-on-Demand)',
    roleSummary: 'NPC model database for photo scenes.',
    conflictOrPatchNote: 'Minimal idle footprint.',
  },
  {
    id: 'inv-narcissus-gamepad',
    folderName: 'Narcissus_GamePad',
    currentState: 'disabled',
    suiteGroup: 'Immersion, Audio & Photo',
    auditStatus: 'intentionally-disabled',
    recommendedAction: 'KEEP STRICTLY DISABLED',
    roleSummary: 'Narcissus gamepad overlay.',
    conflictOrPatchNote: 'Must remain disabled to prevent Client 1.60.1 gamepad conflicts.',
  },

  // --- Loot, Economy, Professions & QoL (9 modules) ---
  {
    id: 'inv-leatrix-plus',
    folderName: 'Leatrix_Plus',
    currentState: 'enabled',
    suiteGroup: 'Loot, Economy & QoL',
    auditStatus: 'fix-required',
    recommendedAction:
      'Keep v1.60.40-forever+ · Disable Automate Quests; Keep Auto-Repair & Faster Loot ON',
    roleSummary:
      'All-in-one QoL suite (auto-repair, sell greys, easy item destroy, camera max zoom, faster loot).',
    conflictOrPatchNote:
      'Automate Quests skips DialogueUI/Spoken voiceovers and risks picking wrong Rare Book rewards! Author notes Forever native controller UI is still early-stage—rely on Gamepad settings carefully.',
    slashCommand: '/ltp',
  },
  {
    id: 'inv-loot-triage',
    folderName: 'LootTriage',
    currentState: 'enabled',
    suiteGroup: 'Loot, Economy & QoL',
    auditStatus: 'optimal',
    recommendedAction: 'Alt+Left-Click Lock First Aid Potions, Books & Camp Kits',
    roleSummary: 'Marks junk items to drop when bags fill; sorts Blizzard bags.',
    conflictOrPatchNote:
      'Keep click-to-delete off in combat/leveling so white Cooking +5% XP mats are safe. Bag sorting requires Blizzard default bags.',
  },
  {
    id: 'inv-forever-loot-sparkles',
    folderName: 'ForeverLootSparkles',
    currentState: 'enabled',
    suiteGroup: 'Loot, Economy & QoL',
    auditStatus: 'conflict-watch',
    recommendedAction: 'Keep v2.0.0+ Enabled (Restart Full Client If Ever Disabled)',
    roleSummary:
      'Enforces outlineModeShowLootEffectWhenDisabled = 1 so quest-item sparkles persist across graphics preset changes.',
    conflictOrPatchNote:
      'v2.0.0+ removed herb/ore/corpse soft-target glints (preventing accidental ally soft-targets and 0% dead-mob plates) and no longer breaks Self Highlight. Untick in Options -> AddOns first and fully restart client if removing later.',
  },
  {
    id: 'inv-forever-fishing',
    folderName: 'ForeverFishing',
    currentState: 'enabled',
    suiteGroup: 'Loot, Economy & QoL',
    auditStatus: 'optimal',
    recommendedAction: 'Verify v0.9.315+ & Enable Gamepad Mode + Master Chef',
    roleSummary:
      'One-button Spacebar/Controller fishing + catch journal for Fish Bowl (+8–10% Stats).',
    conflictOrPatchNote:
      'Latest v0.9.315 (Dec 2026) supports Gamepad Mode & Master Chef batch cooking. Defer Fast Auto Loot to Leatrix_Plus; WARNING: Blueprint: Fishing Rack (140) is currently bugged on Forever—do NOT overpay on AH.',
    slashCommand: '/fish',
  },
  {
    id: 'inv-gatherlite',
    folderName: 'GatherLite',
    currentState: 'enabled',
    suiteGroup: 'Loot, Economy & QoL',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Own Node Pins Instead of Chronicle)',
    roleSummary: 'Records herbs, ore, and treasure nodes along zone loops.',
    conflictOrPatchNote: 'Keep ForeverChronicle resource pins off so nodes do not double-stack.',
  },
  {
    id: 'inv-auctionator',
    folderName: 'Auctionator',
    currentState: 'enabled',
    suiteGroup: 'Loot, Economy & QoL',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary:
      'Auction scanning, tooltip market pricing, and quick selling for Skinning/Pickpocket loot.',
    conflictOrPatchNote: 'Pairs cleanly with OneForAll Cheap Upgrades.',
  },
  {
    id: 'inv-lfg-forever',
    folderName: 'LFGForever',
    currentState: 'enabled',
    suiteGroup: 'Loot, Economy & QoL',
    auditStatus: 'conflict-watch',
    recommendedAction: 'Keep Auto-Whisper & Auto-Invite Disabled',
    roleSummary:
      'Role/class/level filters and player location tracking for Forever Group Finder.',
    conflictOrPatchNote:
      'Turn off auto-whisper spam when hosting groups; remembers preferred/avoided dungeon partners.',
    slashCommand: '/lfg',
  },
  {
    id: 'inv-gtfo',
    folderName: 'GTFO',
    currentState: 'enabled',
    suiteGroup: 'Loot, Economy & QoL',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Immediate audio buzzer when standing in dungeon fire or ground traps.',
    conflictOrPatchNote: 'Vital melee Rogue safety alert.',
  },
  {
    id: 'inv-tomtom',
    folderName: 'TomTom',
    currentState: 'enabled',
    suiteGroup: 'Loot, Economy & QoL',
    auditStatus: 'conflict-watch',
    recommendedAction: 'Keep Enabled for /way Book & Camp Coordinates',
    roleSummary: 'On-screen directional arrow for coordinates.',
    conflictOrPatchNote:
      'Uses separate TomTom arrow, avoiding Blizzard User Waypoint overwrite by ForeverChronicle.',
    slashCommand: '/way',
  },

  // --- Diagnostics & Blizzard Base (6 modules) ---
  {
    id: 'inv-buggrabber',
    folderName: '!BugGrabber',
    currentState: 'enabled',
    suiteGroup: 'Diagnostics & Blizzard Base',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Silently captures Lua errors without popup freezes in WPvP.',
    conflictOrPatchNote: 'Required companion for BugSack.',
  },
  {
    id: 'inv-bugsack',
    folderName: 'BugSack',
    currentState: 'enabled',
    suiteGroup: 'Diagnostics & Blizzard Base',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled',
    roleSummary: 'Minimap drawer storing captured Lua traces cleanly.',
    conflictOrPatchNote: 'Prevents error boxes from blocking Rogue action bars.',
  },
  {
    id: 'inv-blizz-tracker',
    folderName: 'Blizzard_ObjectiveTracker',
    currentState: 'enabled',
    suiteGroup: 'Diagnostics & Blizzard Base',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Blizzard Core)',
    roleSummary: 'Native quest objective tracker frame.',
    conflictOrPatchNote: 'Required by Questie and Spoken tracker buttons.',
  },
  {
    id: 'inv-blizz-raidframes',
    folderName: 'Blizzard_CompactRaidFrames',
    currentState: 'enabled',
    suiteGroup: 'Diagnostics & Blizzard Base',
    auditStatus: 'optimal',
    recommendedAction: 'Keep Enabled (Blizzard Core)',
    roleSummary: 'Native party/raid frames.',
    conflictOrPatchNote:
      'Enable Raid-Style Party Frames with Class Colors for clean dungeon tracking.',
  },
  {
    id: 'inv-swatter',
    folderName: '!Swatter',
    currentState: 'disabled',
    suiteGroup: 'Diagnostics & Blizzard Base',
    auditStatus: 'intentionally-disabled',
    recommendedAction: 'Keep Disabled',
    roleSummary: 'Legacy error handler.',
    conflictOrPatchNote: 'Must stay disabled alongside !BugGrabber + BugSack.',
  },
  {
    id: 'inv-improved-error',
    folderName: '!ImprovedErrorFrame',
    currentState: 'disabled',
    suiteGroup: 'Diagnostics & Blizzard Base',
    auditStatus: 'intentionally-disabled',
    recommendedAction: 'Keep Disabled',
    roleSummary: 'Legacy error frame.',
    conflictOrPatchNote: 'Must stay disabled alongside !BugGrabber + BugSack.',
  },
];

/**
 * 12-Chapter Comprehensive Setup Codex (Displayed as Multi-Chapter / Page Setup Guide)
 */
export const SETUP_GUIDE_CHAPTERS: SetupGuideChapter[] = [
  {
    id: 'chap-1',
    chapterNumber: 1,
    title: 'Client 1.60.1 Engine, Latency & CVar Foundation',
    subtitle:
      'Tuning SpellQueueWindow = pingMs + 100, 41-yard player plates & quest-sparkle CVars',
    targetAudienceTag: 'Engine & Network',
    estimatedSetupMinutes: 3,
    overviewParagraphs: [
      'WoW: Forever runs on Client 1.60.1 (Interface 16001) while preserving Classic-era pacing. Because Southeast Asia / Thailand connections sit near ~150ms latency, the default 400ms SpellQueueWindow causes sluggish Vanish swaps unless tuned to pingMs + 100 (250ms at 150ms ping).',
      'Forever 1.60.1 separates general nameplateMaxDistance (launch default 45) from nameplatePlayerMaxDistance (launch default 40). Locking both to 41 yards with nameplateShowAll 1 and nameplateShowClassColor 1 gives Spy Forever and Rogue interrupts maximum consistent WPvP sightlines.',
    ],
    criticalWarnings: [
      'Do NOT run Retail or Classic Era-only addons without a 1.60.1/_Camelot build—Forever restricts both the Combat Log and custom-channel addon sync.',
      'outlineModeShowLootEffectWhenDisabled MUST equal 1 (NOT 0) so quest items sparkle reliably; verify ForeverLootSparkles v2.0.0+ keeps it enforced.',
      'Optional utilities: LatencyGuard auto-tunes SpellQueueWindow dynamically, and Forever - Save My Config (/fconfig) backs up keybinds and SavedVariables.',
    ],
    configurationSteps: [
      {
        id: 'c1-sqw',
        label: 'Apply SpellQueueWindow = pingMs + 100',
        detail:
          'Use the interactive ping tuner below and paste the generated /console SpellQueueWindow command into chat (verify with /dump GetCVar("SpellQueueWindow")).',
        commandSnippet: '/console SpellQueueWindow 250',
      },
      {
        id: 'c1-nameplates',
        label: 'Lock nameplateMaxDistance & nameplatePlayerMaxDistance to 41 yards',
        detail:
          'Aligns enemy player detection range with Spy Forever and keeps KaydeesPockets Pickpocket badges and out-of-combat plates visible.',
        commandSnippet:
          '/console nameplateMaxDistance 41\n/console nameplatePlayerMaxDistance 41',
        linkedAuditFlag: 'enemyNameplatesAlwaysOnV',
      },
      {
        id: 'c1-softtarget',
        label: 'Enable SoftTargetInteract 3 & Quest Sparkles CVar (= 1)',
        detail:
          'Allows crisp interaction with Library Books and Camp objects while preserving native quest loot sparkles.',
        commandSnippet:
          '/console SoftTargetInteract 3\n/console outlineModeShowLootEffectWhenDisabled 1',
      },
    ],
    consoleOrMacroBlock:
      '/console SpellQueueWindow 250\n/console nameplateMaxDistance 41\n/console nameplatePlayerMaxDistance 41\n/console nameplateShowEnemies 1\n/console nameplateShowAll 1\n/console nameplateShowClassColor 1\n/console SoftTargetInteract 3\n/console outlineModeShowLootEffectWhenDisabled 1',
  },
  {
    id: 'chap-2',
    chapterNumber: 2,
    title: 'GameSir Nova 2 Lite & Native Gamepad Taint Audit',
    subtitle:
      'Hardware D-Pad mapping, Zero [@mouseover] rule, Build 71309 taint fixes & Narcissus_GamePad OFF',
    targetAudienceTag: 'Hardware & Input',
    estimatedSetupMinutes: 5,
    overviewParagraphs: [
      'Client 1.60.1 (Build 71309, Dec 2026) ships native Gamepad UI in Beta with confirmed quirks: an analog cursor bug on [@mouseover] macros, pressing Interact (A) while an enemy is targeted triggers melee swing instead of looting, and overlapping gamepad frames can trigger InputSequence.lua ERROR #141 or stuck Ignore taint popups on Questie/TomTom/RareScanner/BtWQuests.',
      'Your setup keeps Narcissus_GamePad strictly disabled (correct!). Map GameSir Nova 2 Lite paddles in firmware: L4 -> D-Pad Left and R4 -> D-Pad Right / A so every Rogue ability uses deterministic Target, Focus, or Nearest-Enemy logic.',
    ],
    criticalWarnings: [
      'NEVER write [@mouseover] in any macro—it misfires when analog sticks nudge the virtual pointer.',
      'Keep Narcissus_GamePad disabled permanently and do NOT stack multiple controller UI addons (pick at most one between native Gamepad Beta, Controller Forever v3.9.65, Couch! v0.5.22, or EasyController).',
      'In combat, press /cleartarget before pressing Interact (A/R4) if you need to loot or click a quest valve/book immediately.',
    ],
    configurationSteps: [
      {
        id: 'c2-l4-r4',
        label: 'Verify GameSir Nova 2 Lite L4/R4 Hardware Mapping & Input Legend',
        detail:
          'Confirm L4 sends D-Pad Left (Kick/Target) and R4 sends D-Pad Right / A (Stealth/Interact), and enable Show Input Legend under Options -> Gamepad Beta.',
      },
      {
        id: 'c2-dialogue-cam',
        label: 'Disable Horizontal Camera Pan & Enhanced Hide UI in DialogueUI',
        detail:
          'Client 1.60.1 blocks horizontal camera movement during native gamepad mode and Enhanced Hide UI can taint UI.TopLevelParentShown.',
        linkedAuditFlag: 'dialogueEnhancedHideDisabled',
      },
    ],
  },
  {
    id: 'chap-3',
    chapterNumber: 3,
    title: 'Controller-Safe Skyborne Rogue WPvP Macro Suite',
    subtitle:
      '!Stealth/Sap, Focus Lock, Focus Kick, Blind Peel, StopAttack Vanish & Skyborne Racials',
    targetAudienceTag: 'Rogue & Skyborne',
    estimatedSetupMinutes: 4,
    overviewParagraphs: [
      'A High Order Skyborne Rogue leverages Wind Blessed (+haste), Walk on Air (10-second glide off ledges for cliff escapes after Vanish/Sprint), and Read Leyline -> !Stealth between fights for fast downtime HP recovery without spending Food on minor scrapes.',
      'Because [@mouseover] is banned on 1.60.1 and controller right-clicking unit frames is unreliable mid-fight, pair a one-press Focus Lock macro with [@focus,harm,nodead] Kick/Blind and /stopattack + Vanish.',
    ],
    criticalWarnings: [
      'Always use !Stealth inside spammable opener macros so rapid button presses never cancel Stealth.',
      'Cast Read Leyline BEFORE pressing !Stealth between skirmishes—casting Read Leyline while stealthed breaks Stealth.',
    ],
    configurationSteps: [
      {
        id: 'c3-sap',
        label: 'Import Safe Spammable !Stealth + Sap & Focus Lock Macros',
        detail:
          'Bind !Stealth + Sap to your primary opener slot and Focus Lock to a fast target layer so Kick/Blind always work without mouse hover.',
      },
      {
        id: 'c3-vanish',
        label: 'Bind R4 Emergency /stopattack + /cast Vanish & Clear-Target Macros',
        detail:
          'Prevents auto-attack swing breaks at ~150ms latency and clears soft-locks before looting/interacting; pair retreats with Walk on Air over terrain drops.',
      },
    ],
    consoleOrMacroBlock: '#showtooltip Vanish\n/stopattack\n/cast Vanish',
  },
  {
    id: 'chap-4',
    chapterNumber: 4,
    title: 'Full 65-Module AddOn Inventory & Conflict Resolution',
    subtitle:
      'Live audit of all 65 enabled and disabled folders in your _forever_\\Interface\\AddOns list',
    targetAudienceTag: '65-Addon Audit',
    estimatedSetupMinutes: 8,
    overviewParagraphs: [
      'Your installed 65-module suite combines top-tier Forever tools, but running five separate completionist trackers alongside legacy DBM voice folders creates preventable tooltip clutter and occasional UI taint.',
      'Inspect the complete 65-module inventory matrix below to resolve each amber and red item immediately.',
    ],
    criticalWarnings: [
      'Do NOT install FiveSecondRule alongside NugEnergy on Rogue.',
      'Do NOT re-enable !Swatter or !ImprovedErrorFrame while !BugGrabber + BugSack are active.',
    ],
    configurationSteps: [
      {
        id: 'c4-dbm-audit',
        label: 'Resolve DBM-VPVEM Legacy Folder Check',
        detail: 'Remove standalone DBM-VPVEM if it duplicates DBM-Core merged voice alerts.',
        linkedAuditFlag: 'dbmVpvemConflictCleared',
      },
    ],
  },
  {
    id: 'chap-5',
    chapterNumber: 5,
    title: 'Priority 1–3 Questing Stack & Taming the 5-Tracker Overlap',
    subtitle:
      'Questie (#1) > OneForAll (#2) > RareScanner (#3) while cleanly scoping ATT, BtWQuests & Chronicle',
    targetAudienceTag: 'Questing Stack',
    estimatedSetupMinutes: 7,
    overviewParagraphs: [
      'You currently run Questie, OneForAll, AllTheThings, BtWQuests, and ForeverChronicle together. Without strict boundary rules, all five inject lines into tooltips and drop competing pins across your World Map.',
      'Follow the strict hierarchy: Questie (v12.18.0 + DB v1.1.10 + optional Questie Forever Fixes) owns map pins and lowest-level loops; OneForAll (+ optional Books on Map Forever) owns Library Books, Professions, and Dungeon lists; RareScanner owns rare mobs; BtWQuests acts purely as a chain browser (/btwquests); ForeverChronicle (v1.2.16 / v0.9.5+ safe) acts silently with map pins hidden.',
    ],
    criticalWarnings: [
      'Ensure Questie is v12.6.4+ (Dec 2026: v12.18.0) to prevent chat-link secret value errors and icon-unloading stutter.',
      'Keep AllTheThings at Forever v5.5.0 / v5.5.2+ so 1.60.1 expanded Item IDs resolve cleanly without tooltip lag.',
    ],
    configurationSteps: [
      {
        id: 'c5-att-trim',
        label: 'Trim AllTheThings Duplicate Quest Tooltips & Hide MiniList in PvP',
        detail:
          'Open /att settings -> Tooltips: disable duplicate quest objective clutter and hide MiniList when entering combat/WPvP.',
        commandSnippet: '/att',
        linkedAuditFlag: 'attTooltipTrimmed',
      },
      {
        id: 'c5-btw-pins',
        label: 'Disable BtWQuests World Map Pins',
        detail:
          'In BtWQuests options, uncheck World Map ! pins so Questie icons remain crisp and readable.',
        commandSnippet: '/btwquests',
        linkedAuditFlag: 'btwQuestsMapPinsHidden',
      },
      {
        id: 'c5-fc-layers',
        label: 'Keep ForeverChronicle Map Discovery Layers Hidden',
        detail:
          'Open /fc -> Map Filter and leave Herb/Ore/Quest layers hidden so GatherLite and Questie do not collide. Only use TomTom /way for manual pins.',
        commandSnippet: '/fc',
        linkedAuditFlag: 'chronicleMapLayersHidden',
      },
    ],
  },
  {
    id: 'chap-6',
    chapterNumber: 6,
    title: 'WPvP Situational Awareness: Spy + BetterBlizzPlates + NugEnergy',
    subtitle:
      'Bypassing Forever’s closed Combat Log & channel sync with 41-yard Nameplate Radar',
    targetAudienceTag: 'WPvP Radar',
    estimatedSetupMinutes: 5,
    overviewParagraphs: [
      'In WoW: Forever 1.60.1, addons cannot read hostile combat log entries or broadcast cross-channel sync data outside party/guild. Spy Forever therefore relies exclusively on enemy player nameplates entering range, Target, and Focus.',
      'Critically, Spy ships with "Disable Spy when not flagged for PvP" checked by default—turn that OFF so Kinqxelyoz gets early warnings before entering contested skirmishes, and pair BetterBlizzPlates (v2.2.6d+) with NugEnergy for clean burst pooling.',
    ],
    criticalWarnings: [
      'Press V (Toggle Enemy Nameplates) ON at all times in contested zones—turning plates off blinds Spy.',
      'Uncheck Spy > General > "Disable Spy when not flagged for PvP" so contested-zone scouting never goes silent (verify with /spy debug).',
    ],
    configurationSteps: [
      {
        id: 'c6-bbp',
        label: 'Configure BetterBlizzPlates Class Colors & Out-of-Combat Player Plates',
        detail:
          'Run /bbp -> ensure Enemy Player Nameplates stay visible even out of combat (nameplateShowAll 1, nameplatePlayerMaxDistance 41); enable prominent castbars for L4 Kick interrupts.',
        commandSnippet: '/bbp',
        linkedAuditFlag: 'enemyNameplatesAlwaysOnV',
      },
      {
        id: 'c6-spy',
        label: 'Verify Spy Forever v1.3.8-forever28+ Always-Active Scan & KOS List',
        detail:
          'Run /spy -> uncheck "Disable Spy when not flagged for PvP", enable Stealth audio alerts, and run /spy debug to verify active scanning.',
        commandSnippet: '/spy debug',
      },
    ],
  },
  {
    id: 'chap-7',
    chapterNumber: 7,
    title: 'Rogue Pickpocket Mastery & Dungeon Limits (KaydeesPockets)',
    subtitle:
      'v1.1.2+ (Latest v1.1.7-R) Combat Tooltip Fix & World Map Dungeon Entrance Tracking',
    targetAudienceTag: 'Rogue Class',
    estimatedSetupMinutes: 3,
    overviewParagraphs: [
      'KaydeesPockets places coin-pouch badges above pickpocketable humanoids on nameplates, tracks refill timers, and logs session/lifetime haul value. Because WoW: Forever hides mob details inside dungeons, dungeon pickpockets automatically aggregate on the World Map at the instance entrance.',
      'Verify you are running v1.1.2 or newer (latest Forever release v1.1.7-R) to eliminate Blizzard blocked-tooltip errors during combat transitions.',
    ],
    criticalWarnings: [
      'Never run KaydeesPockets older than v1.1.2—it attempts protected tooltip writes mid-combat and triggers UI block popups.',
    ],
    configurationSteps: [
      {
        id: 'c7-kp-update',
        label: 'Verify KaydeesPockets v1.1.2+ (v1.1.7-R) & Run /kp test',
        detail:
          'Run /kp version and /kp test in game to confirm clean Forever .toc loading and nameplate badge rendering.',
        commandSnippet: '/kp test',
        linkedAuditFlag: 'kaydeesPocketsV112Plus',
      },
    ],
  },
  {
    id: 'chap-8',
    chapterNumber: 8,
    title: 'Lore Immersion Bridge: DialogueUI + Spoken + ForeverQuestTint',
    subtitle: 'Full voiceover for quests & Library Books without breaking rare reward choices',
    targetAudienceTag: 'Immersion & Books',
    estimatedSetupMinutes: 5,
    overviewParagraphs: [
      'Spoken (v3.13.2+) natively bridges with DialogueUI (v1.0.7-d+): clicking a Library Book ("A fine addition to any library\'s collection") opens directly inside DialogueUI’s crisp reader while SpokenReadablesAudio narrates the lore aloud and dims background music.',
      'ForeverQuestTint (/fqt) tints Questie ! and ? pins teal and marks non-vanilla Forever quests with an infinity symbol. Keep Leatrix_Plus and OneForAll quest automation strictly OFF so voiced quests and Missable/Rare Book reward choices (like the Northshire Hammer track) are never auto-skipped.',
    ],
    criticalWarnings: [
      'Review Spoken voice pack release notes before updating blindly—December 2026 updates altered several legacy character voices.',
    ],
    configurationSteps: [
      {
        id: 'c8-spoken-bridge',
        label: 'Enable "Stop When Window Closes" in Spoken Settings',
        detail: 'Prevents lingering narrator audio after closing DialogueUI.',
      },
      {
        id: 'c8-fqt',
        label: 'Enable Teal Questie Map Pin Tinting in ForeverQuestTint',
        detail:
          'Run /fqt -> toggle "Tint Questie ! and ? map icons" ON and test /fqt id on open quests.',
        commandSnippet: '/fqt',
      },
    ],
  },
  {
    id: 'chap-9',
    chapterNumber: 9,
    title: 'Bag Hygiene, Loot Sparkles & Gold Economy Discipline',
    subtitle:
      'Harmonizing Leatrix_Plus v1.60.40+, LootTriage, ForeverLootSparkles v2.0.0+, GatherLite & Auctionator',
    targetAudienceTag: 'Loot & Economy',
    estimatedSetupMinutes: 5,
    overviewParagraphs: [
      'Leatrix_Plus (v1.60.40-forever+) handles fast looting, vendor repair, easy item destroy, and grey-junk selling, while LootTriage highlights disposable items when bags fill mid-loop. ForeverLootSparkles v2.0.0+ cleanly enforces outlineModeShowLootEffectWhenDisabled = 1 without altering Self Highlight or injecting buggy soft-target nameplates.',
      'Protect every Rogue WPvP consumable and Camping component inside LootTriage using Alt+Left-Click star locks, and optionally install Lueur if you want herb/ore/corpse highlights restored.',
    ],
    criticalWarnings: [
      'If ever removing ForeverLootSparkles, untick it under Esc -> Options -> AddOns FIRST (or run /console outlineModeShowLootEffectWhenDisabled 0) and restart the full client (/reload is not enough).',
      'Keep Leatrix_Plus Automate Quests OFF so Rare Book & Missable quest choices are never auto-skipped.',
    ],
    configurationSteps: [
      {
        id: 'c9-ltp',
        label: 'Configure Leatrix_Plus (/ltp) Safely',
        detail:
          'Enable Faster Auto Loot, Auto Repair, Auto Sell Junk, and Max Camera Zoom; keep Automate Quests strictly OFF.',
        commandSnippet: '/ltp',
        linkedAuditFlag: 'leatrixAutoQuestDisabled',
      },
      {
        id: 'c9-triage-lock',
        label: 'Star-Lock WPvP & Camping Essentials in LootTriage',
        detail:
          'Alt+Left-Click your 6 First Aid Healing Potions, Anti-Venoms, Poultices, Tourniquets, Cooking +5% XP rations, and Thistle Tea.',
      },
    ],
  },
  {
    id: 'chap-10',
    chapterNumber: 10,
    title: 'Camping Synergy & Secondary Professions (Fishing/Cooking/First Aid)',
    subtitle:
      'Fish Bowl (+8–10% Stats), +5% XP Food, 6 Healing Potions, Out-of-Combat Curatives & Repair Bot',
    targetAudienceTag: 'Camping & Crafts',
    estimatedSetupMinutes: 4,
    overviewParagraphs: [
      'Camping unlocks at Lv. 5 via "The Great Outdoors" and scales through Basic Campfire (3 slots, Cooking 1), Journeyman Campfire (5 slots, dungeon blueprint), and Expert Campfire (10 slots, Cooking 220). Sitting or crafting beside camp for 1 minute grants 1-hour buffs: Fish Bowl (Fishing 20, +8–10% Stats, exclusive with Kings), Skinning Camp Chair (+2% Crit / Track Beasts, exclusive with Moonkin), First Aid Kit (+3–56 Stamina, exclusive with Fortitude), Leatherworking Camp Tent (Rested XP), and Engineering Reagent Bot / Repair Bot.',
      'First Aid is mandatory Rogue WPvP survival: it crafts 6 Healing Potions (Minor–Major), 4 Anti-Venoms, 4 Disease Poultices, and 3 Bleed Tourniquets. Poultices and Tourniquets are usable ONLY out of combat—ideal immediately after Blind/Gouge reset before Vanish.',
    ],
    criticalWarnings: [
      'BUG ALERT (Nov–Dec 2026): Blueprint: Fishing Rack (Fishing 140) yields near-zero bloated fish in current 1.60.1 builds—do NOT overpay 7–10g on AH until patched.',
      'Disable ForeverFishing Fast Auto Loot if Leatrix_Plus Faster Auto Loot handles general combat looting.',
    ],
    configurationSteps: [
      {
        id: 'c10-fish',
        label: 'Enable ForeverFishing (v0.9.315+) Gamepad Mode & Master Chef',
        detail:
          'Type /fish -> General -> Enable Gamepad Mode -> bind single-press cast/reel for Fish Bowl mats and Master Chef batch +5% XP Cooking.',
        commandSnippet: '/fish',
      },
    ],
  },
  {
    id: 'chap-11',
    chapterNumber: 11,
    title: 'Dungeons, Raids & Group Finder Hygiene',
    subtitle: 'DBM Forever Modules, GTFO Melee Safety & LFGForever Filter Etiquette',
    targetAudienceTag: 'Dungeons & LFG',
    estimatedSetupMinutes: 4,
    overviewParagraphs: [
      'Your DBM stack covers Forever 5-player dungeons (DBM-Party-Forever), Classic dungeons (DBM-Party-Vanilla), world bosses (DBM-Azeroth), and raids (DBM-Raids-Vanilla). GTFO backs you up with instant ground-AoE audio alerts.',
      'LFGForever (/lfg) expands Blizzard’s Group Finder with role, class, level, and cross-language filters plus personal partner ratings.',
    ],
    criticalWarnings: [
      'Turn OFF LFGForever auto-whisper spam to avoid flooding group leaders in the megaserver queue.',
    ],
    configurationSteps: [
      {
        id: 'c11-lfg',
        label: 'Configure LFGForever Filters & Disable Auto-Whisper',
        detail: 'Open /lfg -> set Role (DPS), Level bracket filters, and turn auto-whisper OFF.',
        commandSnippet: '/lfg',
      },
    ],
  },
  {
    id: 'chap-12',
    chapterNumber: 12,
    title: 'Cinematic Photography, Diary Sync & Error Quarantine',
    subtitle: 'CleanPhotoModeForever, Narcissus Studio, AutoBiographer & BugSack',
    targetAudienceTag: 'Visuals & Safety',
    estimatedSetupMinutes: 3,
    overviewParagraphs: [
      'Use CleanPhotoModeForever for instant UI-free landscape shots and Narcissus for character transmog showcases—while keeping Narcissus_GamePad disabled. Assign level-up milestone screenshots to AutoBiographer only so ForeverChronicle does not create duplicate PNGs.',
      '!BugGrabber + BugSack silently quarantine rare addon taint traces while !Swatter and !ImprovedErrorFrame stay safely off.',
    ],
    criticalWarnings: [
      'Keep both !Swatter and !ImprovedErrorFrame disabled forever so BugSack stays conflict-free.',
    ],
    configurationSteps: [
      {
        id: 'c12-screenshots',
        label: 'Deduplicate Auto-Screenshots Across AutoBiographer & ForeverChronicle',
        detail:
          'Disable ForeverChronicle milestone screenshots if AutoBiographer auto-screenshot is enabled.',
      },
    ],
  },
];