// Stops a Nether portal from forming when its frame is lit, unless the player nearest to the fire has the earth stage
ForgeEvents.onEvent('net.minecraftforge.event.level.BlockEvent$PortalSpawnEvent', event => {
    const { x, y, z } = event.pos;
    const player = event.level.getNearestPlayer(x, y, z, -1, false);
    if (!player || !AStages.playerHasStage(player, 'earth')) event.setCanceled(true);
});
