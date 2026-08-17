# 🍽️ Food Court (MealMate) — Full-Stack MERN Application

[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.18.2-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![JWT](https://img.shields.io/badge/JWT-Secure_Auth-000000?logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A scalable, responsive Full-Stack MERN (MongoDB, Express.js, React.js, Node.js) Food Ordering and Cafeteria Management web application. Designed to digitize and streamline food court operations, offering real-time menu browsing, dynamic portion selection, seamless cart synchronization, authenticated checkout, and transactional order history tracking.

---

## ✨ Features

- **User Authentication & Authorization**: Secure user registration and login powered by **JSON Web Tokens (JWT)** and **Bcrypt** password hashing.
- **Interactive Food Catalog**: Browse categorized dishes with real-time search filtering and responsive card layouts.
- **Portion & Price Customization**: Select portion sizes (Half / Full / Regular) with dynamic real-time price recalculations.
- **Stateful Shopping Cart**: Context-driven shopping cart state (`useReducer` + `useContext`) enabling atomic additions, quantity adjustments, and deletions.
- **Modal-Driven UI**: Dedicated React Portals for seamless cart inspection and checkout overlays without layout clipping.
- **Transactional Order History**: Real-time order placement with persistent audit logs linked directly to authenticated user accounts.
- **Responsive Layout**: Clean design optimized across mobile, tablet, and desktop devices using Bootstrap 5 and Material-UI components.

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

## 👤 Author & License

- **Developer**: Ayush Pancholi ([@ap11221](https://github.com/ap11221))
- **Repository**: [https://github.com/ap11221/Food-Court-Web](https://github.com/ap11221/Food-Court-Web)
- **License**: Released under the [MIT License](LICENSE).
