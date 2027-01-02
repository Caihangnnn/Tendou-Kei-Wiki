/* ==========================================================================
   Tendou Kei Wiki — English UI & Page Content Dictionary
   ========================================================================== */

window.KEI_WIKI_I18N_EN = {
  // Page Titles
  "title.index": "Tendou Kei (Industrial Revolution) — Profile | DST Wiki",
  "title.items": "Item Catalog & Details — Tendou Kei Wiki",
  "title.protocols": "Protocols & Equipment Analysis — Tendou Kei Wiki",
  "title.tech": "Tech Tree & Adventure Log — Tendou Kei Wiki",
  "title.guide": "Industrial Guide — Power · Starlink · Automation · Drone · Crops | Tendou Kei Wiki",
  "title.feedback": "Community Feedback — Tendou Kei Wiki",
  "title.license": "Copyright & License — Tendou Kei Wiki",
  "title.about": "About & Mod Configuration — Tendou Kei Wiki",

  // Common UI
  "common.search": "Search",
  "common.loading": "Loading…",
  "common.copy": "Copy",
  "common.copied": "Copied",
  "common.copyManual": "Copy manually",

  // ===================== INDEX.HTML =====================
  "index.h1": "Character Profile",
  "index.carousel.prev": "Previous",
  "index.carousel.next": "Next",
  "index.carousel.cap0": "Character Portrait (Default)",
  "index.carousel.cap1": "Mod Emblem (Super Phenomenon Task Force)",
  "index.carousel.cap2": "In-Game Preview",
  "index.charName": "Tendou Kei (Industrial Revolution)",
  "index.charSubtitle": "Millennium Science School · Super Phenomenon Task Force (often at Game Dev. Dept.) · 天童 ケイ / Tendou Kei",
  "index.stat.powerTitle": "Energy (replaces Hunger): Base 120, up to 180 at 7 slots; recharge primarily with batteries",
  "index.stat.powerLabel": "Energy",
  "index.stat.stabilityTitle": "Stability (replaces Sanity): Base 120, up to 180 at 7 slots; completely immune to darkness, wetness, and monster auras",
  "index.stat.stabilityLabel": "Stability",
  "index.stat.integrityTitle": "Integrity (replaces Health): Base 120, +10 per extra Protocol Slot up to 180 at 7 slots; immune to max health penalties",
  "index.stat.integrityLabel": "Integrity",
  "index.tagLabel": "Tags:",
  "index.tag1": "Industrial Power",
  "index.tag2": "Protocol Builds",
  "index.tag3": "Gear Analysis",
  "index.tag4": "Rotor Drone",
  "index.tag5": "Tech Tree",
  "index.tag6": "Starlink logistics",
  "index.quoteBox":
    '<strong>Tendou Kei</strong>: "My name is Kei — I am who I am."<br><span style="font-size:0.86rem;opacity:0.85;">* Recharges Energy with electricity; normal food has very weak recovery · Protocol Slots for combat &amp; analyzed gear · Industrial power grid &amp; Rotor Drone</span>',

  // Index - Lore / Changelog
  "index.lore.tabAria": "Switch between Changelog and Canon Profile",
  "index.lore.tabChangelog": "Changelog",
  "index.lore.tabProfile": "Canon Profile",
  "index.lore.latest": "Latest release",
  "index.cl.v1016.title": "v1.0.16 · Adventure Journal crash fix",
  "index.cl.v1016.items": `
    <li>Fixed a client crash when opening the Status tab of the Adventure Journal. Mini Aris display modes, fused page counts and page arrows can now be changed normally.</li>
    <li>Four creatures in Data Recorder challenges now load their required behaviors directly to avoid initialization errors caused by load order.</li>`,
  "index.cl.v1015.title": "v1.0.15 · Eclipse Reactor and Starlink team channels",
  "index.cl.v1015.items": `
    <li>Research the <a href="./items.html?id=kei_generator_eclipse">Eclipse Reactor</a> at the Dubhe Computation Array after unlocking both the Lunar and Shadow Reactors. It generates 6 kW without fuel. Time your lunar and shadow feeds and control the temperature to reach <strong>36 kW</strong>.</li>
    <li>Each pillar injects one unit when its signal changes from red to green. Starlink can restock one material per pillar. Place a Temperature Sensor between the pillars to read the core temperature. <a href="./items.html?id=kei_generator_eclipse#eclipse-wiring">Wiring diagram (collapsed) →</a></li>
    <li>Starlink terminals join Team 01 by default. Builders on the same team channel share stock and production lines. Enable bridging at both ends for Surface–Caves transfers. The Handheld lists team and personal channels separately. <a href="./guide.html#starlink-access">Sharing settings →</a></li>
    <li>The Adventure Journal uses carried items and open chests first, then draws only from your own online storage. The <a href="./guide.html#starlink-scanner">Chest Scanner</a> supports 10 more stationary chest types from The Book of All Things. Cooking and honey slots stay reserved.</li>
    <li><a href="./items.html?id=kei_potential_activation">Potential Overdrive</a> now grants 4× damage and 80% damage absorption for 240 seconds. Advanced Antlion spikes hit only the original target. Advanced Dragonfly flames no longer spread or burn loot.</li>
    <li>Fixed the action priority for Warp to Drone at portals and added checks for third-party integrations and item transfers. <a href="https://steamcommunity.com/sharedfiles/filedetails/changelog/3862648496/?l=english">Full change notes →</a></li>
  `,
  "index.cl.v1014.title": "v1.0.14 · Weather, seasons and chest scanning",
  "index.cl.v1014.items": `
    <li>Tier 1 Sensors research unlocks the <a href="./items.html?id=kei_sensor_weather">Weather Sensor</a> and <a href="./items.html?id=kei_sensor_season">Season Sensor</a>. The first sends green during rain or snow. The second lets you set each season separately, with green only in winter by default. Neither needs power. <a href="./guide.html#signal">See how to wire them →</a></li>
    <li>Tier 2 Starlink research now unlocks the <a href="./items.html?id=kei_logistics_scanner">Starlink Chest Scanner</a>. Craft it with 1 Electrical Doodad and 2 Moon Shards. Existing saves with Starlink research can craft it immediately.</li>
    <li>Pick up the scanner and right-click one closed modded chest to register its type. The Surface and Caves save scans separately. Refresh Ports and link each chest you want to use. Vanilla chests still work immediately. <a href="./guide.html#starlink-scanner">See how to scan →</a></li>
    <li>Botanist no longer duplicates oversized crops or items retrieved from a Telelocator Focus or Potter’s Wheel. Regular crops and seeds keep their bonus. <a href="./items.html?id=kei_ripen_spell">Bountiful Harvest</a> still matures Sproutrock saplings. Harvested fruit regrows naturally.</li>
    <li>Legion’s Foliageath no longer accepts digitized weapons. Physical weapons can still be sheathed and drawn.</li>
    <li>Fixed oversized recipe, inventory and container icons for the scanner, Creature Sensor, Power Sensor and Smart Breaker. Added the missing Starlink Terminal map icon reference.</li>
  `,
  "index.cl.v1013.title": "v1.0.13 · Starlink logistics and automatic crafting",
  "index.cl.v1013.items": `
    <li>Tier 2 Starlink research unlocks the <a href="./items.html?id=kei_logistics_terminal">Terminal</a> and <a href="./items.html?id=kei_logistics_remote">Handheld</a> together. A terminal draws 120 W, holds 24 slots and links up to 24 chests or machines within 6 turf tiles.</li>
    <li>Organize storage across 16 channels per builder. The handheld reaches your own powered channels anywhere in the current world. Switch bags, move items by page, quick-stack matching items and toggle night mode.</li>
    <li>Collect outputs, refill inputs and fuel, and switch machines on or off at stock thresholds. Enable World bridge on both ends to move goods between the Surface and Caves. Both terminals need the same builder and channel. Set local reserves to protect supplies.</li>
    <li>Craft lists the builder’s learned Refining recipes, including compatible mod recipes. Preview costs, add a batch or maintain a stock target. Production runs in whole batches.</li>
    <li>Once researched, the <a href="./tech.html#taskbook">Adventure Log</a> can take missing task items from your own online storage. Pick a channel or use Bags only. Research still uses Mini Aris.</li>
    <li>New terminals share stock and management by default. Only the builder can restrict access under Network. Selected Legion and Functional Medal containers and machines are supported. <a href="./guide.html#logistics">Read the Starlink guide →</a></li>
  `,
  "index.cl.v1012.title": "v1.0.12 · Shadow Power and Automation",
  "index.cl.v1012.items": `
    <li>Unlock the <a href="./items.html?id=kei_generator_shadow">Shadow Reactor</a> and <a href="./items.html?id=kei_lunar_collector">Lunar Energy Collector</a> together at Tier 3. The reactor generates 2,000–4,000 W and explodes at zero lunar energy. After 60 seconds, you can build an Oil Well over the fissure.</li>
    <li>Research <a href="./items.html?id=kei_utilities_electric_moonshadow_item">Moonshadow Cable</a> at Tier 3 after High-Voltage Wire. Each craft yields 4 cables rated for 500,000 W.</li>
    <li>Tier 1 Sensors now unlocks the Creature Sensor, Power Sensor and Smart Breaker. Control devices by species, count or grid load.</li>
    <li>Research the Lunar Reactor at Tier 4 with one Enlightened Crown. Build it with one charged Spark Ark and 10 Brightshade Repair Kits. It still runs on an Enlightened Shard.</li>
    <li>The Scavenger Rover’s range increases from 5 to 8 tiles and its speed from 4.2 to 8. It carries full seed stacks, unloads in batches and handles Palmcone Trees and Marble Shrubs.</li>
    <li>Both Nightmare Werepig tiers prevent sinkhole slows. Fixed repeated triggers from secondary and reflected damage and added missing building map icons. Building icons are smaller. Sensors, the Smart Breaker and all three logic gates stay off the map.</li>
  `,
  "index.cl.v1011.title": "v1.0.11 · Moleworm Night Vision and Malbatross Changes",
  "index.cl.v1011.items": `
    <li>Blue CD Gift Boxes can now contain the Moleworm Protocol. It gives you soft moonlit vision at night and in caves, preserving natural colors.</li>
    <li>Malbatross now adds <strong>1 wetness per second</strong> at Basic or <strong>2 per second</strong> at Advanced, on land and over water. Only the higher rate applies when both are equipped. Advanced no longer boosts damage or movement speed over water.</li>
    <li>Either tier of Malbatross suspends Moose/Goose wetness immunity. Remove all Malbatross Protocols to restore it.</li>
    <li>Fixed protocols failing to reactivate promptly after revival. For local hosts, moving the mouse after clicking no longer shifts the placement of a wire node.</li>
  `,
  "index.cl.v1010.title": "v1.0.10 · Bio Generators and Protocol Fixes",
  "index.cl.v1010.items": `
    <li>Research Bio Generators at a Tier 2 lab to unlock the <a href="./items.html?id=kei_pig_crank">Pig Gym</a> and <a href="./items.html?id=kei_bunny_treadle">Bunny Gym</a> together. Each produces <strong>600 W</strong> while running.</li>
    <li>Use meat to attract Pigs and vegetables to attract Bunnymen. Pigs sleep at night and Bunnymen sleep during the day. Meals and sleep pause generation. Workers leave when food runs out or the gym is dismantled.</li>
    <li>Mini Aris page upgrades now cost at most the XP limit for the server’s maximum Protocol Slot count.</li>
    <li>Basic Attribute Protocols stay active during dormancy. Fixed health loss on load, lingering effects after removing virtual weapons, and incorrect hand poses after switching weapons.</li>
  `,
  "index.cl.v109.title": "v1.0.9 · Settings and Compatibility Fixes",
  "index.cl.v109.items": `
    <li>Hosts can disable Deconstruction Staff analysis and Data Disk substitution independently. Both restrictions default to off.</li>
    <li>When substitution is disabled, projects with material costs only offer Use Items. The server rejects substitute payments. Disk-only research is unaffected.</li>
    <li>Fixed Nimble Hands skipping the action needed to track progress when rummaging through large junk piles and similar targets.</li>
    <li>The character command wheel no longer opens drone controls by mistake. Affected container panels now wait until positioned before appearing.</li>
    <li>Fixed errors that could occur after a player leaves when refreshing protocol slots, updating Life Protocol recipes or processing Dragonfly Protocol damage.</li>
    <li>Fixed potential recursion when the Antlion Recorder and other mods modify damage handling. Portable generators can still calculate core capacity when shards run different mod versions.</li>`,
  "index.cl.v108.title": "v1.0.8 · Drone Power and Generators",
  "index.cl.v108.items": `
    <li>Right-click the Drone Controller with a Portable Battery to restore 33% charge or an Electrobank to fully recharge the drone and get an Empty Electrobank back. A fully charged drone accepts neither.</li>
    <li>Active beams draw 1, 2 or 3 extra power per second depending on the skill and its level. Research upgrades take effect even while the beam is active.</li>
    <li>The 400 W wood generator now runs twice as long per fuel item. Logs and charcoal add 60 seconds each, boards add 240 seconds, and the maximum reserve is 960 seconds.</li>
    <li>Portable generators now accept gold nuggets as cores. A gold core holds 10% of the standard charge.</li>
    <li>An oil well keeps its nightmare fissure open even without power. The fissure stays passable and spawns no nightmares. Removing the well restores normal cycles.</li>
    <li>Use the new recycling recipe to reclaim 200 EXP from the Analysis CD in the first protocol slot.</li>
    <li>Fixed the player's shadow, light and protocol effects moving with the drone during remote flight.</li>
    <li>Fixed incorrect slot displays in Mini Aris after collecting beached kelp. If storage is full, the root drops on the ground.</li>
  `,
  "index.cl.v107.title": "v1.0.7 · Drone Upgrade, Oil Well & Multiplayer Fixes",
  "index.cl.v107.items": `
    <li>Added Power Efficiency II to Tier 3 research. Drones now recharge while Follow is the only active mode.</li>
    <li>Updated Tier 3 Virtual Armor Upgrade materials: replaced W.A.R.B.I.S. Armor with Night Armor.</li>
    <li>Airborne drones no longer intercept clicks when building, tilling or planting.</li>
    <li>Fixed cave fissures blocking Oil Well construction or deployment and wells failing to connect to fissures.</li>
    <li>Fixed Data Recorder challenges interfering with normal Scrappy Werepig spawns. Improved data sync between shards and compatibility with other mods.</li>`,
  "index.cl.v106.title": "v1.0.6 · Data Recorder Compatibility, Myriad Protocols & Riding Controls",
  "index.cl.v106.items": `
    <li><strong>Data Recorder</strong> — Improved compatibility with boss enhancement mods and fixed a server crash during the Scrappy Werepig challenge with certain mods enabled.</li>
    <li><strong>Myriad Protocols</strong> — Silver Tongue once again doubles gold from the Pig King and now doubles Desert Stones from the Antlion.</li>
    <li><strong>Controls</strong> — Right-clicking yourself now prioritizes Hibernate over the Nightmare Werepig leap. Leap Slam, Dash, Parry and Hibernate are disabled while mounted to prevent getting stuck.</li>`,
  "index.cl.v105.title": "v1.0.5 · Protocol Slot Hotkey, Status Layout & Balanced Batteries",
  "index.cl.v105.items": `
    <li><strong>Protocol Slot toggle hotkey (default <code>L Ctrl</code>) &amp; keybind reset</strong>: Added a customizable hotkey in the Adventure Log "Status" tab to expand/collapse the protocol sidebar (default <code>L Ctrl</code> triggers only on a solo press-and-release so it won't conflict with inventory split or combat modifiers; rebinding to another key toggles immediately on press). Also redesigned the left settings panel into a balanced 2×3 keybind grid above paired Display &amp; Right-Click Priority columns, with a new "Reset" button to restore default bindings.</li>
    <li><strong>Balanced grid battery scheduling</strong>: Power networks now always prioritize <strong>Large Batteries</strong> over Smart Batteries when both charging and discharging. Within each tier, charging fills the lowest-percentage group first and discharging drains the highest-percentage group first until levels equalize, then shares load proportionally by capacity without transferring energy between batteries.</li>
    <li><strong>Nightmare Werepig leap reticule fixes</strong>: Unified aiming state sync to fix local-host reticule lag, prevented vanilla gear/controller refreshes from erroneously recreating the leap reticule or stacking duplicate camera listeners, and ensured clean teardown on shard transitions, death, protocol removal, and Dormant Mode.</li>`,
  "index.cl.v104.title": "v1.0.4 · Split Deep Implantation & 4× Wire Output",
  "index.cl.v104.items": `
    <li><strong>Deep Implantation split into two recipes</strong>. After placing a protocol in Slot 1, "Deep Implantation - Basic Protocol" costs only 1,000 XP without needing all slots unlocked. "Deep Implantation - Combat Protocol" still requires all slots unlocked and full XP, consuming all XP on use. Picking the wrong recipe shows a prompt without consuming XP or the CD.</li>
    <li><strong>All four wires now craft 4 at a time</strong>. Wire, Conductive Wire, High-Voltage Wire, and Automation Wire output increased from 1 to 4 per craft with unchanged ingredients.</li>
    <li><strong>"Active" totals added to Adventure Log</strong>. Select any Basic Protocol under the "Data" tab to view combined stat changes from slotted and implanted protocols, capped to actual effective limits ("None" when inactive).</li>`,
  "index.cl.v103.title": "v1.0.3 · Collection Beam Rework & Multi-Mod Compatibility",
  "index.cl.v103.items": `
    <li><strong>Collection Beam II harvesting rework</strong>: Adopted vanilla Shadow Reaper plant-picking logic (filtering by <code>HARVESTABLE_PLANT_TARGET_TAGS</code> and calling <code>pickable:Pick(TheWorld)</code> before pulling drops into Mini Aris), ensuring compatibility with Uncompromising Mode Beta and Harder Mode while eliminating harvesting crashes.</li>
    <li><strong>Tech &amp; compatibility fixes</strong>: Adapted to Harder Mode's <code>Harder Prototyper Level</code> using highest tech tier, deferred tech-tree evaluation wrapping to research component init, and fixed first-bind map action wrapping when no other map mods are loaded.</li>
    <li><strong>Container &amp; Boss stability</strong>: Fixed crashes when locked items inside Mini Aris were destroyed; added <code>nocorpse</code> / <code>nolunarmutate</code> tags to all Data Recorder bosses and minions (including Deerclops and Bearger) to prevent corpses or unintended lunar mutations.</li>`,
  "index.cl.v102.title": "v1.0.2 · Multi-Mod Compatibility & QoL Fixes",
  "index.cl.v102.items": `
    <li><strong>Multi-mod compatibility</strong>: Fixed cave-shard Adventure Log creature scanning crashes with Uncompromising Mode; prevented low-priority attack-speed mods from overriding Kei's speed protocols; chained character map/right-click special actions instead of overwriting other mods.</li>
    <li><strong>Gear &amp; audio polish</strong>: Fixed unequipping virtual armor accidentally stripping innate fire immunity tags; fixed Jukebox shuffle range and local host playback interruption; removed the Survey Drone's constant idle loop noise.</li>`,
  "index.cl.v100.title": "v1.0.0 Official Release · Final Polish & Versioning Standard",
  "index.cl.v100.items": `
    <li><strong>Official release &amp; versioning</strong>: Industrial Revolution <code>v1.0.0</code> released (leading digit <code>1</code> = release, <code>0</code> = beta).</li>
    <li><strong>Final audit fixes</strong>: Fixed T2–T4 lab direct-deploy recipes bypassing research unlocks; fixed Dormant Mode footstep interception infinite recursion and synced Dormant Cradle skins; fixed Protocol Drain Sound default fallback; cleaned music debug logs and polished in-game descriptions.</li>
    <li><strong>Wiki &amp; search</strong>: Updated mod name and Blue Archive/character server filter tags; completed all 10 Myriad Protocol guides, 17 Data Recorder boss mechanics, and <a href="./about.html#commands">debug &amp; console commands</a>.</li>`,
  "index.cl.d24.title": "Mini Aris Freshness, Analyzer Rework & In-Game Wiki Link",
  "index.cl.d24.items": `
    <li><strong>Mini Aris &amp; Sky Field</strong>: Food now spoils normally inside Mini Aris until max pages are unlocked, which grants <strong>permanent freshness</strong>; Sky Field surface shield now also prevents <strong>summer smoldering</strong>.</li>
    <li><strong>Plant Genetic Analyzer rework</strong>: Expanded from 1-in/1-out to a <strong>4-input + 4-output</strong> tray; stays openable while running and skips seeds if no output slot is free.</li>
    <li><strong>Research &amp; polish</strong>: Slot unlocks, Mini Aris upgrades, and Virtual Armor upgrades consolidated into Lab research; added a "<strong>Mod Wiki</strong>" button to Adventure Log settings; fixed sidebar parentless errors, muted footsteps while dormant, and muted Kei speech while piloting the drone.</li>
    <li><strong>License</strong>: Adopted the Caihangnnn Mod Source License v1.0 allowing qualifying standalone patches to be published freely without prior approval.</li>`,
  "index.cl.d23.title": "Balance Adjustments, Hermit Crafting & Wiki Updates",
  "index.cl.d23.items": `
    <li><strong>Oil &amp; Milestones</strong>: Petroleum Generator burn time extended to <strong>480s</strong> per Crude Oil; Oil Well cycle adjusted to <strong>120s/oil</strong>; Adventure Log milestone box cadence updated to <strong>5 / 10 / 20 / 40</strong>.</li>
    <li><strong>Skin labels</strong>: Added an <strong>(AI)</strong> suffix to character skins other than "Reborn" and "Decagrammaton" in the Adventure Log Status tab.</li>
    <li><strong>Myriad Protocols &amp; config cleanup</strong>: Removed 9 crop mutation/analyzer config options (fixed to defaults); unified 5 spell-type Myriad Protocols to <strong>100 XP</strong>; moved 2 Pearl friendship protocols to the Hermit Crab Station; added Scav-Bot &amp; T2 Rover Charging Station research.</li>`,
  "index.cl.d22.title": "Recipe Overhaul, Drone Polish & QoL Improvements",
  "index.cl.d22.items": `
    <li><strong>Mechanics</strong>: Removed standalone Drone crafting tab and moved Controller to Survivor tab; Folded Star Chart teleport now costs <strong>100 XP</strong>; removed Sky Field humming; disabled eating Gears and fixed native hunger absorption.</li>
    <li><strong>Recipes &amp; Tech Tree</strong>: Renamed Repair Tool to "Repair Core" (Electrical Doodad → Glommer's Goop); Fuelweaver Basic CD Bone Armor → Shadow Thurible; Ore Reconstructor raised to <strong>1,600 W</strong>; rebalanced T4 labs, generators, and drone beam recipes.</li>
    <li><strong>Assets</strong>: Removed "Kit" suffix from structure names and quotes; consolidated industrial item atlases.</li>`,
  "index.cl.d21.title": "Direct Structure Deployment & Drone Beam Iteration",
  "index.cl.d21.items": `
    <li>Switched industrial structures to direct deployment, added Battery Synthesizer art, restored drone beam patterns and survey markers, polished Fishing Beam spin, and unified protocol tiers into "Basic / Myriad / Combat".</li>`,

  "index.profile.intro":
    'Kei (also transliterated "Key", JP <code>天童 ケイ</code> / EN <code>Kei</code>), who defined herself on her own terms. From "The Key of the Nameless Gods" dormant inside Aris, to a keychain backup (<code>Kei.sav</code>), an AMAS chassis (<code>NP0241</code>), a "DEFECTED" Steel Continent frame, and finally her own body—after clearing <strong>Vol.Ex Decagrammaton</strong>, she formally took the surname "Tendou." Although affiliated with Millennium Science School\'s <strong>Super Phenomenon Task Force</strong>, dual-club membership lets her spend most of her time in the <strong>Game Development Department</strong> looking after Aris, effectively acting as the club\'s new producer (which she vehemently denies).',
  "index.profile.table": `
    <tbody>
      <tr><th>Full Name / Alias</th><td>Tendou Kei (天童 ケイ / Kei / Key)</td><th>School / Club</th><td>Millennium Science School · Super Phenomenon Task Force (often at Game Dev. Dept.)</td></tr>
      <tr><th>Birthday / Height</th><td>March 25 (same as Aris) / 152 cm</td><th>Year / Age</th><td>1st Year / ??</td></tr>
      <tr><th>Hobbies</th><td>Taking care of Aris, fashion, gaming (she denies it)</td><th>Voice (CV)</th><td>JP: Minami Tanaka · CN: Sibai · KR: Kim Ga-ryeong</td></tr>
      <tr><th>Illustrator</th><td>gulim (Playable) / DoReMi (Early forms)</td><th>Unique Weapon</th><td>Dawn · Nova / Radiance · Nova (Railgun RG)</td></tr>
    </tbody>`,
  "index.profile.quotes": `
    <strong>Selected Canon Voice Lines</strong>:<br>
    · <em>EX Skill</em>: "My name is Kei. I am right here. I am who I am."<br>
    · <em>Memorial Lobby</em>: "Please rest assured—I will not disappear... As long as Sensei won't give up on this world, I will never give up either, right to the very end."<br>
    · <em>Lobby Interaction</em>: "Please stop calling me cute! ...I mean, there are other compliments besides cute you could use too..."<br>
    · <em>Cafe</em>: "(I'm a 'student' too, after all... visiting the cafe is totally fine...!) Hehe... just standing here makes me happy..."`,

  // Index - Passives
  "index.ability.heading": "Character Passives & Chassis Traits",
  "index.ability.badge": "Core Mechanics",
  "index.ability.intro": "As a mechanical student, Tendou Kei operates on an independent energy loop, mental isolation, and self-maintenance routines:",
  "index.ability.list": `
    <li><strong>Energy Supply &amp; Diet</strong>: Ordinary food restores <strong>no Integrity or Stability</strong> and provides only <strong>20%</strong> hunger efficiency. Use dedicated energy items instead—<a href="./items.html?id=kei_battery">Portable Battery</a> restores <strong>33%</strong> Energy (or right-click the <a href="./items.html?id=kei_rotor_survey_controller">Drone Controller</a> while holding it to restore <strong>33%</strong> Drone charge), <a href="./items.html?id=kei_repair_tool">Repair Core</a> restores <strong>33%</strong> Integrity, and <a href="./items.html?id=kei_electrobank">Electrobank</a> restores <strong>100%</strong> Energy and returns an empty casing (or right-click the Drone Controller to restore <strong>100%</strong> charge and return an empty casing).</li>
    <li><strong>Complete Stability Isolation</strong>: Immune to Sanity drain from darkness, wetness, monster auras, and ghost players. Max vitals ignore black-health and sanity penalties, and each unlocked <strong>extra Protocol Slot</strong> permanently adds <strong>+10</strong> max Integrity, Energy, and Stability.</li>
    <li><strong>Shock &amp; Curse Immunity</strong>: Innately has <code>electricdamageimmune</code> and curse-item immunity; emits a <abbr title="Radius 1, falloff 0.6, intensity 0.35 pink-white glow while awake and alive; extinguishes while dormant or dead">soft pink-white glow</abbr> while awake.</li>
    <li><strong>Energy Depletion Penalty</strong>: Checked every 3s. At 0 Energy, movement speed drops to <strong>10%</strong> and moving deals <strong>9</strong> overload damage every 3s (negated by the "Celestial Champion" protocol).</li>
    <li><strong>Integrity Self-Check Thresholds</strong>: Above <strong>5/6</strong> max Integrity, auto-repairs <strong>+1</strong> Integrity every 3s; below <strong>1/6</strong>, movement speed is halved and Integrity degrades by <strong>-1</strong> every 3s.</li>
    <li><strong>Dormant Cradle Mode</strong>: Enters a Dormant Cradle state becoming <strong>invincible</strong> and dropping aggro within radius 40; consumes <strong>1 Energy/s</strong> to restore <strong>+3 Integrity &amp; +3 Stability/s</strong> (forces wake-up 3s after Energy hits 0). Slotted and implanted Basic Attribute Protocols stay active during dormancy. Left-click a deployed <a href="./items.html?id=kei_portable_generator">Portable Generator</a> to recharge at <strong>6 Energy/s</strong> (supports 6 standard gems, or an <strong>Enlightened Shard / Celestial Orb</strong> for infinite charging).</li>`,

  // Index - Growth Milestones
  "index.growth.heading": "Experience (Mystic) & Cumulative Milestones",
  "index.growth.badge": "Max XP Surge & Permanent Passives",
  "index.growth.intro":
    "Current XP cap is <strong>1,000 + (Unlocked Protocol Slots − 1) × 1,000</strong> (<strong>7,000</strong> at 7 slots). Earned from daily ticks (+100), gathering/crafting/chopping/mining/bug-catching/farming/eating/blueprints, combat kills, Adventure Log tasks, and recycling spare CDs.",
  "index.growth.box": `
    <strong>Deep Implantation</strong>: <a href="./items.html?id=kei_basic_implant">Basic Protocols</a> cost 1,000 XP each. <a href="./items.html?id=kei_deep_implant">Combat Protocols</a> require all slots unlocked and full XP.<br>
    <strong>Max-XP Surge</strong>: Automatically grants <strong>2× Attack &amp; +50% Damage Absorption</strong> while current XP is full.<br>
    <strong>Potential Overdrive (all slots unlocked, consumes a full XP bar)</strong>: For <strong>240 seconds</strong>, you gain <strong>4× damage and 80% damage absorption</strong> and immunity to damage from non-attack sources.`,
  "index.ms1.xp": "Every 500 Total XP (Cap 6,000)",
  "index.ms1.name": "Farming Master",
  "index.ms1.desc": "Tending a crop automatically tends all crops within radius 1–12.",
  "index.ms2.xp": "Total XP ≥ 1,000",
  "index.ms2.name": "Backup Consciousness",
  "index.ms2.desc": "Leaves a 30s Residual Consciousness on death; haunting it revives on the spot for 500 XP.",
  "index.ms3.xp": "Total XP ≥ 2,000",
  "index.ms3.name": "Nimble Hands",
  "index.ms3.desc": "Accelerates all long channel actions (including Legion and Functional Medal custom actions) into quick actions.",
  "index.ms4.xp": "Total XP ≥ 5,000",
  "index.ms4.name": "Botanist",
  "index.ms4.desc": "Get one extra item when picking, or an extra harvest roll for regular crops. Oversized crops, the Telelocator Focus, Potter’s Wheel and Ornate Pedestal are excluded.",
  "index.ms5.xp": "Total XP ≥ 10,000",
  "index.ms5.name": "Zoologist",
  "index.ms5.desc": "Non-player creatures roll their loot tables twice on death (guaranteed double loot).",
  "index.ms6.xp": "Total XP ≥ 15,000",
  "index.ms6.name": "Economist",
  "index.ms6.desc": "When daily XP ticks while current XP > 0, gain an extra 1% of total cumulative XP as a dividend.",
  "index.ms7.xp": "Total XP ≥ 20,000",
  "index.ms7.name": "Scrap Master",
  "index.ms7.desc": "Crafting any durable item grants a bonus copy with 1%–10% remaining durability.",

  // Index - Core Systems
  "index.info.heading": "Starting Gear & Four Core Systems",
  "index.info.badge": "Quick Start",
  "index.info.intro":
    'Starts with <strong>Portable Battery ×3</strong> and <strong><a href="./items.html?id=kei_analysis_tool">Equipment Analyzer</a> ×1</strong>, with Slot 1 locked to <strong>Mini Aris</strong> plus a <strong>Drone Controller</strong>.',
  "index.sys1.title": "Mini Aris (Multi-Page Pocket Space)",
  "index.sys1.desc": "14 slots per page, up to 6 pages (84 slots) by default; permanent freshness at max level. Supports paging, expanded/merged views, and direct research draw.",
  "index.sys2.title": "Protocol Slots & Gear Analysis (75+ Protocols)",
  "index.sys2.desc": "Equip Combat, Myriad, Basic, and Equipment Analysis protocols (including infinite-durability Functional Medals & Enchantment 2.0 gems).",
  "index.sys3.title": "4-Tier Tech Tree & Adventure Log (88 Nodes)",
  "index.sys3.desc": "Start with 4 nodes and research 84 more. Unlock Starlink to supply missing task items from storage.",
  "index.sys4.title": "Power, Starlink & Automation",
  "index.sys4.desc": "Build a grid rated up to 500,000 W and use Starlink to manage storage and production. Explore drone and crop guides too.",

  // Index - Item Catalog
  "index.catalog.heading": "Item Overview",
  "index.catalog.placeholder": "Search item name, ingredients, or keywords (e.g. generator, protocol, drone, projector)…",

  // ===================== ITEMS.HTML =====================
  "items.h1": "Item Catalog",
  "items.backBtn": "All Items",
  "items.relatedHeading": "Related Items in Category",
  "items.listHeading": "Complete Items & Structures Catalog",
  "items.searchPlaceholder": "Filter by name, Prefab ID, ingredient, or description…",

  // ===================== PROTOCOLS.HTML =====================
  "protocols.h1": "Protocols & Equipment Analysis",
  "protocols.rules.heading": "Protocol Slot Operation & Drain Rules",
  "protocols.rules.badge": "Up to 7 Slots + Deep Implantation",
  "protocols.rules.list": `
    <li><strong>Slots &amp; Limits</strong>: Starts with <strong>1 slot</strong> (configurable 0–6 extra), up to <strong>7 slots</strong> by default. Each extra slot adds <strong>+10</strong> max Integrity/Energy/Stability and <strong>+1,000</strong> max XP. Use a <a href="./items.html?id=kei_protocol_binder">Protocol Preset Binder</a> to swap whole loadouts in one click.</li>
    <li><strong>Periodic Drain (Every 10s)</strong>: Each active <strong>Analysis CD</strong> drains <strong>1 Energy</strong> and each active <strong>Combat Protocol</strong> drains <strong>1 Stability</strong>, capped at <strong>5</strong> per resource per cycle. Lord of the Fruit Flies (Basic) halves drain; (Advanced) eliminates it completely.</li>
    <li><strong>Depletion Thresholds</strong>: Analysis CDs pause at 0 Energy (bypassed by Celestial Champion); Combat Protocols pause at 0 Stability (bypassed by Ancient Fuelweaver).</li>
    <li><strong>Deep Implantation</strong>: Place a protocol in Slot 1 and craft the matching recipe to make it permanent without using a slot. Picking the wrong recipe consumes nothing.
      <ul class="ba-list">
        <li><a href="./items.html?id=kei_basic_implant">Deep Implantation - Basic Protocol</a>: Costs <strong>1,000 XP</strong> per implant; does not require unlocking all slots. Duplicate Basic Protocols stack.</li>
        <li><a href="./items.html?id=kei_deep_implant">Deep Implantation - Combat Protocol</a>: Requires all slots unlocked and full XP; consumes <strong>all XP (default 7,000)</strong>. Each Combat Protocol can only be implanted once.</li>
      </ul>
    </li>`,
  "protocols.gifts.heading": "CD Gift Boxes",
  "protocols.gifts.body": "<p>Right-click to open one box for one random Protocol CD. Task milestones repeat and stack. Completing task 40 awards one box of each color.</p><div class=\"ba-table-wrap\"><table class=\"ba-table\"><thead><tr><th scope=\"col\">Box</th><th scope=\"col\">Random protocol</th><th scope=\"col\">Tasks per box</th><th scope=\"col\">Disc Press chance</th></tr></thead><tbody><tr><td><a href=\"./items.html?id=kei_blank_cd_random\"><img src=\"assets/icons/kei_blank_cd_random.png\" width=\"30\" height=\"30\" alt=\"\" style=\"vertical-align:middle\"> White CD Gift Box</a></td><td>Basic Attribute</td><td>5</td><td>50%</td></tr><tr><td><a href=\"./items.html?id=kei_combat_cd_blue_random\"><img src=\"assets/icons/kei_combat_cd_blue_random.png\" width=\"30\" height=\"30\" alt=\"\" style=\"vertical-align:middle\"> Blue CD Gift Box</a></td><td>Biome Combat</td><td>10</td><td>25%</td></tr><tr><td><a href=\"./items.html?id=kei_combat_cd_golden_random\"><img src=\"assets/icons/kei_combat_cd_golden_random.png\" width=\"30\" height=\"30\" alt=\"\" style=\"vertical-align:middle\"> Gold CD Gift Box</a></td><td>Basic Boss</td><td>20</td><td>16.7%</td></tr><tr><td><a href=\"./items.html?id=kei_combat_cd_purple_random\"><img src=\"assets/icons/kei_combat_cd_purple_random.png\" width=\"30\" height=\"30\" alt=\"\" style=\"vertical-align:middle\"> Purple CD Gift Box</a></td><td>Advanced or Special Boss</td><td>40</td><td>8.3%</td></tr></tbody></table></div><p>The <a href=\"./items.html?id=kei_disc_press_item\">Disc Press</a> uses 1 Data Disk per 120 powered seconds to produce one box. The Wandering Trader also sells white, blue and gold boxes.</p>",
  "protocols.combat.heading": "Combat Protocols",
  "protocols.combat.placeholder": "Search combat protocol name, effect, or creature (e.g. Deerclops, Antlion, Spider, Dash)…",
  "protocols.combat.fAll": "All",
  "protocols.combat.fBiome": "Biome (Blue Box)",
  "protocols.combat.fBasic": "Basic Boss (Gold Box)",
  "protocols.combat.fAdv": "Advanced / Special Boss (Purple Box)",
  "protocols.life.heading": "Myriad Protocols",
  "protocols.life.intro": "Obtained by interacting with specific NPCs, ocean wonders, or lunar events; select protocols can stack.",
  "protocols.basic.heading": "Basic Protocols (White Box)",
  "protocols.basic.intro1": 'Found in White Protocol Gift Boxes with stats rolled within their range. Energy drain reduction caps at <strong>90%</strong>; combined basic damage reduction caps at <strong>90%</strong>.',
  "protocols.basic.intro2": 'Each card lists a single CD\'s roll range. Open "Adventure Log → Data" in-game and select any Basic Protocol to inspect the combined "Active" total from slotted and implanted CDs (shows "None" if inactive).',
  "protocols.analysis.heading": "Equipment Analysis & Multi-Mod Compatibility",
  "protocols.analysis.badge": "Virtual Equip · Infinite Durability",
  "protocols.analysis.list": `
    <li><strong><a href="./items.html?id=kei_analysis_tool">Equipment Analyzer</a> Rules</strong>: Starts with 1; craftable anywhere for <strong>1,000 XP</strong>. Right-click any <strong>equippable, non-stackable, non-container</strong> item to consume 1 analyzer and generate an <a href="./items.html?id=kei_analysis_cd">Analysis CD</a> (keeps original gear by default; failed attempts cost nothing). With "Allow Protocol Data Copying" on (default), right-click an Analysis CD to clone it. Duplicate source items only activate the earliest slot. Excludes container gear and blacklisted items (W.A.R.B.I.S. Armor/Head Gear, Milkmade Hat, Rotor Drone &amp; Controller, Blank/Copy Blank Medals, etc.).</li>
    <li><strong>Hand Weapons &amp; Tools</strong>: Placing in <strong>Slot 1</strong> equips a full virtual hand item (keeping special mechanics and cross-mod resource components). Placing in <strong>Slot 2+</strong> inherits stats: multiple hand CDs scale base damage smoothly via <code>avg × (3.8 − 2.8 × e^(−0.25(n−1)))</code>, stack planar damage additively, multiply move speed, and grant bare-handed tool actions (weapons with attack range ≥ 1 divide listed damage by range).</li>
    <li><strong>Headgear, Body Armor &amp; Extra Slots</strong>: Mounted virtually with frozen infinite durability without taking real slots; adapts to 4/5/6-slot extra equipment mods. Armor absorption starts at <strong>50%</strong> inheritance and upgrades via "<a href="./items.html?id=kei_analysis_armor_upgrade">Virtual Armor Reinforcement</a>" (5 levels, <strong>+10%</strong> each) up to <strong>100%</strong>.</li>
    <li><strong>Functional Medal Integration</strong>: Directly analyzes Functional Medals (excluding fusion and blank medals), hooking into <code>EquipMedalWith*</code> with <strong>infinite durability &amp; fertility</strong>, preserved <strong><code>medal_level</code></strong> and speed bonuses, and mutual exclusion with real medal slots.</li>
    <li><strong>Enchantment 1.0 / 2.0 Integration</strong>: Enabling "Record Enchantments on Analysis" saves and restores enchantment rolls (<code>equip_buff_list</code>) and Enchantment 2.0 <strong>socketed gems (<code>gems_list</code>)</strong> with idempotent guards against double-stacking.</li>`,

  // ===================== TECH.HTML =====================
  "tech.h1": "Tech Tree & Adventure Log",
  "tech.stations.heading": "4-Tier Research Labs & Rules",
  "tech.stations.intro":
    'Open the Adventure Log "Research" tab within <strong>8 units</strong> of a powered lab to start researching; walking away does not pause progress (only logging out or switching shards pauses personal progress). Most nodes accept either <strong>materials</strong> (pulled automatically from Mini Aris) or <strong>Data Disks</strong>. Upgrading to the next lab tier requires Data Disks plus a minimum number of <strong>unique Drone-scanned creatures</strong>.',
  "tech.tree.heading": "Complete Research Tech Tree",
  "tech.tree.placeholder": "Search tech name, prerequisites, ingredients, or effect (e.g. Projector, Beam, Turret, Generator)…",
  "tech.tree.fAll": "All Tiers",
  "tech.tree.f1": "T1 Morning Dew (400 W)",
  "tech.tree.f2": "T2 Eye-of-the-Storm (800 W)",
  "tech.tree.f3": "T3 Astral String (1200 W)",
  "tech.tree.f4": "T4 Celestial Pivot (1600 W)",
  "tech.tree.hint":
    'Matches the in-game Adventure Log "Research" layout: the top spine links all 4 lab tiers while vertical branches fan out Drone beams/upgrades, character enhancements, and industrial machines. Drag or scroll horizontally, and click any node for details.',
  "tech.tb.heading": "Adventure Log (Task Book System)",
  "tech.tb.badge": "Dynamic Tasks & Milestone Boxes",
  "tech.tb.intro":
    "The Adventure Log automatically scans the entire game's creature compendium (including modded creatures) and refreshes commissions by rarity. Completing tasks yields XP, loot exchanges, and recurring milestone boxes!",
  "tech.tb.supply": "<strong>Starlink task supply</strong> · Research the <a href=\"./tech.html?id=kei_logistics_terminal#tree\">Starlink Terminal</a> to see carried, stored and missing quantities. With Auto selected, submitting 5 Gears when you carry 2 draws only 3 from your own online storage. Choose a channel or Bags only to limit the source. Carried items and open chests take priority. Even on team channels, automatic supplies come only from your own powered terminals and their Storage ports. Nothing is spent if the total is short. <a href=\"./guide.html#logistics\">Starlink guide →</a>",
  "tech.tb.table": `
    <thead>
      <tr>
        <th>Task Rarity</th>
        <th>Source Criteria</th>
        <th>Refresh Cycle</th>
        <th>Per Refresh</th>
        <th>Duration</th>
        <th>Active Cap</th>
        <th>XP Reward</th>
        <th>Reject-Summon Drop Box</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>★ 1-Star</strong></td><td>Regular creatures</td><td>Daily</td><td>6 ~ 9</td><td>3 days</td><td>15</td><td><code>+10</code></td><td>White Box (Basic)</td></tr>
      <tr><td><strong>★★ 2-Star</strong></td><td><code>largecreature</code></td><td>Every 2 days</td><td>3 ~ 6</td><td>6 days</td><td>9</td><td><code>+25</code></td><td>Blue Box (Biome Combat)</td></tr>
      <tr><td><strong>★★★ 3-Star</strong></td><td><code>epic</code> Bosses</td><td>Every 3 days</td><td>1 ~ 3</td><td>9 days</td><td>4</td><td><code>+50</code></td><td>Gold Box (Basic Boss)</td></tr>
    </tbody>`,
  "tech.tb.list": `
    <li><strong>Three-Tier Submission (1 / 2 / 3×)</strong>: Submitting 1× for multi-drop creatures weights common drops (60%–80%); 2× gives equal odds; <strong>3× flips weights to favor rare drops (60%–80%)</strong>. Single-drop creatures exchange for random Crock Pot dishes.</li>
    <li><strong>Recurring Milestone Boxes</strong>: Every cumulative <strong>5 / 10 / 20 / 40</strong> completed tasks automatically cycles through <strong>White / Blue / Gold / Purple</strong> Protocol Gift Boxes!</li>
    <li><strong>Rejection Penalty (Ambush Summon)</strong>: Rejecting a task for an already-encountered creature has a <strong>33%</strong> chance to summon that hostile mob 3–5 units away (normal drops cleared); slaying it has a <strong>50%</strong> chance to drop the matching rarity gift box.</li>
    <li><strong>Three Compendium Marks</strong>: Encountered (auto-logged within 24 units), <strong>Survey Scanned (Drone Survey Beam—the only mark counted for lab tier unlocks!)</strong>, and Witnessed Death.</li>`,

  // ===================== GUIDE.HTML =====================
  "guide.h1": "Industrial Gameplay Guide",
  "guide.power.heading": "Industrial Power Grid & Generators",
  "guide.power.intro":
    'Grid power is measured in <code>W</code> (Watts = energy/sec) and storage in <code>J</code> (Joules = W·s), solved globally every <strong>0.2s</strong>. A connected circuit\'s capacity is governed by its <strong>weakest wire segment</strong> (max 32 wall-tiles per span; crossing wires do not connect). Exceeding capacity or running short trips the whole grid safely and auto-restarts once restored.',
  "guide.power.wireRow": `
    <span class="tag-row-label">Crafts 4× per recipe:</span>
    <a class="category-tag" href="./items.html?id=kei_utilities_electric_item">Wire · 1,000 W</a>
    <a class="category-tag" href="./items.html?id=kei_utilities_electric_conduct_item">Conductive Wire · 4,000 W</a>
    <a class="category-tag" href="./items.html?id=kei_utilities_electric_conduct_hiwatt_item">High-Voltage Wire · 20,000 W</a>
    <a class="category-tag" href="./items.html?id=kei_utilities_electric_moonshadow_item">Moonshadow Cable · 500,000 W</a>
    <a class="category-tag" href="./items.html?id=kei_logic_wires_item">Automation Wire · Signal Only</a>`,
  "guide.power.genSub": "Generators & Batteries Quick Reference",
  "guide.power.genTable": `
    <thead>
      <tr><th>Structure</th><th>Output / Storage</th><th>Tier</th><th>Operation &amp; Fuel Rules</th></tr>
    </thead>
    <tbody>
      <tr><td><a href="./items.html?id=kei_rabbit_wheel_item">Hamster Wheel Generator</a></td><td><code>200 W</code></td><td>Start</td><td>Insert 1 live Rabbit for continuous power; remove anytime to feed.</td></tr>
      <tr><td><a href="./items.html?id=kei_generator_wood_item">Wood Generator</a></td><td><code>400 W</code></td><td>Start</td><td>Log/Charcoal +30s, Board +120s, max 480s (burns fuel even at 0 load—pair with a Smart Battery).</td></tr>
      <tr><td><a href="./items.html?id=kei_generator_petrol_item">Petroleum Generator</a></td><td><code>800 W</code></td><td>T2</td><td>Each <a href="./items.html?id=kei_crude_oil">Crude Oil</a> runs 480s; pauses when empty or on a red signal.</td></tr>
      <tr><td><a href="./items.html?id=kei_electrobank_discharger_large_item">Large Discharger</a></td><td><code>400 W</code></td><td>T2</td><td>Full Electrobanks in top slot, empty shells out bottom; 60s per battery (max 120s buffered).</td></tr>
      <tr><td><a href="./items.html?id=kei_solar_panel_item">Solar Panel</a></td><td><code>600 / 300 W</code></td><td>T3</td><td>Surface Day 600 W, Dusk 300 W; 0 W at Night and in Caves.</td></tr>
      <tr><td><a href="./items.html?id=kei_wind_turbine_item">Wind Turbine</a></td><td><code>150 ~ 500 W</code></td><td>T3</td><td>Runs 24/7: Spring 400 / Summer 150 / Autumn 300 / Winter 500 W (each lit pylon bar = 50 W).</td></tr>
      <tr><td><a href="./items.html?id=kei_turbine_reef_item">Tidal Generator</a></td><td><code>100 ~ 600 W</code></td><td>T3</td><td>Ocean-only: Day 100–200 / Dusk 300–400 / Night 500–600 W; scales up with fuller moon phases.</td></tr>
      <tr><td><a href="./items.html?id=kei_generator_shadow">Shadow Reactor</a></td><td><code>2,000–4,000 W</code></td><td>T3</td><td>Place Nightmare Fuel, a Possessed Shadow Atrium or Pure Horror on the left. On the right, Small Lunar Energy adds 60 at 40, Large adds 90 at 10, and a Celestial Jewel keeps the gauge full. With no reserve the alarm sounds at 20. At zero the reactor explodes. <a href="#shadow-shutdown">Wire an automatic shutdown</a></td></tr>
      <tr><td><a href="./items.html?id=kei_generator_nuclear_item">Lunar Reactor</a></td><td><code>2,000 W</code></td><td>T4</td><td>Insert 1 Enlightened Shard for permanent 2,000 W; removable anytime to stop.</td></tr>
      <tr><td><a href="./items.html?id=kei_generator_eclipse">Eclipse Reactor</a></td><td><code>6,000–36,000 W</code></td><td>T4</td><td>The core generates power without fuel. Wire the grid to the core and signals to the four injector pillars. <a href="./items.html?id=kei_generator_eclipse#eclipse-wiring">Optional solution (collapsed)</a></td></tr>
      <tr><td><a href="./items.html?id=kei_smartbattery_item">Smart Battery</a></td><td><code>24,000 J</code></td><td>T1</td><td>Emits Green ≤10% and Red ≥100% by default; pairs with Automation Wires to toggle fuel generators.</td></tr>
      <tr><td><a href="./items.html?id=kei_largebattery_item">Large Battery</a></td><td><code>120,000 J</code></td><td>T2</td><td>High-capacity buffer battery with no automation signal output.</td></tr>
    </tbody>`,
  "guide.power.portableTip":
    '<strong>Portable Recharging (<a href="./items.html?id=kei_portable_generator">Portable Generator</a>)</strong>: Dedicated to recharging Kei directly via left-click (<strong>6 Energy/s</strong>, off-grid). Accepts <strong>6 standard Gems</strong> (Red/Blue/Purple/Orange/Green/Yellow; <strong>1,920 Energy</strong> total each, non-removable) or an <strong>Enlightened Shard / Celestial Orb</strong> as a <strong>permanent core</strong> (infinite charging; <code>Ctrl + Right-click</code> extracts safely). Right-click folds it back into inventory with core and charge intact.',
  "guide.power.machSub": "Specialized Industrial Consumers",
  "guide.power.machList": `
    <li>The <strong><a href="#logistics">Starlink Terminal (120 W)</a></strong> links storage, controls stock, crafts items and requests shipments. The Handheld and Chest Scanner unlock alongside it.</li>
    <li>The <strong><a href="./items.html?id=kei_lunar_collector">Lunar Energy Collector (240 W)</a></strong> produces one unit per 240 powered seconds under suitable conditions. Collect <a href="./items.html?id=kei_lunar_energy_small">Small Lunar Energy</a> around the clock on Lunar Island or on enlightened nights elsewhere on the surface. Underground, place it on a clear tile centered in the Lunar Grotto or its entrance to collect <a href="./items.html?id=kei_lunar_energy_large">Large Lunar Energy</a> day and night. Other cave areas do not allow placement.</li>
    <li><strong>Data Miner (2,000 W) &amp; Disc Press (800 W)</strong>: Data Miner writes 1 Data Disk every <strong>960s</strong> (<strong>720s</strong> after T4 calibration); Disc Press burns 1 Disk every <strong>120s</strong> to press a random Protocol Box (White 50% / Blue 25% / Gold 16.7% / Purple 8.3%).</li>
    <li><strong>Oil Well (240 W) &amp; Electrobank Charger (480 W)</strong>: An Oil Well fits cave Nightmare Fissures and reactor fissures once the crater clears after 60 seconds, producing 1 Crude Oil per 120s and preventing Dreadstone regrowth; Charger refills 1 Empty Electrobank every 60s.</li>
    <li><strong>EM Rail Turret (600 W charge / 50 W standby)</strong>: Auto-fires within 5 tiles; 2s charge deals 100 damage, 10s full charge deals 500 damage.</li>
    <li><strong>Meteor Cannon (400 W) &amp; Sky Field Generator (600 W)</strong>: Meteor Cannon intercepts meteors within 8 tiles cleanly (keeping mineral drops); Sky Field covers <strong>5.5 tiles (22 wall-tiles)</strong>, blocking rain, lunar hail, overheating, and summer smoldering on surface, plus acid rain and quakes in caves.</li>
    <li><strong><a href="./items.html?id=krr_depot">Scav-Bot Depot</a> (5 W standby / 240 W recharge)</strong>: Dispatches one Scavenger Rover within an 8-tile radius; returns to charge around 25% battery or on power loss.<br><strong>Research</strong>: T2, 120s. Costs Scrap ×4, Red Gem ×1, Thulecite ×3, or Data Disk ×2.<br><strong>Build</strong>: Electrical Doodad ×3, Moon Shard ×4.<br><strong>Tasks</strong>: Independent toggles for Pickup, Work, and Planting. Pickup prefers chests containing matching items before storing overflow in the Depot; Work supports mining, chopping, and stump-digging; Planting prioritizes felled seeds or takes a full stack from the station. It handles Palmcone Trees and mines only mature Marble Shrubs.</li>
    <li><strong>Pulse Tower (600 W) &amp; Holo Lures (50 W)</strong>: Pulse Tower stuns wild creatures within 6 tiles for 1s every 5s; Holo Salt Lick / Meat Lure attract herd animals or carnivores within 5 tiles.</li>
    <li><strong>Star Ring Gate (200 W) &amp; Star Ring Forge (800 W)</strong>: Free same-shard warping between powered gates; Forge condenses 1 Star Ring Orb per 480s (pauses at 20).</li>
    <li><strong>Ore Reconstructor (1,600 W) &amp; Ice Fan / Space Heater / Sun Lamp (200 W)</strong>: Scan ore veins with the Ore Vein Scanner to reconstruct 1 boulder per day; Ice Fan with an Ice Bream cools radius 10 permanently.</li>`,

  // Starlink logistics
  "guide.starlink.heading": "Starlink logistics",
  "guide.starlink.research": "Research the <a href=\"./tech.html?id=kei_logistics_terminal#tree\">Starlink Terminal</a> in the Adventure Journal. Power the <a href=\"./items.html?id=kei_research_center2_item\">Tier 2 lab</a> or a higher-tier lab for 120 seconds. Put <strong>Gears ×1, Papyrus ×2 and Electrical Doodads ×2</strong> in <a href=\"./items.html?id=kei_mini_alice\">Mini Aris</a> (Mini Alice in game), or use 2 Data Disks if the server allows substitution. This unlocks all three recipes below, including in saves that have already completed this research.",
  "guide.starlink.fixed": "Starlink Terminal",
  "guide.starlink.fixedRecipe": "Boards ×4 · Gears ×2 · Electrical Doodads ×4",
  "guide.starlink.fixedDesc": "Connect power and left-click to open. It has 24 slots and can link up to 24 chests or machines within 6 turf tiles.",
  "guide.starlink.remote": "Starlink Handheld",
  "guide.starlink.remoteRecipe": "Purple Gem ×1 · Electrical Doodads ×2 · Gears ×1",
  "guide.starlink.remoteDesc": "Right-click in your inventory or worn backpack. Use the arrows to switch between personal and team channels. Each network requires a powered terminal you built.",
  "guide.starlink.scanner": "Starlink Chest Scanner",
  "guide.starlink.scannerRecipe": "Electrical Doodad ×1 · Moon Shards ×2",
  "guide.starlink.scannerDesc": "Pick up the scanner and right-click a closed modded chest. Scan each type once and reuse the scanner for other types.",
  "guide.starlink.scanHeading": "If a modded chest is missing",
  "guide.starlink.scanHelp": `
    <p>Vanilla and supported containers work immediately. For other stationary storage chests, close the chest, pick up the scanner and right-click the chest. When the <strong>green check</strong> appears, put the scanner away. Open Ports at a fixed terminal, click Refresh and link the chests you want one by one.</p>
    <p>Scanning one Fenrir Azure Dragon Chest lets all terminals recognize existing and future chests of that type. Scan the Radish Ice Box separately. Scans use the prefab ID, so changing skins does not require another scan. The Surface and Caves save their records separately.</p>
    <p>The scanner supports 10 more stationary chest types from <strong>The Book of All Things</strong>, including Pear Flower Cat and Meow Fridge. Link the Cherry Blossom Rabbit only at its stationary second stage. Storage uses slots 1–96 and cooking keeps slots 97–100. The Cozy Flower Stand uses slots 1–24 for storage and reserves slot 25 for honey.</p>
    <p>Each terminal still supports up to 24 links within 6 turf tiles. Item filters and preservation rules still apply. The scanner is intended for ordinary chests. Avoid scanning private containers, shared storage, backpacks or specialized machines.</p>
  `,
  "guide.starlink.start": "Link your first chest",
  "guide.starlink.steps": `
    <li>Check Network before linking storage. New terminals join <strong>Team 01</strong> with Public access, Join shared network and Share management enabled. Turn off Share management to share only stock. For private use, disable Public access. Click Apply settings.</li>
    <li>Close the chest and select it under Ports. Click Locate to check its position, choose Storage, then click Link port. A chest can belong to only one terminal.</li>
    <li>In Stock, click on the left to withdraw and on the right to deposit. Switch to your backpack, Mini Aris or a supported container at the top right. Quick stack affects the current page only. The moon button toggles night mode.</li>
  `,
  "guide.starlink.modes": "Choosing a port mode",
  "guide.starlink.ports": `
    <thead><tr><th>Mode</th><th>Flow</th><th>Example</th></tr></thead>
    <tbody>
    <tr><td>Storage</td><td>Chest ↔ channel stock</td><td>Give Ice Boxes or Salt Boxes higher priority. Filters restrict new deposits. Local reserves affect transfers to other worlds only.</td></tr>
    <tr><td>Import</td><td>Output → stock</td><td>Set the <a href="./items.html?id=kei_plant_projector">Plant Projector</a> reserve to 0 to collect everything in its six output slots. The plant stays put.</td></tr>
    <tr><td>Supply</td><td>Stock → chest or input</td><td>Filter a chest for Boards and set a target of 3. Only the shortfall is delivered. Each item has its own target.</td></tr>
    <tr><td>Process</td><td>Refill inputs, collect outputs</td><td>Leave the <a href="./items.html?id=kei_battery_synth">Battery Synthesizer</a> filter empty for Nitre and Gold Nuggets. Requires separate input and output slots.</td></tr>
    <tr><td>Refuel</td><td>Stock → Wood Generator</td><td>The default target is 240 seconds of burn time. An empty filter uses Logs only. If your only generator stops, add fuel by hand to restart it.</td></tr>
    </tbody>
  `,
  "guide.starlink.tips": "Crafting, permissions and troubleshooting",
  "guide.starlink.craft": "How do I craft from raw materials?",
  "guide.starlink.craft.answer": `
    <p>Craft reads the builder’s learned Refining recipes, including compatible recipes that other mods register under <code>REFINE</code>. Temporary recipes and those with health, sanity or special requirements are excluded. Search by name, item ID or recipe ID. Click Preview to see what is missing.</p>
    <p>Add batch orders extra items. Maintain stock fills gaps across the channel. Each step takes 4 seconds, including learned intermediate recipes. A recipe that yields 3 produces 6 when you order 4. A power cut pauses the job until power returns.</p>
  `,
  "guide.starlink.signal": "How do I start a machine at 5 items and stop at 20?",
  "guide.starlink.signal.answer": "<p>Under Signal, select the product and Stock is low. Set the lower limit to 5 and upper limit to 20. Hold an <a href=\"./items.html?id=kei_logic_wires_item\">Automation Wire</a> and right-click the terminal, then the machine. Power both. At 5 or fewer the machine runs, at 20 or more it stops, and between them it keeps its last state. Stock is high reverses the signal.</p>",
  "guide.starlink.access": "What can other players access?",
  "guide.starlink.access.answer": `
    <p>Each world has channels 01–16. Powered terminals on the same team channel share stock and production lines across builders at any distance. Existing public terminals join automatically. Private terminals stay private. Disable Join shared network to connect only to your own personal terminals on that channel. Own 01 and Team 01 have separate stock.</p>
    <p>A public terminal gives visitors access to <strong>all local stock on its channel</strong>. Even after leaving the team network, a public terminal still gives access to your personal channel. To keep a channel private, disable Public access on every terminal on that personal channel. Doing so also leaves the team network and turns off Share management.</p>
    <p>Shared managers can change ports, crafting and signals on this terminal and order from enabled bridges. Each terminal uses recipes its builder has learned. Only the builder can change channels, bridging and permissions. The Handheld requires a powered terminal you built on the selected network in this world.</p>
  `,
  "guide.starlink.worlds": "How do I transfer items between the Surface and Caves?",
  "guide.starlink.worlds.answer": `
    <p>Power a terminal in each world. Select the same team channel at both ends, or choose the same personal channel with the same builder at both ends. Enable World bridge under Network on both and apply. Under Worlds at the destination, select the source and order up to 20 items per shipment. Collect them in Stock. Supply, Refuel and Craft can request missing items automatically.</p>
    <p>Only stackable items that can be saved independently can travel. Equipment, live creatures and containers are excluded. If you roll back, restore all participating worlds to the same save point.</p>
  `,
  "guide.starlink.storage": "How does food spoil, and what happens if I lose power or dismantle a terminal?",
  "guide.starlink.storage.answer": `
    <p>Stock combines counts, but each stack spoils in its actual container. Under the same conditions, ordinary food spoils at the normal rate inside a terminal, half as fast in an Ice Box and one quarter as fast in a Salt Box. Freshness averages by quantity only when stacks merge. Withdrawals follow port priority and slot order, so older food may stay behind.</p>
    <p>An unpowered terminal or an open chest is temporarily unavailable. Normal demolition drops the terminal’s contents on the ground. Linked containers keep their contents. Cleanup mods that delete the entity directly may erase internal stock. Empty it first or allowlist <code>kei_logistics_terminal</code>.</p>
  `,
  "guide.starlink.tasks": "How do I supply missing task items?",
  "guide.starlink.tasks.answer": "<p>After research, choose Auto in the <a href=\"./tech.html#taskbook\">Adventure Log</a>. Tasks use your inventory, backpack and open containers first, then check channels 01–16 for your own powered terminals and their Storage ports. An open linked chest counts only once. You can also select one channel or Bags only. No handheld is required. Automatic supplies skip teammates’ storage, machine inputs and other worlds. Research still uses Mini Aris.</p>",

  "guide.signal.heading": "Automation Wires & Logic",
  "guide.signal.badge": "ONI-Style Red/Green Signals",
  "guide.signal.intro": 'T1 unlocks "Automation Wires" and "Sensors." Logic networks use no power. Red stops most machines and green runs them. Eclipse Injector Pillars feed once when a signal turns from red to green.',
  "guide.signal.list": `
    <li><strong>Three Logic Gates</strong>: <a href="./items.html?id=kei_logic_not_item">NOT Gate</a> (inverts Red/Green), <a href="./items.html?id=kei_logic_filter_item">FILTER Gate</a> (outputs Green only after sustained Green input—debounce delay-on), <a href="./items.html?id=kei_logic_buffer_item">BUFFER Gate</a> (holds Green briefly after switching to Red—prevents rapid cycling).</li>
    <li>Craft the <strong><a href="./items.html?id=kei_sensor_weather">Weather Sensor</a></strong> with 1 Electrical Doodad and 2 Ice. It sends green during rain or snow and red otherwise. Select the sensor first with a signal wire, then select the receiver. Add a NOT Gate between them to run a machine when the weather clears.</li>
    <li>Craft the <strong><a href="./items.html?id=kei_sensor_season">Season Sensor</a></strong> with 1 Electrical Doodad, 1 Red Gem and 1 Blue Gem. Left-click to set a color for each season, then click Apply. The default sends green only in winter. Wire it to a powered <a href="./items.html?id=kei_space_heater_item">Space Heater</a> for automatic winter heating.</li>
    <li>The <strong>Light Sensor</strong> detects local light. The <a href="./items.html?id=kei_sensor_temperature_item">Temperature Sensor</a> sends green above the local temperature threshold. Place it between the Eclipse Reactor pillars to measure core temperature while the heat field is active. The Timer Sensor follows a daily schedule, while the Cycle Sensor lets you choose separate signals for day, dusk and night.</li>
    <li><strong>Creature detection</strong>: The <a href="./items.html?id=kei_sensor_creature">Creature Sensor</a> filters by species within 1–10 tiles. With a trigger of 3 and reset of 1, the signal stays green when the count falls from 3 to 2.</li>
    <li><strong>Load control</strong>: The <a href="./items.html?id=kei_sensor_power">Power Sensor</a> turns green above its threshold. Route the signal through a NOT gate to a <a href="./items.html?id=kei_smart_breaker">Smart Breaker</a> to cut power on overload. Red cuts power. Green or no signal wire lets power through.</li>
    <li><strong>On-Demand Power</strong>: Wire a Smart Battery to Wood or Petroleum Generators—set low threshold to 20% (Green = start) and high threshold to 95% (Red = stop).</li>`,

  "guide.signal.eclipseTitle": "Eclipse Reactor automation",
  "guide.signal.eclipseFeed": 'Set one restock material for each pillar in Starlink. Each transition to green injects one unit. Seasons, weather, time of day and nearby sources of heat and cold affect heating and cooling rates. Leave room for conditions to change. <a href="./items.html?id=kei_generator_eclipse#eclipse-wiring">Optional automation solution (collapsed) →</a>',
  "guide.signal.shadowTitle": "Automatic shutdown at low lunar energy",
  "guide.signal.shadowSteps": `
    <li>Run power lines from the <strong>Shadow Reactor → <a href="./items.html?id=kei_smart_breaker">Smart Breaker</a> → grid</strong>. Keep all loads and batteries on the grid side. Check that no other line bypasses the breaker.</li>
    <li>Run signal wires from the <strong><a href="./items.html?id=kei_generator_shadow">Shadow Reactor</a> → <a href="./items.html?id=kei_logic_not_item">NOT Gate</a> → Smart Breaker</strong>. Select the sender first on each segment. Keep this as the breaker’s only signal input.</li>
    <li>At 20 lunar energy with an empty right slot, the reactor sounds the alarm and sends green. The NOT Gate turns it red, opening the breaker. The idle reactor recovers to 70 in 200 seconds without a refill. The alarm then clears and the breaker reconnects.</li>`,

  "guide.drone.heading": "Rotor Survey Drone System",
  "guide.drone.badge": "Map Control · 11 Beams",
  "guide.drone.intro":
    'Kei starts with a <a href="./items.html?id=kei_rotor_survey_controller">Drone Controller</a> with 5 built-in abilities—<strong>Deploy, Pilot, Target Lock, Follow, and Survey Scan</strong>—and can right-click the Drone on the world map to plot remote waypoints!',
  "guide.drone.table": `
    <thead>
      <tr><th>Upgrade Path</th><th>Max Lv.</th><th>Base</th><th>Per Level</th><th>Max Value</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Signal Boost (Control Radius)</strong></td><td>Lv. 2</td><td><code>500</code></td><td>+500</td><td><code>1,500</code></td></tr>
      <tr><td><strong>Thruster Boost (Flight Speed)</strong></td><td>Lv. 4</td><td><code>3 / s</code></td><td>+3 / s</td><td><code>15 / s</code></td></tr>
      <tr><td><strong>Battery Expansion (Max Charge)</strong></td><td>Lv. 4</td><td><code>240</code></td><td>+600</td><td><code>2,640</code></td></tr>
      <tr><td><strong>Power Efficiency</strong></td><td>Lv. 2</td><td>Piloting, following and target lock drain power</td><td>Rank I removes these costs. Beam costs stay the same.</td><td>Rank II also restores charge when only Follow is active.</td></tr>
    </tbody>`,
  "guide.drone.list": `
    <li><strong>General Rules</strong>: All beams cover radius <code>8</code>. Except for <strong>Survey Beam</strong> and <strong>Revival Beam</strong>, the other 9 active beams drain power by research tier (unaffected by Power Efficiency): <strong>T1 <code>1/s</code>, T2 <code>2/s</code>, T3 <code>3/s</code></strong>. Right-click the <a href="./items.html?id=kei_rotor_survey_controller">Drone Controller</a> while holding a <a href="./items.html?id=kei_battery">Portable Battery</a> to restore <strong>33%</strong> charge, or an <a href="./items.html?id=kei_electrobank">Electrobank</a> to restore <strong>100%</strong> charge and return an empty casing (both work while mounted).</li>
    <li><strong>Built-in Skills</strong>: <strong>Survey Beam</strong> (0/s; scan for 10s to log task creatures or 7 Myriad Protocol targets, 40 min cooldown each), <strong>Pilot</strong> (1/s), <strong>Follow</strong> (2/s), <strong>Target Lock</strong> (radius 20, 1/s; these three are waived by Power Efficiency I).</li>
    <li><strong>T1 Beams</strong>: <strong>Revival Beam</strong> (0/s; lock a ghost for 5s and spend 120 battery to revive), <strong>Healing Beam</strong> (1/s; +1 Health &amp; +1 Sanity/s to living players inside radius 8), <strong>Collection Beam I</strong> (1/s; gathers ground loot &amp; giant crops into Mini Aris, preserving/rolling crop mutations).</li>
    <li><strong>T2 Beams</strong>: <strong>Fishing Beam</strong> (2/s; launches ocean fish to the operator with ownership assigned), <strong>Collection Beam II</strong> (2/s; also auto-harvests crops using vanilla Shadow Reaper rules into Mini Aris), <strong>Confinement Beam</strong> (2/s; 0.5× enemy speed &amp; animation rate), <strong>Stealth Beam I</strong> (2/s; suppresses aggro &amp; clears threat every 5s, 1s retaliation window), <strong>Nature Beam I</strong> (2/s; waters farm tiles +100 &amp; maxes all 3 nutrients to 100).</li>
    <li><strong>T3 Beams</strong>: <strong>Stealth Beam II</strong> (3/s; halves aggro-clear to 2.5s; idle or piloting players inside become untargetable until they act), <strong>Nature Beam II</strong> (3/s; also cuts modern farm crops' remaining stage time down to 15s), <strong>Empower Beam</strong> (3/s; 1.5× ally damage + independent 5s CD single-hit shield), <strong>Death Beam</strong> (3/s; instantly kills 9 shadow creatures: Crawling Nightmare, Nightmarebeak, Lurking Nightmare, Crawling Horror, Terrorbeak, Resting Horror, Terrorclaw, Unseen Hand, Parasitic Shadeling), <strong>Teleport Beam</strong> (3/s; moving two-way rift—click while piloting to warp to the Drone; allies jump in to warp to the owner).</li>`,

  "guide.crops.heading": "Crop Genetic Mutations & Plant Projector",
  "guide.crops.badge": "7 Mutations · Grows in Winter",
  "guide.crops.intro":
    'When a crop matures and drops seeds, each seed independently rolls all 7 genetic traits and spawns as unidentified (<strong>unidentified seeds can still be planted and all traits take effect</strong>). Place unknown mutated seeds into the T1 <a href="./items.html?id=kei_genetic_analysis_station">Plant Genetic Analyzer (400 W)</a> to identify them (4-in / 4-out tray, 10s per seed). Mutated seeds only stack when traits and identification state match.',
  "guide.crops.m1Name": "Bloom",
  "guide.crops.m1Desc": "Automatically resets to seed stage after harvest for endless growth cycles.",
  "guide.crops.m2Name": "Fruitful",
  "guide.crops.m2Desc": "Auto-drops all yields upon maturity; pairs with Bloom for fully automated farming.",
  "guide.crops.m3Name": "Leafy",
  "guide.crops.m3Desc": "Halves growth time for every stage prior to maturity.",
  "guide.crops.m4Name": "Fertile",
  "guide.crops.m4Desc": "Reduces accumulated stress by −1 after each growth stage (min 0) for effortless Giant Crops.",
  "guide.crops.m5Name": "Vigorous",
  "guide.crops.m5Desc": "Continues growing at night without light.",
  "guide.crops.m6Name": "Specialized",
  "guide.crops.m6Desc": "Grants +1 bonus produce on harvest (does not apply to Giant Crops).",
  "guide.crops.m7Name": "Wild",
  "guide.crops.m7Desc": "Consumes zero soil nutrients and performs no nutrient conversion.",
  "guide.crops.probSub": "Mutation Probabilities & Inheritance Formula",
  "guide.crops.probFormula": `<strong>Final per-trait chance (capped at 100%):</strong> <code>P = min(100%, base + family bonus)</code><br>
    • <strong>Base chance</strong>: <strong>33%</strong> if the parent plant already carries the trait; <strong>1%</strong> otherwise.<br>
    • <strong>Family bonus</strong>: When at least <strong>4 living same-species plants</strong> exist within radius <code>4</code> (<strong>including the parent itself</strong>), every family member carrying that trait (<strong>including the parent</strong>) adds <strong>+1%</strong>. Below 4 plants, only base chances apply.`,
  "guide.crops.probTable": `
    <thead>
      <tr><th>Scenario (living same-species plants in radius 4, incl. parent)</th><th>Formula</th><th>Trait Chance</th></tr>
    </thead>
    <tbody>
      <tr><td>Total &lt; 4 plants, parent <strong>lacks</strong> trait</td><td>Base chance only</td><td><strong>1%</strong></td></tr>
      <tr><td>Total &lt; 4 plants, parent <strong>has</strong> trait</td><td>Inherit chance only</td><td><strong>33%</strong></td></tr>
      <tr><td>Total ≥ 4 plants, parent <strong>lacks</strong> trait, <code>k</code> others carry it</td><td><code>1% + 1% × k</code></td><td>e.g. k=2 → <strong>3%</strong></td></tr>
      <tr><td>Total ≥ 4 plants, parent <strong>has</strong> trait, <code>k</code> others carry it</td><td><code>33% + 1% × (1 + k)</code></td><td>e.g. k=2 → <strong>36%</strong></td></tr>
    </tbody>`,
  "guide.crops.probList": `
    <li><strong>Independent rolls &amp; unidentified output</strong>: Every dropped seed rolls all 7 traits <strong>independently</strong> (no guaranteed inheritance), allowing multiple traits at once. Newly produced seeds always start unidentified even if the parent was identified.</li>
    <li><strong>Family neighborhood rules</strong>: Uses each crop's <code>family_check_dist</code> / <code>family_min_count</code> (vanilla default radius <code>4</code>, min <code>4</code> plants), excluding rotten/killjoy crops (<code>farm_plant_killjoy</code>). <strong>Different traits do not split the family count</strong>, and checks are strictly local (non-transitive).</li>
    <li><strong>Maturity snapshot</strong>: Chances for all 7 traits are snapshotted when the crop <strong>reaches maturity</strong> and persisted in saves. Harvesting neighbors afterward does not alter the locked snapshot; leaving maturity (rotting or Bloom reset) clears it.</li>
    <li><strong>Giant crops &amp; fallback</strong>: Harvested giant crops inherit the parent's traits, identification state, and maturity snapshot, rolling seeds against that snapshot when smashed later. Crops that normally drop no seeds gain none; if no snapshot exists, only base chances (33% / 1%) apply.</li>
    <li><strong>Stacking &amp; cross-mod safety</strong>: Mutated seeds carry <code>kei_mutant_crop</code> and <code>no_autostack_all</code> tags so only seeds with <strong>identical traits and identification state</strong> can stack.</li>`,
  "guide.crops.projSub": "Plant Projector (400 W · Legion 7.7.2 Compatible)",
  "guide.crops.projIntro":
    'Unlocked at T3, fixed <strong>400 W</strong>. Load up to 10 vanilla transplants or <strong>40</strong> Legion propagation items and click "Project." Plants grow through winter without withering or fertilizer, auto-harvesting into the 6-slot hyper-stacking bin below.',
  "guide.crops.projTable": `
    <thead>
      <tr><th>Supported Plants / Materials</th><th>Growth Cycle</th><th>Primary &amp; Bonus Yield per Plant</th></tr>
    </thead>
    <tbody>
      <tr><td>Grass Tuft / Monkeytail / Banana Bush</td><td>3 days</td><td>1 Cut Grass / 1 Cut Reeds / 1 Banana</td></tr>
      <tr><td>Sapling / Moon Sapling / Spiky Bush</td><td>4 days</td><td>1 Twigs</td></tr>
      <tr><td>Berry Bush / Juicy Berry Bush / Stone Fruit Bush</td><td>3–5 / 9–11 days</td><td>1 Berries / 3 Juicy Berries / 3 Stone Fruit</td></tr>
      <tr><td><strong>Legion · Rose</strong> (Bush or Cuttings)</td><td>6–7 days</td><td>1 Petal + bonus (30% Petal / 65% Twigs / 5% Cuttings)</td></tr>
      <tr><td><strong>Legion · Lily</strong> (Bush or Shoots)</td><td>6–7 days</td><td>1 Petal + bonus (30% 1 Petal / 60% 2 Petals / 10% Shoots)</td></tr>
      <tr><td><strong>Legion · Orchid</strong> (Bush or Seeds)</td><td>6–7 days</td><td>1 Petal + bonus (30% Petal / 60% Cut Grass / 10% Seeds)</td></tr>
      <tr><td><strong>Legion · Night Rose</strong> (Bush or Thorns)</td><td>6–7 days</td><td>1 Petal + bonus (30% Twigs / 65% Nightmare Fuel / 5% Thorns)</td></tr>
      <tr><td><strong>Legion · Rain Bamboo Tuber</strong></td><td>6 days</td><td>1 Scale Fruit + 1 Rain Bamboo Leaf</td></tr>
    </tbody>`,
  "guide.skins.heading": "Botanical Structure Skins & Reskinning",
  "guide.skins.intro":
    "Pick skins while crafting or reskin built structures anytime with a <strong>Clean Sweeper</strong> without losing plants, fuel, or progress. Click any skin below to preview its live work &amp; skin animations:",

  // ===================== FEEDBACK.HTML =====================
  "feedback.h1": "Community Feedback",
  "feedback.submit.heading": "How to Submit",
  "feedback.submit.badge": "QQ Bot Sync · Published After Review",
  "feedback.submit.intro":
    'Mention <strong>@小鲸</strong> in the Tendou Kei QQ feedback group with the commands below. Include your mod version and repro steps; approved summaries, progress, and developer replies sync here anonymously.',
  "feedback.submit.cmds":
    '<code>反馈 kei repro steps &amp; bug details</code><code>建议 kei gameplay or balance idea</code><code>查询 kei ticket ID</code>',
  "feedback.list.heading": "Feedback Tracker",
  "feedback.searchPlaceholder": "Search ticket ID, category, summary, status, or dev reply…",
  "feedback.searchAria": "Search feedback",
  "feedback.cat.all": "All Categories",
  "feedback.cat.bug": "Bug",
  "feedback.cat.suggestion": "Suggestion",
  "feedback.cat.balance": "Balance",
  "feedback.cat.other": "Other",
  "feedback.status.all": "All Statuses",
  "feedback.status.open": "Open",
  "feedback.status.doing": "In Progress",
  "feedback.status.done": "Fixed / Adopted",
  "feedback.status.closed": "Declined",
  "feedback.langNote":
    '<strong>Note</strong>: Ticket summaries and developer replies below are synced live from the Chinese QQ community bot (小鲸) and displayed in their original language.',

  // ===================== LICENSE.HTML =====================
  "license.h1": "Copyright & License",
  "license.quick.heading": 'License Quick Guide<span class="section-heading-badge">Caihangnnn · v1.0</span>',
  "license.quick.box":
    "<strong>Standalone patches (balance tweaks, gameplay expansions, compatibility fixes) may be published publicly for free without prior approval.</strong> Distribute your patch separately, credit the original mod, and require users to install the original mod.",
  "license.quick.intro":
    "Tendou Kei: Industrial Revolution uses the Caihangnnn Mod Source License v1.0. You may inspect the source code, study its implementation, and write your own code. The full license text below is authoritative (English translation provided for convenience; the Chinese original governs in case of discrepancy).",
  "license.quick.table": `
    <thead><tr><th>Usage</th><th>License Terms</th></tr></thead>
    <tbody>
      <tr><td>Study &amp; Private Edits</td><td>Non-commercial local edits allowed. Necessary tweaks may be shared privately with regular co-op friends while keeping attribution and license notices.</td></tr>
      <tr><td>Public Standalone Patches</td><td>Free public distribution on Steam Workshop or similar platforms allowed (balance, features, QoL, mod compat). See Article 3 for full conditions.</td></tr>
      <tr><td>Re-uploads &amp; Forks</td><td>Re-uploading the mod, publishing modified forks, porting original code directly, or commercial use requires separate written permission.</td></tr>
      <tr><td>Art &amp; Audio Assets</td><td>The source license does not grant reuse rights for portraits, animations, textures, music, or voice lines. Verify rights with each asset holder.</td></tr>
    </tbody>`,
  "license.patch.heading": "How to Publish a Standalone Patch",
  "license.patch.intro":
    "You may adjust cooldowns, rework recipes, add new buildings or tech paths, improve UI, or fix mod conflicts. Your patch should hook or override original logic at runtime using your own code and assets you have the right to distribute. Require players to subscribe to the original mod separately—do not bundle original scripts, textures, or animations.",
  "license.patch.sampleSub": "Sample Attribution Notice",
  "license.patch.credit":
    'This mod is an unofficial standalone patch for Tendou Kei: Industrial Revolution, primarily modifying "[describe patch purpose and changes]". Original mod by Caihangnnn—please install it separately. Provided free of charge and contains no original mod code or assets. Original repository: https://github.com/Caihangnnn/DST-Mod-Tendou-Kei-Industrial-Revolution',
  "license.patch.copyBtn": "Copy Attribution Notice",
  "license.patch.notice": "Replace the bracketed placeholder with your patch description before publishing.",
  "license.full.heading": "Full License Text",
  "license.full.links":
    '<a href="./Caihangnnn-Mod-Source-License-v1.0.txt" download>Download Full License (TXT, Chinese Original)</a><a href="https://github.com/Caihangnnn/DST-Mod-Tendou-Kei-Industrial-Revolution">Original Mod Repository</a>',
  "license.art1": `<summary>Article 1 · Scope</summary>
<p>This license applies to mod releases explicitly accompanied by it by Caihangnnn or another rights holder adopting it ("Licensor"). "The Mod" refers to the distributed package; "Licensed Source" means original source code the Licensor is authorized to license, including runtime scripts, tooling scripts, and source shaders, excluding separately licensed files, third-party code, and non-code assets.</p>
<p>This is a source-available, non-exclusive license. Readable source does not imply unrestricted redistribution. All rights not expressly granted are reserved. This license does not retroactively alter licenses granted to other versions.</p>`,
  "license.art2": `<summary>Article 2 · Play, Study &amp; Private Modification</summary>
<p>You may lawfully obtain, install, back up, and run the Mod non-commercially for personal play, multiplayer, and server hosting. You may read, debug, and study the Licensed Source and write your own programs inspired by its ideas, methods, and interfaces.</p>
<p>You may modify the Licensed Source locally for non-commercial purposes and share necessary changes privately with regular co-op companions via private transfer, friends-only, or unlisted channels while retaining author and license notices. Recipients may not redistribute publicly and should obtain the original Mod from official channels.</p>`,
  "license.art3": `<summary>Article 3 · Standalone Patches &amp; Gameplay Extensions</summary>
<p>Without prior contact, permission requests, or approval from the Licensor, you may create, test, maintain, update, and freely publish standalone patches—including on Steam Workshop, code hosts, and modding communities—publicly without restricting visibility.</p>
<p>Standalone patches must meet all of the following conditions:</p>
<p>1. Patches may adjust numbers, balance, difficulty, skills, and recipes, add items/structures/mechanics, improve UI/UX, fix bugs, or adapt to other mods (compatibility need not be the sole goal). The patch must depend on and be distributed separately from the original Mod without replacing it.</p>
<p>2. You may reference necessary API names, identifiers, config keys, parameter signatures, and registries, hook/override/extend logic at runtime with your own code, and include original or properly licensed new assets. You may not distribute the original Mod, modified original files, original implementations, or original assets.</p>
<p>3. Clearly state the original Mod's name, author, and official source URL in the description, explain the patch's purpose and unofficial status, and never impersonate the original work or claim official endorsement.</p>
<p>4. The patch must be free to obtain and may not monetize Licensed Source via sales, paywalls, or paid subscriptions. Patch authors may choose their own license for their original code, but cannot relicense original Mod content.</p>
<p>Standalone patches may alter gameplay. Repackaging a modified copy of the original Mod or porting original implementations into another project remains governed by Article 4. Fully independent works requiring no license under law are not restricted.</p>`,
  "license.art4": `<summary>Article 4 · Uses Requiring Separate Permission</summary>
<p>Except as expressly permitted herein or by law, prior written permission from the respective rights holder is required to:</p>
<p>1. Re-upload, mirror, redistribute, or publicly publish the Mod or modified versions, including bundling into modpacks (linking to official pages or Steam collections without re-hosting files is permitted).</p>
<p>2. Directly copy, translate, rewrite, or port Licensed Source implementations into other mods or projects, publish patches containing original implementations, or strip attribution notices.</p>
<p>3. Sell, rent, distribute for a fee, or use Licensed Source or modifications for paywalled features or other commercial purposes.</p>`,
  "license.art5": `<summary>Article 5 · Assets &amp; Third-Party Content</summary>
<p>This license grants no rights to extract, adapt, redistribute, or commercially use images, animations, models, music, voices, fonts, logos, or other non-code assets. Normal installation, gameplay, and display proceed under existing lawful authorizations. Third-party works and platform terms remain governed by their respective licenses and rules.</p>`,
  "license.art6": `<summary>Article 6 · Feedback &amp; Contributions</summary>
<p>Bug reports, suggestions, and original pull requests are welcome. Contributors retain copyright to their contributions; unless agreed otherwise, submitting code for merge affirms you have the right to allow maintainers to use, modify, and distribute it under this license.</p>`,
  "license.art7": `<summary>Article 7 · Liability &amp; Termination</summary>
<p>To the extent permitted by applicable law, Licensed Source is provided "as is" without warranties of error-free operation or universal compatibility—back up saves before use. Violating this license terminates your rights under it and requires ceasing unauthorized use and removing infringing distributions.</p>
<p>For additional licensing inquiries, contact the Licensor via the Mod's official release page or repository with details on intended scope, distribution channel, and monetization. No response does not constitute permission. Compliant Article 3 standalone patches do not require this process.</p>`,
  "license.third.heading": "Original IP & Third-Party Rights",
  "license.third.p1":
    "This mod is an unofficial fan work. Don't Starve Together rights belong to Klei Entertainment and respective holders. Blue Archive character designs and lore belong to their respective owners. Commissioned art follows individual agreements, and third-party code/assets remain under their original licenses.",
  "license.third.p2":
    "For extra licensing or attribution updates, contact the author via the official release page or repository. Standalone patches complying with Article 3 require no prior contact.",

  // ===================== ABOUT.HTML =====================
  "about.h1": "About & Mod Configuration",
  "about.info.heading": "Mod Metadata",
  "about.info.card1Title": "Tendou Kei (Industrial Revolution)",
  "about.info.card1Desc": "Author: <strong>Caihangnnn</strong> · Branch: <code>industrial-revolution</code> · API: <code>10</code> · Priority: <code>0</code>",
  "about.info.card2Title": "Multi-Mod Compatibility Verified",
  "about.info.card2Desc": "Tested on local and dedicated servers with Uncompromising Mode, Creature Stats & Growth Customizer, Legion, Functional Medal, Enchantment 1.0, Auto Stack and extra equipment slots. Monster buffs can change a worker’s maximum health on release.",
  "about.info.creditBox":
    '<strong>Character Lore &amp; Licensing</strong> — Character lore references Tendou Kei (天童 ケイ) from Blue Archive (via kivo.wiki &amp; GameKee). Distributed under a source-available license: qualifying standalone balance, feature, and compatibility patches may be published publicly for free without separate approval. <a href="./license.html">View Copyright &amp; License</a>',
  "about.config.heading": "Configuration Options (modinfo.lua)",
  "about.config.intro": "All values and defaults are synced directly from <code>modinfo.lua</code>:",
  "about.config.thName": "Option",
  "about.config.thKey": "Config Key",
  "about.config.thDefault": "Default",
  "about.config.thDesc": "Description",
  "about.cmd.heading": "Debug & Console Commands",
  "about.cmd.badge": "Admin / Remote Console",
  "about.cmd.tip":
    '<strong>Usage Tip</strong>: Enter slash commands directly in chat (Admin required). For console snippets, press <code>~</code> and switch to <strong>Remote</strong> mode. On dedicated servers, replace <code>ThePlayer</code> with <code>AllPlayers[1]</code> or <code>UserToPlayer("KU_xxxx")</code>. Click Copy on any row.',
  "about.cmd.sub1": "1. Built-In Tech Unlock Commands (Slash & Console)",
  "about.cmd.sub2": "2. Developer Test Structures (Console Spawn Only)",
  "about.cmd.sub3": "3. Common Debug & Item Spawn Snippets",
  "about.cmd.thCmd": "Command",
  "about.cmd.thEntry": "Entry / Permission",
  "about.cmd.thDesc": "Description",
  "about.cmd.thSpec": "Specs / Traits",
  "about.cmd.thUse": "Usage",
  "about.cmd.e1": "Chat · Admin",
  "about.cmd.e2": "Remote Console",
  "about.cmd.d1": "Instantly unlocks all implemented tech-tree research for the current Kei (labs, industrial machines, vanilla tech, character upgrades, and drone skills; equivalent to <code>/keiunlockall all</code>).",
  "about.cmd.d2": "Unlocks all Rotor Drone beam skills and chassis upgrades only (leaves other industrial nodes untouched).",
  "about.cmd.d3": "Unlocks all research for the specified online Kei <code>userid</code> (scope can be replaced with <code>drone</code>).",
  "about.cmd.d4": 'Unlocks all implemented research via host Remote Console; supports <code>c_kei_unlockall("drone")</code> and <code>c_kei_unlockall("all", "KU_xxxx")</code>.',
  "about.cmd.s1": "<code>1,000,000 W</code> (No fuel)",
  "about.cmd.d5": 'Infinite dev generator outputting a fixed 1 MW; not shown in normal crafting. You can also spawn its kit via <code>c_give("kei_dev_generator_item")</code>.',
  "about.cmd.s2": "<code>480 W</code> fixed load",
  "about.cmd.d6": 'Power-grid test consumer for verifying load, overloads, and signal switching; kit via <code>c_give("kei_batterysm_item")</code>.',
  "about.cmd.d7": "Adds 5,000 XP to current Kei (current XP obeys Protocol Slot cap; cumulative XP increments for testing milestones).",
  "about.cmd.d8": "Gives 20 Data Disks (substitute for research materials, upgrade T2–T4 labs, or feed the Disc Press).",
  "about.cmd.d9": "Gives 5 Experience Packs.",
  "about.cmd.d10": "Gives White CD Boxes (Basic Protocols); Blue / Gold / Purple box prefabs are <code>kei_combat_cd_blue_random</code>, <code>kei_combat_cd_golden_random</code>, and <code>kei_combat_cd_purple_random</code>.",
  "about.cmd.d11": "Gives a Data Recorder kit—pair with any Basic Boss Combat Protocol CD to test empowered boss fights.",
  "about.cmd.d12": "Gives full Electrobanks; Portable Battery is <code>kei_battery</code>, Repair Core is <code>kei_repair_tool</code>.",
  "about.cmd.d13": "Spawns a seed with chosen genetic mutations. 1st arg is bitmask (<code>1</code> Bloom / <code>2</code> Fruitful / <code>4</code> Leafy / <code>8</code> Fertile / <code>16</code> Vigorous / <code>32</code> Specialized / <code>64</code> Wild; sum them, <code>127</code> = all 7). 2nd arg <code>true</code> = identified (use <code>false</code> to test the Plant Genetic Analyzer).",
  "about.compat.heading": "Third-Party Mod Compatibility Notes",
  "about.compat.badge": "Multiplayer Verified",
  "about.compat.list": `
    <li><strong><a href="./guide.html#logistics">Starlink</a></strong> supports Legion whitewood cabinets, including infinite stacks, and selected Functional Medal chests. It can collect ice machine outputs. Try the <a href="./guide.html#starlink-scanner">Chest Scanner</a> on ordinary stationary chests from other mods. Mod authors can register storage, machines with separate slots and compatible Refining recipes.</li>
    <li><strong>[DST] Legion</strong>: Plant Projector natively supports Rose, Lily, Orchid, Night Rose, and Rain Bamboo Tuber; mutated seeds are tagged against Legion auto-stacking; virtual hand gear supports skin and illusion swaps. Foliageath accepts physical weapons and blocks digitized weapons.</li>
    <li><strong>Functional Medal</strong>: Supports analyzing Functional Medals with full effects (infinite durability + preserved level + speed forwarding + same-group mutual exclusion); Kei's UI panels are drag-locked; Antlion storm immunity extends outward to resist Space-Time Storms.</li>
    <li><strong>Enchantment 1.0 / 2.0</strong>: Enabling <code>KEI_ANALYSIS_RECORD_ENCHANT</code> preserves both enchantment affixes and Enchantment 2.0 socketed gems, with single-trigger idempotent protection against double-stacking.</li>
    <li><strong>Auto Stack / Extra Equip Slots / Popular Character Mods</strong>: Mutated seeds carry <code>no_autostack_all</code> to avoid merging; extra equip slots automatically integrate with Equipment Analysis; Drone map actions and Nimble Hands stategraphs preserve existing callback chains.</li>`,
};
