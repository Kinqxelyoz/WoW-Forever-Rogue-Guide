import {
  AddonRuleSpec,
  ClientQuirkAdvisory,
  CompanionAddonSpec,
  HardwareBindingRule,
  SafeMacroTemplate,
  SetupProfileConfig,
} from '../types/chronicle';

export const DEFAULT_SETUP_PROFILE: SetupProfileConfig = {
  clientVersion: '1.60.1',
  pingMs: 150,
  inputMode: 'gamesir-nova-2-lite',
  l4Mapping: 'D-Pad Left (Target / Kick Interrupt)',
  r4Mapping: 'D-Pad Right / A (Interact / Vanish-Stealth Layer)',
  allowMouseoverMacros: false,
  addonPriority: {
    questie: true,
    oneForAll: true,
    rareScanner: true,
  },
  rogueTuning: {
    nugEnergyEnabled: true,
    fiveSecondRuleDisabled: true,
    narcissusGamePadDisabled: true,
    spyForeverEnabled: true,
    spyForeverVersion: 'v1.3.8-forever28+',
    nameplateMaxDistance: 41,
    spyScanWhileUnflagged: false,
  },
  auditFixes: {
    leatrixAutoQuestDisabled: false,
    attTooltipTrimmed: false,
    btwQuestsMapPinsHidden: false,
    chronicleMapLayersHidden: false,
    dialogueEnhancedHideDisabled: false,
    kaydeesPocketsV112Plus: false,
    dbmVpvemConflictCleared: false,
    enemyNameplatesAlwaysOnV: true,
  },
  wpvpPosture: 'ambush-first',
};

export const ADDON_RULE_SPECS: AddonRuleSpec[] = [
  {
    id: 'addon-questie',
    name: 'Questie + QuestieDB (Forever Edition)',
    priorityRank: 1,
    recommendedState: 'required-on',
    versionNote: 'Priority #1 (Min v12.6.4+; Dec 2026: v12.18.0 + DB v1.1.10)',
    rationale:
      'Primary routing backbone for Priority 1 lowest-level-first quest loops, breadcrumbs, and missable pins. Optionally pair with Questie Forever Fixes while keeping QuestieTrace disabled.',
    consoleOrSlashCheck: '/questie',
  },
  {
    id: 'addon-oneforall',
    name: 'OneForAll',
    priorityRank: 2,
    recommendedState: 'required-on',
    versionNote: 'Client 1.60.1 Priority #2',
    rationale:
      'Central encyclopedia for Library Books (proximity chimes), Camping recipes, First Aid Healing Potions/Poultices/Tourniquets, Dungeon loot, and Cheap Upgrades. Keep its quest automation OFF.',
    consoleOrSlashCheck: '/ofa',
  },
  {
    id: 'addon-rarescanner',
    name: 'RareScanner',
    priorityRank: 3,
    recommendedState: 'required-on',
    versionNote: 'Client 1.60.1 Priority #3',
    rationale:
      'Detects rare creatures, Skinning Pristine targets, and hidden world treasures along smooth zone loops via visible nameplates and vignette alerts.',
    consoleOrSlashCheck: '/rarescanner',
  },
  {
    id: 'addon-spy-forever',
    name: 'Spy (Spy Forever)',
    recommendedState: 'required-on',
    versionNote: 'v1.3.8-forever28+ (WPvP Mandatory)',
    rationale:
      'Client 1.60.1 closes both the combat log and global custom-channel addon sync; Spy relies 100% on visible enemy nameplates, Target, and Focus. Uncheck "Disable Spy when not flagged for PvP" and lock nameplateMaxDistance + nameplatePlayerMaxDistance at 41.',
    consoleOrSlashCheck: '/spy debug && /dump GetCVar("nameplatePlayerMaxDistance")',
  },
  {
    id: 'addon-nugenergy',
    name: 'NugEnergy',
    recommendedState: 'required-on',
    versionNote: 'Rogue Energy Tick Tracker',
    rationale:
      'Tracks exact 20-energy tick timing for Rogue burst pooling, Cheap Shot -> Gouge transitions, and emergency Kick/Vanish energy buffers.',
    consoleOrSlashCheck: '/nugenergy',
  },
  {
    id: 'addon-fivesecondrule',
    name: 'FiveSecondRule',
    recommendedState: 'strictly-off',
    versionNote: 'Disable on Rogue',
    rationale:
      'Caster mana-tick addon; unnecessary overhead on an Energy Rogue. Keep disabled and rely on NugEnergy.',
    consoleOrSlashCheck: 'Keep Uninstalled / Disabled on Kinqxelyoz',
  },
  {
    id: 'addon-narcissus-gamepad',
    name: 'Narcissus_GamePad',
    recommendedState: 'strictly-off',
    versionNote: 'Disabled (Verified in User List)',
    rationale:
      'Conflicts with Client 1.60.1 native Gamepad UI routing and GameSir Nova 2 Lite D-Pad paddle bindings.',
    consoleOrSlashCheck: 'Verified Disabled in AddOns List',
  },
];

export const GAMESIR_BINDING_RULES: HardwareBindingRule[] = [
  {
    id: 'bind-l4',
    controlLabel: 'Back Paddle L4',
    bindingTarget: 'D-Pad Left',
    rogueRole:
      'Dedicated Kick / Gouge interrupt or Focus-lock swap without releasing movement sticks.',
    bugSafetyNote: 'Pure hardware D-Pad bind prevents Client 1.60.1 analog cursor drift.',
  },
  {
    id: 'bind-r4',
    controlLabel: 'Back Paddle R4',
    bindingTarget: 'D-Pad Right / A (Interact)',
    rogueRole:
      'Vanish/Stealth panic switch or Soft-Target Interact for Library Books, Camp objects, and Pickpocket looting. Pair with Skyborne Walk on Air for cliff resets.',
    bugSafetyNote:
      'On 1.60.1 Gamepad UI, pressing Interact while an enemy is targeted triggers melee auto-attack—use /cleartarget before soft-interacting mid-combat.',
  },
  {
    id: 'bind-macro-rule',
    controlLabel: 'Macro & Skyborne Policy',
    bindingTarget: 'Target / Focus / Nearest Enemy Only',
    rogueRole:
      'Guarantees Sap, Blind, Kick, and Cheap Shot fire reliably in contested WPvP. Use High Order Read Leyline then !Stealth between fights for fast HP recovery.',
    bugSafetyNote: 'NEVER use [@mouseover] macros in Client 1.60.1 due to the analog stick hover bug.',
  },
];

export const SAFE_ROGUE_MACROS: SafeMacroTemplate[] = [
  {
    id: 'macro-stealth-sap',
    title: 'Safe Spammable !Stealth & Sap (Zero Mouseover)',
    purpose:
      'Enters Stealth cleanly out of combat without toggling it off, acquires hostile target, and casts Sap.',
    command:
      '#showtooltip Sap\n/cast [nostealth,nocombat] !Stealth\n/cleartarget [dead][help]\n/targetenemy [noexists]\n/cast [stealth] Sap',
    isControllerSafe: true,
    forbiddenPatternNote: 'Strictly avoids [@mouseover] to bypass Client 1.60.1 analog cursor bug.',
  },
  {
    id: 'macro-focus-lock',
    title: 'Controller-Safe WPvP Focus Lock / Clear',
    purpose:
      'Locks your current hostile target into @focus without needing mouseover right-click on unit frames.',
    command:
      '/focus [@target,harm,nodead]\n/clearfocus [@target,noexists][@target,dead][@target,help]',
    isControllerSafe: true,
    forbiddenPatternNote: 'Eliminates analog pointer drift when setting Focus targets for Kick and Blind.',
  },
  {
    id: 'macro-kick-focus',
    title: 'L4 Quick Kick (Focus / Current Target)',
    purpose: 'Interrupts Focus caster first, falling back to Current Target via L4 -> D-Pad Left.',
    command: '#showtooltip Kick\n/cast [@focus,harm,nodead] Kick; Kick',
    isControllerSafe: true,
    forbiddenPatternNote: 'Uses [@focus] and current target only—zero mouseover dependency.',
  },
  {
    id: 'macro-blind-focus',
    title: 'Safe WPvP Blind Peel (Focus / Target)',
    purpose:
      'Peels a secondary WPvP threat via Focus or resets current target cleanly for First Aid recovery.',
    command: '#showtooltip Blind\n/cast [@focus,harm,nodead] Blind; Blind',
    isControllerSafe: true,
    forbiddenPatternNote: 'Never write [@mouseover] Blind on Client 1.60.1.',
  },
  {
    id: 'macro-vanish-panic',
    title: 'R4 Emergency Vanish + StopAttack',
    purpose: 'Halts auto-attacks immediately before Vanish so ~150ms latency does not break Stealth.',
    command: '#showtooltip Vanish\n/stopattack\n/cast Vanish',
    isControllerSafe: true,
    forbiddenPatternNote: 'Pairs with SpellQueueWindow = pingMs + 100 (250ms at 150ms ping).',
  },
  {
    id: 'macro-pickpocket-opener',
    title: 'KaydeesPockets Pickpocket -> Cheap Shot',
    purpose: 'Loots humanoid pockets automatically before Cheap Shot opener while leveling.',
    command: '#showtooltip Cheap Shot\n/cast Pick Pocket\n/cast Cheap Shot',
    isControllerSafe: true,
    forbiddenPatternNote: 'Ensures KaydeesPockets logs every humanoid steal outside dungeons.',
  },
  {
    id: 'macro-clear-interact',
    title: 'Gamepad Anti-AutoAttack Target Clear',
    purpose:
      'Drops soft-locked enemy targets immediately so R4 / A interacts with Library Books or Camp objects cleanly.',
    command: '/cleartarget\n/stopattack',
    isControllerSafe: true,
    forbiddenPatternNote: 'Workaround for the 1.60.1 Gamepad Interact-vs-Melee bug near hostile mobs.',
  },
];

export const CLIENT_CVAR_COMMANDS: string[] = [
  '/console SpellQueueWindow 250',
  '/console nameplateMaxDistance 41',
  '/console nameplatePlayerMaxDistance 41',
  '/console nameplateShowEnemies 1',
  '/console nameplateShowAll 1',
  '/console nameplateShowClassColor 1',
  '/console SoftTargetInteract 3',
  '/console outlineModeShowLootEffectWhenDisabled 1',
  '/console cameraDistanceMaxZoomFactor 2.6',
];

export const COMPANION_ADDON_RECOMMENDATIONS: CompanionAddonSpec[] = [
  {
    id: 'comp-questie-fixes',
    name: 'Questie Forever Fixes',
    category: 'Questing & Books',
    statusTag: 'Recommended',
    summary:
      'Lightweight community patch that fixes missing Forever-exclusive quest spawns and drop rates inside QuestieDB.',
    synergyNote: 'Runs alongside Questie v12.6.4+ / v12.18.0 without altering core files.',
  },
  {
    id: 'comp-books-on-map',
    name: 'Books on Map Forever',
    category: 'Questing & Books',
    statusTag: 'Recommended',
    summary: 'Pins all 38–40 Library Books across zones to complement OneForAll proximity chimes.',
    synergyNote: 'Toggle pins ON during book sweeps so Priority #1 Questie loops stay uncluttered.',
  },
  {
    id: 'comp-latencyguard',
    name: 'LatencyGuard',
    category: 'Latency & Input',
    statusTag: 'Recommended',
    summary:
      'Dynamically adjusts SpellQueueWindow when SEA / Thailand routing fluctuates around 150ms.',
    synergyNote: 'Maintains pingMs + 100 responsiveness automatically without manual console edits.',
  },
  {
    id: 'comp-save-my-config',
    name: 'Forever - Save My Config (/fconfig)',
    category: 'Latency & Input',
    statusTag: 'Recommended',
    summary:
      'Exports named backups of your keybinds, character/account macros, CVars, and AddOn SavedVariables.',
    synergyNote: 'Insurance against 1.60.1 SavedVariables profile resets on client updates.',
  },
  {
    id: 'comp-controller-suite',
    name: 'Controller Forever (v3.9.65) / Couch! (v0.5.22) / EasyController',
    category: 'Latency & Input',
    statusTag: 'Optional Niche',
    summary:
      'Forever-native controller crossbar, macro sequence, and daisywheel chat-keyboard tools built around Gamepad UI.',
    synergyNote: 'Install at most ONE controller UI helper; keep Narcissus_GamePad strictly OFF.',
  },
  {
    id: 'comp-lueur',
    name: 'Lueur + Forever Campfire',
    category: 'Visuals & Camp',
    statusTag: 'Optional Niche',
    summary:
      'Lueur restores herb/ore/loot glints after ForeverLootSparkles v2.0.0 removed soft-target sparkles; Forever Campfire speeds up Fish Bowl & Repair Bot placement.',
    synergyNote: 'Keep ForeverLootSparkles v2.0.0+ active for quest sparkles (CVar = 1).',
  },
];

export const CLIENT_1601_KNOWN_QUIRKS: ClientQuirkAdvisory[] = [
  {
    id: 'quirk-spy-unflagged',
    severity: 'critical',
    title: 'Spy Forever Silent When Unflagged by Default',
    symptom:
      'Spy misses approaching Horde scouts in contested zones before Kinqxelyoz flags for PvP.',
    workaround:
      'Open /spy -> General -> uncheck "Disable Spy when not flagged for PvP", keep Enemy Nameplates (V) ON at 41yd, and test with /spy debug.',
  },
  {
    id: 'quirk-gamepad-taint',
    severity: 'critical',
    title: 'Native Gamepad UI Error #141 & Stuck Taint Popups (Build 71309)',
    symptom:
      'Overlapping gamepad frames can trigger InputSequence.lua errors or stuck "Disable / Ignore" popups on Questie, TomTom, RareScanner, or BtWQuests.',
    workaround:
      'Keep Narcissus_GamePad OFF, DialogueUI Enhanced Hide UI OFF, !BugGrabber + BugSack ON, and avoid stacking extra gamepad addons simultaneously.',
  },
  {
    id: 'quirk-gamepad-interact',
    severity: 'critical',
    title: 'Gamepad Interact Triggers Melee Swing in Combat',
    symptom:
      'Pressing A / R4 to loot or read a quest object while an enemy is targeted initiates melee attack instead of interacting.',
    workaround:
      'Press /cleartarget + /stopattack (macro-clear-interact) before pressing Interact, or disengage outside melee reticle range.',
  },
  {
    id: 'quirk-fishing-rack',
    severity: 'warning',
    title: 'Blueprint: Fishing Rack (Fishing 140) Bugged Loot Table',
    symptom:
      'Camping Fishing Rack yields near-zero bloated fish in current 1.60.1 builds despite high Auction House prices.',
    workaround:
      'Skip Blueprint: Fishing Rack until patched; prioritize Fish Bowl (Fishing 20) for +8–10% all stats instead.',
  },
  {
    id: 'quirk-first-aid-curatives',
    severity: 'warning',
    title: 'Poultices & Tourniquets Are Out-of-Combat Only',
    symptom:
      'Trying to cleanse Disease or Bleeds mid-fight fails and leaves DoT ticks active to break Stealth/Vanish.',
    workaround:
      'Use Gouge or Blind to drop combat (or Anti-Venom for Poison), then apply Poultice/Tourniquet BEFORE committing Vanish.',
  },
];