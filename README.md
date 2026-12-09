# Villager Warrior Guards (Minecraft Bedrock Add-on)

This Minecraft Bedrock Edition add-on transforms the vanilla `minecraft:villager_v2` entity into fearless warrior guards. Villagers get 500 maximum health, a fast movement speed of 0.45, and 35 melee attack damage with a 2.0 reach multiplier so they hit reliably without getting stuck. Panic and flee behaviors are removed entirely. Guards automatically attack hostile monsters such as zombies, husks, drowned, skeletons, pillagers, vindicators, evokers, ravagers and witches within 24 blocks, never attack players or passive mobs by default, and retaliate against any entity or player that hits them first. When a villager dies, a script immediately summons a new villager at the exact death location, so the guard respawns even if killed with `/kill`.

## Install

1. Pack the add-on folder (`VillagerWarriors_BP`) into a `.mcaddon` file, or use the provided package.
2. Open the `.mcaddon` file on any Minecraft Bedrock Edition device, or import it via Minecraft's "Import" button.
3. Enable the behavior pack on your world. Depending on your game version, the Beta APIs experiment may need to be toggled on for the respawn script to work.
4. Find or summon villagers — they are now warrior guards.

## Use

1. Load a world with the behavior pack active.
2. Villagers automatically scan a 24-block radius and attack hostile monsters (entities in the `monster` family).
3. Villagers ignore players, other villagers, and passive mobs, but will target any entity that damages them first (except players, villagers, and passive mobs).
4. If a villager is killed — even with `/kill` — a new villager is summoned at the death spot automatically.
5. Note: combat values (damage, reach) can be tuned by editing `entities/villager_v2.json`; the respawn logic lives in `scripts/respawn.js`.

Contents:
- `VillagerWarriors_BP/manifest.json` — behavior pack manifest (data + script module)
- `VillagerWarriors_BP/entities/villager_v2.json` — vanilla villager override with warrior combat components
- `VillagerWarriors_BP/scripts/respawn.js` — death-to-respawn script

No resource pack is included: vanilla villager visuals and sounds are used.

<<<LISTING>>`
VillagerGuardAddon — Villager Warrior Guards for Minecraft Bedrock Edition

What it does
This add-on overrides the vanilla villager (minecraft:villager_v2) so every villager in your world becomes a fearless warrior guard. Instead of fleeing from danger, villagers stand their ground, hunt down hostile monsters, and respawn on the spot if killed.

Main features
- 500 maximum health per villager
- Fast movement speed (0.45) for quick engagement
- 35 melee attack damage per hit
- 2.0 attack reach multiplier so hits land reliably without getting stuck
- Panic and flee behaviors removed — villagers never run away
- Automatic targeting of hostile monsters (zombies, husks, drowned, skeletons, pillagers, vindicators, evokers, ravagers, witches and other monster-family mobs) within 24 blocks
- Never attacks players, villagers or passive mobs by default
- Retaliation: targets any entity or player that attacks it first (players, villagers and passive mobs remain excluded)
- Automatic respawn: when a villager dies — even via /kill — a script immediately runs "summon villager_v2" at the exact death location, so a new guard appears on the spot

What the buyer receives
- VillagerWarriors_BP behavior pack folder containing:
  - manifest.json (data module + script module)
  - entities/villager_v2.json (vanilla villager override with warrior combat components)
  - scripts/respawn.js (death-to-respawn script using the Minecraft Script API)
- The packaged .mcaddon file for one-click import
- The README with installation and usage instructions

How to install
1. Open the .mcaddon file on any Minecraft Bedrock Edition device, or import it through Minecraft's "Import" button.
2. Enable the behavior pack on your world.
3. If your game version requires it, turn on the Beta APIs experiment so the respawn script runs.
4. Load the world — existing and newly spawned villagers are now warrior guards.

How to use
- Villagers automatically attack hostile monsters within a 24-block radius.
- They will not attack you, other villagers, or passive mobs unless those entities attack them first.
- If a guard dies, a replacement villager is summoned instantly at the death location.
- Combat values and behaviors can be tuned by editing the included villager_v2.json; the respawn logic can be adjusted in respawn.js.

Requirements
- Minecraft Bedrock Edition (minimum engine version 1.26.40)
- Beta APIs experiment enabled (depending on game version) for the respawn script
- A world where the behavior pack is applied
- No resource pack needed — vanilla villager visuals and sounds are used

Notes
- Combat balance (damage numbers, reach feel) may need tuning after playtesting.
- The respawn occurs at the exact death spot; if that spot is unsafe (lava, mid-air after a fall), the new villager may die again and respawn there.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/3b8b8cdd-fbee-4e82-bb38-0088872e10f0?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=3b8b8cdd-fbee-4e82-bb38-0088872e10f0
