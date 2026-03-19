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

Run the server
bashnpm run dev
```

You should see:
```
Server running on http://localhost:3000
Shopping List API ready to use!
Health check: http://localhost:3000/health
API endpoints: http://localhost:3000/items
Keep this terminal open while testing in Postman.

Step 7 — Postman setup & testing

Health Check — GET /health
FieldValueMethodGETURLhttp://localhost:3000/health
Expected response:
json{
  "success": true,
  "message": "Shopping List API is running",
  "timestamp": "2026-03-19T10:00:00.000Z"
}

Request 1 — GET all items
FieldValueMethodGETURLhttp://localhost:3000/items
Expected response (empty at start):
json{
  "success": true,
  "data": []
}

Request 2 — POST create an item
FieldValueMethodPOSTURLhttp://localhost:3000/items
In Postman: click Body → select raw → change dropdown to JSON, then paste:
json{
  "name": "Milk",
  "quantity": 2
}
Expected response:
json{
  "success": true,
  "data": {
    "id": "1",
    "name": "Milk",
    "quantity": 2,
    "purchased": false,
    "createdAt": "2026-03-19T10:00:00.000Z",
    "updatedAt": "2026-03-19T10:00:00.000Z"
  },
  "message": "Item created successfully"
}

Request 3 — GET single item
FieldValueMethodGETURLhttp://localhost:3000/items/1
Expected response:
json{
  "success": true,
  "data": {
    "id": "1",
    "name": "Milk",
    "quantity": 2,
    "purchased": false,
    "createdAt": "...",
    "updatedAt": "..."
  }
}

Request 4 — PUT update an item
FieldValueMethodPUTURLhttp://localhost:3000/items/1
Body (raw JSON):
json{
  "quantity": 5,
  "purchased": true
}
Expected response:
json{
  "success": true,
  "data": {
    "id": "1",
    "name": "Milk",
    "quantity": 5,
    "purchased": true,
    "createdAt": "...",
    "updatedAt": "..."
  },
  "message": "Item updated successfully"
}

Request 5 — DELETE an item
FieldValueMethodDELETEURLhttp://localhost:3000/items/1
Expected response: 204 No Content (empty body — this is correct behaviour for DELETE).

Request 6 — Test validation errors
Missing name:
POST http://localhost:3000/items with body:
json{
  "quantity": 2
}
Expected: 400 → "Item name is required"
Item not found:
GET http://localhost:3000/items/999
Expected: 404 → "Item not found"
Unknown endpoint:
GET http://localhost:3000/unknown
Expected: 404 → "Endpoint not found"

Quick Reference
ActionCommand / URLInstall packagesnpm installRun servernpm run devBuild to JSnpm run buildHealth checkGET /healthGet all itemsGET /itemsGet one itemGET /items/:idCreate itemPOST /itemsUpdate itemPUT /items/:idDelete itemDELETE /items/:id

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
