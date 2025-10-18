import { Router, Request, Response } from "express";
import { getItems, getItemById, createItem, updateItem, deleteItem, CreateItemRequest, UpdateItemRequest } from "../modules/item";
import { successResponse, errorResponse } from "../middleware/errorHandler";

//===== Here I will handle my Get and Post Methods ====

const router = Router();

//=== Bellow I am getting all items ====
router.get('/', (req: Request, res: Response) =>{
    try {
        const items = getItems();
        res.json(successResponse(items))
    } catch (error) {
        res.status(500).json(errorResponse("Failed to fetch items"));
    }
});

// ==== Bellow I am getting a single items ===
router.get("/:id", (req: Request, res: Response) =>{
    try {
        const {id} = req.params;
        const item = getItemById(id);
        if(!item){
            return res.status(404).json(errorResponse("Item not found"));
        }
        res.json(successResponse(item));
    } catch (error) {
        res.status(500).json(errorResponse('Failed to fetch item'));
    }
});

// ====   Now I amc creating new Item 
router.post('/', (req: Request, res: Response) => {
    try{
        const{name, quantity }: CreateItemRequest = req.body;
        //=== Very import you validate
        if(!name || quantity <1){
            return res.status(400).json(errorResponse('Item name is required'));
        }
        if(!quantity || quantity <1){
            return res.status(400).json(errorResponse('Quantity must be at least 1'));
        }

        const newItem = createItem({
            name: name.trim(),
            quantity: Number(quantity)
        });

        res.status(201).json(successResponse(newItem, "Item created successfully"));
    } catch (error){
        res.status(500).json(errorResponse("Failed to cerate item"));
    }
});

//==== Now this is for updating the item ======
router.put('/:id', (req: Request, res: Response)=>{
    try {
        const {id} = req.params;
        const updates: UpdateItemRequest = req.body;

        if(Object.keys(updates).length === 0){
            return res.status(400).json(errorResponse("No fields to update"));
        }

        if(updates.name !== undefined && !updates.name.trim()){
            return res.status(400).json(errorResponse("Item name cannot be empty"));
        }

        if(updates.quantity !== undefined && updates.quantity <1){
            return res.status(400).json(errorResponse("Quantity must be at least 1"))
        }

        const updatedItem = updateItem(id, {...updates, ...(updates.name && {name: updates.name.trim()})});

        if(!updatedItem){return res.status(404).json(errorResponse("Item not found"));}
        if(!updateItem){return res.status(404).json(errorResponse("Item not found"));}

        res.json(successResponse(updateItem, 'Item update successfully'));        
    } catch (error) {
        res.status(500).json(errorResponse("Failed to update item"));
    }
});
//  Now I am deleting an item
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = deleteItem(id);
    
    if (!deleted) {return res.status(404).json(errorResponse('Item not found'));}
    res.status(204).send();

  } catch (error) {res.status(500).json(errorResponse('Failed to delete item'));}
});
export default router;