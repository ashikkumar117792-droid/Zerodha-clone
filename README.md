# Zerodha Clone

A full-stack stock trading platform clone inspired by Zerodha. This project is built to understand and practice full-stack web development using React.js, Node.js, Express.js, and MongoDB.

## 🚀 Features

### Frontend
- React-based user interface
- Landing page
- About, Pricing, Products and Support pages
- Signup page
- Navigation using React Router

### Trading Dashboard
- Holdings dashboard
- Positions management
- Orders section
- Watchlist
- Funds section
- Stock market data visualization
- Charts using Chart.js

### Backend
- REST APIs using Node.js and Express.js
- MongoDB database integration
- Mongoose models
- Authentication-related packages
- API handling using Axios

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Programming language |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | Database modeling |
| Axios | API requests |
| React Router | Page navigation |
| Material UI | UI components |
| Chart.js | Data visualization |
| CSS | Styling |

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
│   ├── package.json
│   └── .env
│
├── dashboard/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── fronted/
│   ├── public/
│   ├── src/
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js and npm
- MongoDB database
- Git

### 1. Clone the Repository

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

### 3. Setup Dashboard

Open a new terminal:

```bash
cd dashboard
npm install
npm start
```

For production build:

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

For production build:

```bash
npm run build
```

## 🗄️ Database Models

The project includes MongoDB models for:

- Holdings
- Orders
- Positions

## 🎯 Project Objective

The objective of this project is to gain practical experience in full-stack web development by building a stock trading platform interface with frontend, backend, database integration, API development, and dashboard functionality.

## 👨‍💻 Author

**Ashik Kumar**

GitHub: [ashikkumar117792-droid](https://github.com/ashikkumar117792-droid)

---

⭐ If you find this project useful, consider giving it a star!

**Disclaimer:** This is an educational project inspired by Zerodha. It is not an official Zerodha application and does not provide real trading or investment services.
