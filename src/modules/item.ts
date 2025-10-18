export interface Item{
    id: string;
    name: string;
    quantity: number;
    purchased: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateItemRequest{
    name: string;
    quantity: number;
}

export interface UpdateItemRequest{
    name?: string;
    quantity?: number;
    purchased?: boolean;
}

let items: Item[] = [];
let nextId = 1;

export function getItems(): Item[] {
  return items;
}

export const getItemById = (id:string): Item | undefined =>{
    return items.find(item => item.id === id);
}

export const createItem = (itemData : CreateItemRequest): Item => {
    const newItem: Item = {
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
}

export const updateItem = (id: string, update: UpdateItemRequest): Item | null =>{
    const itemIndex = items.findIndex(item => item.id === id);
    if(itemIndex === -1){
        return null;
    }

    items[itemIndex] = {
    ...items[itemIndex],
    ...update,
    updatedAt: new Date()
  };
  
  return items[itemIndex];
};

export const deleteItem = (id: string): boolean =>{
    const itemIndex = items.findIndex(item => item.id === id);
    if(itemIndex === -1){
        return false;
    }

    items.splice(itemIndex, 1);
    return true;
}

