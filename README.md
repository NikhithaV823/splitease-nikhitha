# SplitEasy – Group Expense Splitter

SplitEasy is a MERN stack web application that helps friends and group members manage shared expenses, track payments, and calculate individual balances. Users can create an account, create private groups, add members, and manage expenses within their groups.

## Live Application

- **Frontend:** https://splitease-nikhitha.vercel.app/
- **Backend:** https://splitease-nikhitha.onrender.com
- **GitHub Repository:** https://github.com/NikhithaV823/splitease-nikhitha

## Features

### 1. User Authentication
- User registration and login using email and password.
- Secure password hashing using bcryptjs.
- JWT-based authentication with token expiration.
- Protected API routes.
- Automatic session validation.
- Users can access only their own groups and expenses.

### 2. Group Management
- Create groups with 2–6 members.
- View and manage created groups.
- Rename existing groups.
- Add members to existing groups.
- Delete groups along with their associated expenses.

### 3. Expense Management
- Add expenses with a description, amount, and payer.
- Edit existing expenses.
- Delete expenses.
- Validate expense details and ensure the payer belongs to the group.
- Automatically record expense dates.
- Display expenses in newest-first order.
- Persist expense data in MongoDB Atlas.

### 4. Balance Calculation
- Calculate total group spending.
- Calculate equal shares among group members.
- Track individual contributions.
- Display who owes money and who is owed money.
- Show individual member balances.

### 5. User Interface
- Responsive design for desktop and mobile devices.
- Separate login and registration screens.
- Group dashboard and individual group expense pages.
- Loading indicators and user-friendly error messages.
- Password visibility toggle.

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios |
| Version Control | Git, GitHub |
| Deployment | Vercel, Render |

## Project Structure

```text
SplitEasy/
├── client/
│   └── src/
│       ├── api/
│       │   └── axios.js
│       ├── components/
│       │   ├── AuthPage.jsx
│       │   ├── GroupsPage.jsx
│       │   ├── GroupExpensesPage.jsx
│       │   ├── ExpenseForm.jsx
│       │   ├── ExpenseList.jsx
│       │   └── BalanceView.jsx
│       ├── App.jsx
│       └── App.css
│
├── server/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Group.js
│   │   └── Expense.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── groupRoutes.js
│   │   └── groupExpenseRoutes.js
│   ├── .env.example
│   ├── index.js
│   └── package.json
│
├── README.md
└── .gitignore
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/NikhithaV823/splitease-nikhitha.git
cd splitease-nikhitha
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Configure the following environment variables:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_secure_jwt_secret
```

Use your own MongoDB connection string and a strong, private JWT secret. Never commit your actual `.env` file.

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

For production-style startup, use:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd client
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

**API Configuration:** Configure the frontend API base URL to point to your backend. For local development, use:

`http://localhost:5000/api`

For deployment, use:

`https://splitease-nikhitha.onrender.com/api`

If your Axios configuration uses an environment variable, set `VITE_API_URL` to the appropriate API base URL.

## API Endpoints

All group and group-expense endpoints require a valid JWT token.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |
| GET | `/api/auth/me` | Get authenticated user details |

### Groups

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/groups` | Get the user's groups |
| POST | `/api/groups` | Create a new group |
| PUT | `/api/groups/:id` | Rename a group |
| POST | `/api/groups/:id/members` | Add a group member |
| DELETE | `/api/groups/:id` | Delete a group and its expenses |

### Group Expenses

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/groups/:id/expenses` | Get group expenses |
| POST | `/api/groups/:id/expenses` | Add an expense |
| PUT | `/api/groups/:id/expenses/:expenseId` | Update an expense |
| DELETE | `/api/groups/:id/expenses/:expenseId` | Delete an expense |

## Security

- Passwords are hashed using bcryptjs before being stored.
- JWT tokens are used for authentication.
- Protected routes verify the user's authentication token.
- Group and expense operations are restricted to the authenticated group owner.
- Environment variables are excluded from version control.
- Users cannot access another user's groups or expenses.

## Deployment

- **Frontend:** Deployed using Vercel.
- **Backend:** Deployed using Render.
- **Database:** Hosted on MongoDB Atlas.

## Author

**Nikhitha Vadla**

GitHub: https://github.com/NikhithaV823