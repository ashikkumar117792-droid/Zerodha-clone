# Zerodha Clone

A full-stack stock trading platform UI inspired by Zerodha. This project is built to practice frontend development, backend APIs, database integration, and stock market dashboard functionality.

## 🚀 Features

### Frontend
- Landing page
- About, Pricing, Products and Support pages
- Signup page
- Responsive user interface

### Trading Dashboard
- Holdings dashboard
- Positions management
- Orders section
- Watchlist
- Funds section
- Stock data display

### Backend
- REST API using Node.js and Express.js
- MongoDB database integration
- Mongoose models for Holdings, Orders and Positions
- API for adding sample holdings

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| JavaScript | Programming language |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | Database modeling |
| HTML & CSS | UI development |

## 📁 Project Structure

```text
Zerodha-Clone/
│
├── backend/
│   ├── models/
│   │   ├── HoldingsModel.js
│   │   ├── OrdersModel.js
│   │   └── PositionsModel.js
│   ├── index.js
│   └── package.json
│
├── dashboard/
│   ├── src/
│   └── package.json
│
├── fronted/
│   ├── src/
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Zerodha-Clone
```

 ### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=3002
MONGO_URL=your_mongodb_connection_string
```

Start the backend server:

```bash
npm start
```

The backend server will start using Nodemon.
### 3. Setup Dashboard

Open a new terminal:

```bash
cd dashboard
npm install
```

Start the dashboard:

```bash
npm start
```

To create a production build:

```bash
npm run build
```

### 4. Setup Frontend

Open another terminal:

```bash
cd fronted
npm install
npm start
```

*Note: Run the frontend commands according to the scripts defined in each app's package.json.*

## 🗄️ Database

MongoDB is used to store application data.

The project includes Mongoose models for:

- Holdings
- Orders
- Positions

## 🎯 Project Objective

The main objective of this project is to gain practical experience in full-stack web development by building a stock trading platform interface with React, Node.js, Express.js and MongoDB.

## 👨‍💻 Author

**Ashik Kumar**

GitHub: [ashikkumar117792-droid](https://github.com/ashikkumar117792-droid)

---

⭐ If you find this project useful, consider giving it a star!
