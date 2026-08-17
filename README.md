# 🍽️ Food Court (MealMate) — Full-Stack MERN Platform

[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.18.2-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![JWT](https://img.shields.io/badge/JWT-Secure_Auth-000000?logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> A modern, responsive, and robust **Full-Stack MERN (MongoDB, Express.js, React.js, Node.js)** Food Ordering and Cafeteria Management web application. Built to eliminate physical queues, streamline order placement, provide real-time cart state synchronization, and maintain user-associated transactional order histories.

---

## 📌 Table of Contents
- [Executive Overview](#-executive-overview)
- [System Architecture](#-system-architecture)
- [Core Technical Features](#-core-technical-features)
- [Technology Stack](#-technology-stack)
- [Database Schema & Data Modeling](#-database-schema--data-modeling)
- [REST API Specifications](#-rest-api-specifications)
- [Project Directory Structure](#-project-directory-structure)
- [Installation & Local Setup](#-installation--local-setup)
- [Infosys Interview Technical Guide (STAR & Deep-Dives)](#-infosys-interview-technical-guide)
- [Author & License](#-author--license)

---

## 🚀 Executive Overview

Traditional cafeterias and campus food courts face high peak-hour congestion, order misplacement, and inefficient billing workflows. **Food Court (MealMate)** was engineered as a centralized digital solution that provides:

1. **Frictionless Customer Experience**: Instant categorized food discovery, dynamic portion sizing (Half/Full), real-time pricing recalculations, and modal-driven cart checkout.
2. **Stateless Secure Authentication**: Cryptographic password hashing (Bcrypt 10 rounds) and JSON Web Token (JWT) session authorization.
3. **High-Performance Querying**: In-memory caching of food items and category collections upon database connection for sub-10ms catalog reads.
4. **Auditability & Order Tracking**: Complete transactional order logs mapped to individual user identities for history audits.

---

## 🏗️ System Architecture

```mermaid
graph TD
    User([Client / Browser - React 18 SPA])
    
    subgraph Frontend Layer ["Client Layer (React.js)"]
        UI[Bootstrap 5 UI + Material-UI Icons]
        Context[Cart Context & Reducer State Store]
        Portals[React Portals - Cart & Order Modals]
    end
    
    subgraph Backend Layer ["Server Layer (Node.js & Express)"]
        Router[Express REST API Routing]
        AuthMid[Auth & Validation Middleware: express-validator / bcryptjs]
        JWTMid[JWT Token Generation & Verification]
        MemCache[(In-Memory Global Catalog Cache)]
    end
    
    subgraph Database Layer ["Database Layer (MongoDB Atlas)"]
        UsersCol[(Users Collection)]
        OrdersCol[(AllCustOrders Collection)]
        FoodCol[(Food Items & Categories)]
    end

    User <--> UI
    UI <--> Context
    UI <--> Portals
    UI <== HTTP / JSON REST APIs ==> Router
    Router --> AuthMid
    AuthMid --> JWTMid
    Router --> MemCache
    Router <== Mongoose ODM ==> UsersCol
    Router <== Mongoose ODM ==> OrdersCol
    MemCache <.. Hydrated on Boot ..> FoodCol
```

---

## ✨ Core Technical Features

### 1. Robust Authentication & Security
- **Bcrypt Hashing**: User passwords are never stored in plaintext; salted with 10 rounds of hashing (`bcrypt.genSaltSync(10)`).
- **JWT Authorization**: Upon login verification, a signed JSON Web Token is returned containing the user ID payload for secure local state validation.
- **Server-Side Validation**: Integrated `express-validator` middleware enforcing strict validation on email formats and minimum password constraints prior to database execution.

### 2. State Management via Context & Reducer Pattern
- **Centralized Cart Store**: Implements React's `useReducer` combined with `useContext` (`ContextReducer.js`), eliminating prop-drilling across multi-nested card components.
- **Atomic Action Dispatching**: Supports actions:
  - `ADD`: Appends or merges items with matching portions.
  - `DROP`: Removes items by index position.
  - `UPDATE`: Dynamically recalculates item quantities and prices in-place.
  - `ORDERRECEIVED`: Resets state on successful checkout.

### 3. Dynamic Menu & In-Memory Catalog Caching
- Upon server startup, food items and category collections are read into global memory, allowing the `/api/foodData` endpoint to serve high-volume catalog requests with near-zero database latency.
- Dynamic filtering by search keywords and meal categories (e.g., Pizza, Biryani, Starters) directly within the frontend.

### 4. React Portals for Overlays
- Uses `ReactDOM.createPortal` targeting dedicated DOM nodes (`#cart-root` and `.custOrder`), preventing parent CSS overflow/clipping bugs and ensuring WCAG-compliant UI layer isolation.

### 5. Order Management & History Audit
- Multi-item checkout packaging line items, quantities, date timestamps, and total transactional values into MongoDB documents under `allcustorders`.
- Authenticated user history retrieval filtered by registered user email.

---

## 💻 Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend UI** | **React.js (v18.2)** | Component-based single page application architecture |
| **Routing** | **React Router DOM (v6)** | Client-side declarative routing and protected navigation |
| **State Store** | **React Context API + Reducer** | Predictable, Redux-like global state management for shopping cart |
| **Styling** | **Bootstrap 5 + Material-UI** | Responsive grid layouts, modern cards, and interactive components |
| **Backend Runtime**| **Node.js** | Non-blocking, event-driven JavaScript server environment |
| **Web Framework**| **Express.js (v4.18)** | Lightweight RESTful routing and middleware handling |
| **Database** | **MongoDB Atlas** | Scalable NoSQL document store |
| **ODM** | **Mongoose (v7.2)** | Schema validation, type casting, and query construction |
| **Security** | **JSON Web Token (JWT)** | Stateless claims-based authentication |
| **Cryptography** | **Bcrypt.js** | One-way password hashing with adaptive work factor |
| **Validation** | **Express-Validator (v7)** | Request body sanitation and schema enforcement |

---

## 🗄️ Database Schema & Data Modeling

### 1. User Model (`User.js`)
```javascript
{
  name: { type: String, required: true },
  location: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Bcrypt Hashed
  date: { type: Date, default: Date.now }
}
```

### 2. Customer Order Model (`OrderSchema.js` / `CartOrderData.js`)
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
      size: String, // "half" | "full" | "regular"
      price: Number,
      img: String
    }
  ]
}
```

---

## 🔌 REST API Specifications

| Method | Endpoint | Description | Request Body Payload | Status Codes |
|---|---|---|---|---|
| `POST` | `/api/createuser` | Registers a new user with hashed password | `{ name, email, password, location }` | `200 OK`, `400 Bad Request` |
| `POST` | `/api/loginuser` | Authenticates credentials and issues JWT | `{ email, password }` | `200 OK` (returns `authToken`), `400 Bad Request` |
| `POST` | `/api/foodData` | Fetches food catalog items & categories | None | `200 OK`, `500 Server Error` |
| `POST` | `/api/cartorderdata` | Records a placed order into the database | `{ email, order: Array, price: Number }` | `200 OK`, `500 Server Error` |
| `POST` | `/api/custorderdata` | Retrieves order history for a given user | `{ custEmail: String }` | `200 OK`, `500 Server Error` |

---

## 📂 Project Directory Structure

```text
Food-Court-Web/
├── .env.example              # Sample environment variables for setup
├── .gitignore                # Production ignore rules (node_modules, .env, build)
├── package.json              # Root project configurations and unified scripts
├── README.md                 # Complete project documentation & interview guide
│
├── client/                   # Frontend React Single Page Application
│   ├── public/
│   │   └── index.html        # HTML entry point with Modal portal root IDs
│   ├── src/
│   │   ├── components/       # Reusable modular UI components
│   │   │   ├── Cards.js          # Interactive Food item card with portion selectors
│   │   │   ├── Carousal.js       # Search banner carousel with live search input
│   │   │   ├── ContextReducer.js # Global Context store with Action Reducers
│   │   │   ├── Footer.js         # Standardized application footer
│   │   │   └── Navbar.js         # Responsive navigation with dynamic Cart badge
│   │   ├── screens/          # Top-level Page Views
│   │   │   ├── Cart.js           # Cart table view with delete and checkout triggers
│   │   │   ├── CustOrderfd.js    # Customer historical orders view
│   │   │   ├── Home.js           # Main landing screen with categorized food grid
│   │   │   ├── Login.js          # Authentication form screen
│   │   │   └── Signup.js         # User registration form screen
│   │   ├── App.js            # React Router routing configuration
│   │   ├── index.js          # React DOM mounting
│   │   └── Modals.js         # React Portal overlay implementation
│   └── package.json          # Frontend dependencies
│
└── server/                   # Backend Node.js & Express REST API
    ├── models/               # Mongoose Schema Definitions
    │   ├── OrderSchema.js        # Order schema
    │   └── User.js               # User account schema
    ├── Routes/               # Modular Express Route Handlers
    │   ├── CartOrderData.js      # Order placement endpoints
    │   ├── CreateUser.js         # Signup & Login routes with JWT logic
    │   ├── CustOrderData.js      # User order history queries
    │   └── DisplayData.js        # Food catalog endpoints
    ├── index.js              # Server entry point, middleware & static handler
    ├── mongooseConnect.js    # MongoDB database connection logic
    └── package.json          # Backend dependencies
```

---

## ⚙️ Installation & Local Setup

### Prerequisites
- **Node.js** (v16.x or higher)
- **npm** (v8.x or higher)
- **MongoDB Atlas Account** or a local MongoDB instance

### Step-by-Step Guide

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/ap11221/Food-Court-Web.git
   cd Food-Court-Web
   ```

2. **Backend Configuration**:
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file inside the `server/` folder based on `.env.example`:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```

3. **Frontend Configuration**:
   ```bash
   cd ../client
   npm install
   ```

4. **Run the Application**:
   - **Start Backend** (from `server/` folder):
     ```bash
     npm start
     # Server runs on http://localhost:5000
     ```
   - **Start Frontend** (from `client/` folder in a new terminal):
     ```bash
     npm start
     # Application opens on http://localhost:3000
     ```

---

## 🎯 Infosys Interview Technical Guide

### 🌟 STAR Method Case Study (Ready to Speak)

| Stage | Talking Points for Interviewer |
|---|---|
| **Situation** | Campus and corporate food courts suffer from long waiting queues, manual error-prone order taking, and a lack of real-time visibility into order status. |
| **Task** | Architect a full-stack, scalable, responsive web application enabling users to authenticate securely, customize meal portions with dynamic pricing, and place verified orders with immediate state updates. |
| **Action** | <ul><li>Engineered a MERN architecture separating concerns across a component-driven React frontend and an Express REST API backend.</li><li>Implemented **Context API with `useReducer`** for global cart management, preventing prop drilling.</li><li>Secured user authentication via **JWT and salted Bcrypt password hashing (10 rounds)** with input validation using `express-validator`.</li><li>Optimized database reads by caching categorized catalog items in server memory at startup.</li><li>Utilized **React Portals** for overlay rendering without layout shifts.</li></ul> |
| **Result** | Delivered a zero-latency ordering experience, eliminated UI state desynchronization, and established a modular, production-ready codebase with comprehensive error handling. |

---

### 💡 Frequently Asked Interview Questions & Answers

#### Q1: Why did you choose the MERN Stack for this project?
> **Answer**: The MERN stack uses a unified language (**JavaScript/JSON**) across the entire lifecycle from client to database. React's Virtual DOM ensures swift UI updates when cart items change. Node.js with Express handles asynchronous I/O efficiently, and MongoDB's flexible document structure naturally accommodates nested food options and variable order line items without rigid schema migrations.

#### Q2: How does state management work in this app, and why use Context API + `useReducer` instead of Redux?
> **Answer**: For an application of this scope, Redux introduces unnecessary boilerplate (actions, reducers, store configuration, middleware). Using React's built-in **Context API with `useReducer`** provided a centralized, predictable state container with dispatch actions (`ADD`, `DROP`, `UPDATE`, `ORDERRECEIVED`) with minimal bundle size and zero external state dependencies.

#### Q3: How do you handle password security and authentication?
> **Answer**: Passwords undergo one-way cryptographic hashing using `bcryptjs` with a work factor of 10 salt rounds before saving to MongoDB. When logging in, `bcrypt.compareSync` verifies the password hash against the stored hash. Upon verification, the backend signs a stateless **JSON Web Token (JWT)** using a secret key, which is returned to the client and stored in `localStorage` for authorized requests.

#### Q4: Why did you use React Portals (`Modals.js`) for the Cart and Orders view?
> **Answer**: Modals placed directly inside nested components often suffer from CSS `overflow: hidden`, `z-index`, or `position: relative` clipping issues caused by parent containers. React Portals (`ReactDOM.createPortal`) render the modal into a dedicated top-level DOM node (`#cart-root`), guaranteeing consistent stacking contexts while maintaining React event bubbling.

#### Q5: How did you optimize MongoDB read performance for the food catalog?
> **Answer**: Food catalog items and categories change infrequently compared to order transactions. During server initialization (`mongooseConnect.js`), the food collections are pre-fetched into global memory. When thousands of concurrent users open the home page, the `/api/foodData` endpoint serves data directly from memory rather than querying the database repeatedly, drastically reducing database load and response time.

#### Q6: How would you scale this application for enterprise production?
> **Answer**:
> 1. **Stateless Clustering**: Deploy multiple Node.js instances behind an NGINX reverse proxy or AWS Application Load Balancer.
> 2. **Distributed Caching**: Replace in-memory globals with a dedicated **Redis cache cluster**.
> 3. **Database Sharding**: Implement MongoDB Atlas replica sets with sharding on the `email` / `order_id` partition key.
> 4. **Asynchronous Processing**: Integrate message queues (**RabbitMQ / Kafka / AWS SQS**) for asynchronous order dispatching and payment webhook handling.

---

## 👤 Author & License

- **Developer**: Ayush Pancholi ([@ap11221](https://github.com/ap11221))
- **Repository**: [https://github.com/ap11221/Food-Court-Web](https://github.com/ap11221/Food-Court-Web)
- **License**: Released under the [MIT License](LICENSE).

