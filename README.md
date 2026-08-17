# 🍽️ Food Court (MealMate) — Full-Stack MERN Application

[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.18.2-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![JWT](https://img.shields.io/badge/JWT-Secure_Auth-000000?logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A scalable, responsive **Full-Stack MERN (MongoDB, Express.js, React.js, Node.js)** Food Ordering and Cafeteria Management web application. Designed to digitize and streamline food court operations, offering real-time menu browsing, dynamic portion selection, seamless cart synchronization, authenticated checkout, and transactional order history tracking.

---

## 📌 Table of Contents
- [Features](#-features)
- [System Architecture](#-system-architecture)
- [Tech Stack](#-tech-stack)
- [Database Models](#-database-models)
- [API Reference](#-api-reference)
- [Getting Started](#-getting-started)
- [Configuration](#-configuration)
- [License](#-license)

---

## ✨ Features

- **User Authentication & Authorization**: Secure registration and login powered by **JSON Web Tokens (JWT)** and **Bcrypt** cryptographic password hashing (10 salt rounds).
- **Interactive Food Catalog**: Browse categorized dishes (Biryani, Pizza, Starters, etc.) with real-time search filtering and responsive card layouts.
- **Portion & Price Customization**: Select portion sizes (Half / Full / Regular) with dynamic real-time price recalculations.
- **Stateful Shopping Cart**: Context-driven shopping cart state (`useReducer` + `useContext`) enabling atomic additions, quantity adjustments, and deletions.
- **Modal-Driven UI**: Dedicated React Portals for seamless cart inspection and checkout overlays without DOM overflow interference.
- **Transactional Order History**: Real-time order placement with persistent audit logs linked directly to authenticated user accounts.
- **Responsive Layout**: Fluid design optimized across desktop, tablet, and mobile devices using Bootstrap 5 and Material-UI components.

---

## 🏗️ System Architecture

```mermaid
graph TD
    Client[React 18 Single Page Application]
    
    subgraph Frontend [Client Architecture]
        UI[Bootstrap 5 + MUI Components]
        State[Cart Context & Reducer Store]
        Portals[React Portals - Modals]
    end
    
    subgraph Backend [REST API Layer]
        ExpressApp[Express.js Server]
        AuthMid[Bcrypt / express-validator]
        JWTMid[JWT Token Middleware]
        Cache[(In-Memory Catalog Cache)]
    end
    
    subgraph Database [Persistence Layer]
        MongoDB[(MongoDB Atlas)]
    end

    Client --> UI
    UI <--> State
    UI <--> Portals
    UI <== REST API (JSON) ==> ExpressApp
    ExpressApp --> AuthMid
    AuthMid --> JWTMid
    ExpressApp --> Cache
    ExpressApp <== Mongoose ODM ==> MongoDB
```

---

## 💻 Tech Stack

| Layer | Technology | Description |
|---|---|---|
| **Frontend** | **React.js 18** | Modular component-driven Single Page Application |
| **State Management** | **Context API + useReducer** | Predictable, centralized application state for shopping cart |
| **Routing** | **React Router DOM v6** | Client-side routing, navigation, and protected views |
| **Styling** | **Bootstrap 5 & Material-UI** | Responsive grid system, modern cards, and interactive UI elements |
| **Backend Runtime** | **Node.js** | Non-blocking, asynchronous event-driven runtime |
| **Server Framework** | **Express.js 4** | RESTful routing, middleware pipelines, and API handling |
| **Database** | **MongoDB Atlas** | Cloud-native NoSQL document database |
| **Data Modeling** | **Mongoose 7** | Schema validation, type casting, and query construction |
| **Security & Auth** | **JWT & Bcrypt.js** | Stateless token auth and salted password hashing |
| **Validation** | **Express-Validator** | Request sanitation and payload schema enforcement |

---

## 🗄️ Database Models

### 1. User Schema (`server/models/User.js`)
```javascript
{
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Bcrypt hashed
  location: { type: String, required: true },
  date: { type: Date, default: Date.now }
}
```

### 2. Order Schema (`server/models/OrderSchema.js`)
```javascript
{
  email: { type: String, required: true },
  date: { type: Date, default: Date.now },
  price: { type: Number, required: true },
  order_data: [
    {
      id: String,
      name: String,
      qty: Number,
      size: String,
      price: Number,
      img: String
    }
  ]
}
```

---

## 🔌 API Reference

### Authentication Endpoints
| Method | Endpoint | Description | Payload |
|---|---|---|---|
| `POST` | `/api/createuser` | Register a new user | `{ name, email, password, location }` |
| `POST` | `/api/loginuser` | Authenticate user & issue JWT | `{ email, password }` |

### Catalog & Orders Endpoints
| Method | Endpoint | Description | Payload |
|---|---|---|---|
| `POST` | `/api/foodData` | Fetch food items & categories | None |
| `POST` | `/api/cartorderdata` | Submit a new customer order | `{ email, price, order: Array }` |
| `POST` | `/api/custorderdata` | Fetch order history for user | `{ custEmail }` |

---

## ⚙️ Getting Started

### Prerequisites
- **Node.js** (v16.0.0 or higher)
- **npm** (v8.0.0 or higher)
- **MongoDB Atlas** connection URI or local MongoDB instance

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ap11221/Food-Court-Web.git
   cd Food-Court-Web
   ```

2. **Setup Server**:
   ```bash
   cd server
   npm install
   ```

3. **Setup Client**:
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Setup**:
   Create a `.env` file inside the `server/` directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```

5. **Run Application**:
   - **Start Backend**:
     ```bash
     cd server
     npm start
     ```
   - **Start Frontend** (in a separate terminal):
     ```bash
     cd client
     npm start
     ```
   - Access application at: `http://localhost:3000`

---

## 📂 Project Structure

```text
Food-Court-Web/
├── .env.example
├── .gitignore
├── package.json
├── README.md
│
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Cards.js
│   │   │   ├── Carousal.js
│   │   │   ├── ContextReducer.js
│   │   │   ├── Footer.js
│   │   │   └── Navbar.js
│   │   ├── screens/
│   │   │   ├── Cart.js
│   │   │   ├── CustOrderfd.js
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   └── Signup.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── Modals.js
│   └── package.json
│
└── server/
    ├── models/
    │   ├── OrderSchema.js
    │   └── User.js
    ├── Routes/
    │   ├── CartOrderData.js
    │   ├── CreateUser.js
    │   ├── CustOrderData.js
    │   └── DisplayData.js
    ├── index.js
    ├── mongooseConnect.js
    └── package.json
```

---

## 👤 Author & License

- **Developer**: Ayush Pancholi ([@ap11221](https://github.com/ap11221))
- **Repository**: [https://github.com/ap11221/Food-Court-Web](https://github.com/ap11221/Food-Court-Web)
- **License**: Released under the [MIT License](LICENSE).
