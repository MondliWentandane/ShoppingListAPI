"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteItem = exports.updateItem = exports.createItem = exports.getItemById = void 0;
exports.getItems = getItems;
let items = [];
let nextId = 1;
function getItems() {
    return items;
}
const getItemById = (id) => {
    return items.find(item => item.id === id);
};
exports.getItemById = getItemById;
const createItem = (itemData) => {
    const newItem = {
        id: nextId.toString(),
        name: itemData.name,
        quantity: itemData.quantity,
        purchased: false,
        createdAt: new Date(),
        updatedAt: new Date()
    };
    items.push(newItem);
    nextId++;
    return newItem;
};
exports.createItem = createItem;
const updateItem = (id, update) => {
    const itemIndex = items.findIndex(item => item.id === id);
    if (itemIndex === -1) {
        return null;
    }
    items[itemIndex] = {
        ...items[itemIndex],
        ...update,
        updatedAt: new Date()
    };
    return items[itemIndex];
};
exports.updateItem = updateItem;
const deleteItem = (id) => {
    const itemIndex = items.findIndex(item => item.id === id);
    if (itemIndex === -1) {
        return false;
    }
    items.splice(itemIndex, 1);
    return true;
};
exports.deleteItem = deleteItem;
//# sourceMappingURL=item.js.map