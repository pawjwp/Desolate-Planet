const ThirstHelper = Java.loadClass('cn.mlus.thirst.api.ThirstHelper');

let needsPurity = (itemId, nbt) => {
    if (itemId === 'minecraft:water_bucket' || itemId === 'thirst:terracotta_water_bowl' || itemId === 'exdeorum:porcelain_water_bucket') {
        return !nbt || nbt.isEmpty();
    }
    if (itemId === 'minecraft:potion') {
        return nbt && nbt.getString('Potion') === 'minecraft:water' && !nbt.contains('Purity');
    }
    return false;
};

PlayerEvents.inventoryChanged((event) => {
    let itemId = '' + event.item.id;
    
    if (!needsPurity(itemId, event.item.nbt)) return;
    
    event.player.server.scheduleInTicks(1, () => {
        let inventory = event.player.inventory;
        
        for (let slot = 0; slot < inventory.containerSize; slot++) {
            let slotItem = inventory.getItem(slot);
            if ('' + slotItem.id !== itemId || !needsPurity(itemId, slotItem.nbt)) continue;
            
            let purity = ThirstHelper.getPurity(slotItem);
            let newNbt;
            if (itemId === 'minecraft:potion') {
                newNbt = `{Potion:"minecraft:water",Purity:${purity}}`;
            } else {
                newNbt = `{Purity:${purity}}`;
            }
            
            let newItem = Item.of(itemId, newNbt);
            newItem.setCount(slotItem.count);
            inventory.setItem(slot, newItem);
        }
    });
});