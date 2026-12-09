import { world } from "@minecraft/server";

// Respawn a villager at the exact spot where one died.
world.afterEvents.entityDie.subscribe((event) => {
    const dead = event.deadEntity;
    if (!dead || dead.typeId !== "minecraft:villager_v2") return;

    const { x, y, z } = dead.location;
    dead.dimension.runCommand(
        `summon villager_v2 ${x.toFixed(2)} ${y.toFixed(2)} ${z.toFixed(2)}`
    );
});
