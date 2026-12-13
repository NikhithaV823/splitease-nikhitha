# splitease-nikhitha
# SplitEasy – Expense Splitter

SplitEasy is a MERN stack application that helps friends and group members manage shared expenses and calculate who owes whom.

## Live Application

- **Frontend:** https://splitease-nikhitha.vercel.app/
- **Backend:** https://splitease-nikhitha.onrender.com
- **GitHub Repository:** https://github.com/NikhithaV823/splitease-nikhitha

## Features

- Create a group and add up to 6 members.
- Add and delete expenses.
- Track who paid for each expense.
- Calculate total spending and equal shares.
- View individual member balances.
- Store people and expenses in MongoDB Atlas.
- REST API integration using Express and Axios.

## Technologies Used

- **Frontend:** React, Vite, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose
- **API Communication:** Axios

## Project Structure

```text
SplitEasy/
├── client/
│   └── React frontend
├── server/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── .env.example
├── README.md
└── .gitignore
```

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/NikhithaV823/splitease-nikhitha.git
cd splitease-nikhitha
```

### 2. Set Up the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder using `.env.example` as a reference.

Add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
node index.js
```

The backend will run locally at `http://localhost:5000`.

### 3. Set Up the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

The frontend is configured to communicate with the deployed Render backend. To use a local backend instead, update the API base URL in `client/src/api/axios.js` to:

```javascript
baseURL: "http://localhost:5000/api"
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/people` | Get all members |
| POST | `/api/people` | Add a member |
| DELETE | `/api/people/:id` | Delete a member |
| GET | `/api/expenses` | Get all expenses |
| POST | `/api/expenses` | Add an expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

## Author

**Nikhitha Vadla**

GitHub: https://github.com/NikhithaV823