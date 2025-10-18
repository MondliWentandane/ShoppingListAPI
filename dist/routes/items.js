"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const item_1 = require("../modules/item");
const errorHandler_1 = require("../middleware/errorHandler");
//===== Here I will handle my Get and Post Methods ====
const router = (0, express_1.Router)();
//=== Bellow I am getting all items ====
router.get('/', (req, res) => {
    try {
        const items = (0, item_1.getItems)();
        res.json((0, errorHandler_1.successResponse)(items));
    }
    catch (error) {
        res.status(500).json((0, errorHandler_1.errorResponse)("Failed to fetch items"));
    }
});
// ==== Bellow I am getting a single items ===
router.get("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const item = (0, item_1.getItemById)(id);
        if (!item) {
            return res.status(404).json((0, errorHandler_1.errorResponse)("Item not found"));
        }
        res.json((0, errorHandler_1.successResponse)(item));
    }
    catch (error) {
        res.status(500).json((0, errorHandler_1.errorResponse)('Failed to fetch item'));
    }
});
// ====   Now I amc creating new Item 
router.post('/', (req, res) => {
    try {
        const { name, quantity } = req.body;
        //=== Very import you validate
        if (!name || quantity < 1) {
            return res.status(400).json((0, errorHandler_1.errorResponse)('Item name is required'));
        }
        if (!quantity || quantity < 1) {
            return res.status(400).json((0, errorHandler_1.errorResponse)('Quantity must be at least 1'));
        }
        const newItem = (0, item_1.createItem)({
            name: name.trim(),
            quantity: Number(quantity)
        });
        res.status(201).json((0, errorHandler_1.successResponse)(newItem, "Item created successfully"));
    }
    catch (error) {
        res.status(500).json((0, errorHandler_1.errorResponse)("Failed to cerate item"));
    }
});
//==== Now this is for updating the item ======
router.put('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        if (Object.keys(updates).length === 0) {
            return res.status(400).json((0, errorHandler_1.errorResponse)("No fields to update"));
        }
        if (updates.name !== undefined && !updates.name.trim()) {
            return res.status(400).json((0, errorHandler_1.errorResponse)("Item name cannot be empty"));
        }
        if (updates.quantity !== undefined && updates.quantity < 1) {
            return res.status(400).json((0, errorHandler_1.errorResponse)("Quantity must be at least 1"));
        }
        const updatedItem = (0, item_1.updateItem)(id, { ...updates, ...(updates.name && { name: updates.name.trim() }) });
        if (!updatedItem) {
            return res.status(404).json((0, errorHandler_1.errorResponse)("Item not found"));
        }
        if (!item_1.updateItem) {
            return res.status(404).json((0, errorHandler_1.errorResponse)("Item not found"));
        }
        res.json((0, errorHandler_1.successResponse)(item_1.updateItem, 'Item update successfully'));
    }
    catch (error) {
        res.status(500).json((0, errorHandler_1.errorResponse)("Failed to update item"));
    }
});
//  Now I am deleting an item
router.delete('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const deleted = (0, item_1.deleteItem)(id);
        if (!deleted) {
            return res.status(404).json((0, errorHandler_1.errorResponse)('Item not found'));
        }
        res.status(204).send();
    }
    catch (error) {
        res.status(500).json((0, errorHandler_1.errorResponse)('Failed to delete item'));
    }
});
exports.default = router;
//# sourceMappingURL=items.js.map