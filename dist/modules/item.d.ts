export interface Item {
    id: string;
    name: string;
    quantity: number;
    purchased: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateItemRequest {
    name: string;
    quantity: number;
}
export interface UpdateItemRequest {
    name?: string;
    quantity?: number;
    purchased?: boolean;
}
export declare function getItems(): Item[];
export declare const getItemById: (id: string) => Item | undefined;
export declare const createItem: (itemData: CreateItemRequest) => Item;
export declare const updateItem: (id: string, update: UpdateItemRequest) => Item | null;
export declare const deleteItem: (id: string) => boolean;
//# sourceMappingURL=item.d.ts.map