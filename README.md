# Biscuit Backend Project

## Description
This is a backend project that manages a list of biscuits. Users can add new biscuits with name, price, and category via a REST API. Discounts are applied automatically based on the category.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure
config/ -> Database connection
controller/ -> Business logic for adding biscuits
models/ -> Mongoose schema
routes/ -> API routes
app.js -> Entry point of the application

## Setup Instructions
1. Clone the repository:
```bash
git clone < your-repo-url > 

```
2. Install dependencies:
```bash
npm install

```
3. Create a .env file in the project root with the following:
```bash
MONGO_URL=mongodb://localhost:27017/Product
PORT=5000

```
4. Start the server:
```bash
npm start


```
## API Example (Using Postman)
```bash
POST /api/Biscuit/add
Request Body (JSON):
{
  "name": "Good Day",
  "price": "50",
  "category": "A"
}

Response (Success):
{
  "status": 200,
  "message": "New product added successfully"
}

Response (Failure):
{
  "status": 500,
  "message": "New product added failed"
}

```
### Notes

-> Make sure MongoDB is running locally before starting the server.
-> The server runs on the port defined in .env (default: 5000).
-> Discounts are automatically applied based on the category:
          A → 15%
          B → 20%
          C → 10%
          D → 30%
          E → 5%