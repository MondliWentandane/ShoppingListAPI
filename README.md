# Shopping List API

A RESTful API for managing shopping lists built with Node.js, Express, and TypeScript.

## API Endpoints

### Items

- `GET /items` - Get all items
- `GET /items/:id` - Get single item by ID
- `POST /items` - Create a new item
- `PUT /items/:id` - Update an item
- `DELETE /items/:id` - Delete an item

### Health Check

- `GET /health` - Check if API is running

## Request/Response Examples

### Create Item
```json
POST /items
{
  "name": "Milk",
  "quantity": 2
}

Response:
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Milk",
    "quantity": 2,
    "purchased": false,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  "message": "Item created successfully"
}
