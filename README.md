# Food Court (MealMate) - MERN Stack Web Project

A scalable, responsive Full-Stack MERN (MongoDB, Express.js, React.js, Node.js) Food Ordering and Cafeteria Management web application. Designed to digitize and streamline food court operations, offering real-time menu browsing, dynamic portion selection, seamless cart synchronization, authenticated checkout, and transactional order history tracking.

---

## 📌 Features

- **User Authentication**: Simple signup and login system using JWT and password hashing (Bcrypt).
- **Food Menu & Search**: Browse food items by category (Biryani, Pizza, Starters) with a live search bar.
- **Portion & Price Selection**: Choose quantity and portion size (Half / Full) with automatic price calculation.
- **Cart Management**: Add items to cart, view total amount, and remove or update items.
- **Order Placement**: Place orders and view past order history under your account.
- **Responsive UI**: Clean design built using React and Bootstrap that works on both mobile and desktop.

---

## 🏗️ Architecture & How It Works

1. **Frontend (React.js)**: User interface where users can browse items, manage cart, and place orders.
2. **Backend (Node.js & Express.js)**: REST API server handling user login/signup, food data, and order requests.
3. **Database (MongoDB)**: Stores user account details, food menu items, and order history.

```text
[ React Frontend ]  <--->  [ Express / Node.js Backend ]  <--->  [ MongoDB Database ]
```

---

## 💻 Tech Stack

- **Frontend**: React.js, Bootstrap, HTML5, CSS3, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT (JSON Web Tokens), Bcryptjs

---

## 🚀 How to Run Locally

1. **Clone the repo**:
   ```bash
   git clone https://github.com/ap11221/Food-Court-Web.git
   cd Food-Court-Web
   ```

2. **Start Backend**:
   ```bash
   cd server
   npm install
   npm start
   ```

3. **Start Frontend**:
   ```bash
   cd ../client
   npm install
   npm start
   ```

---

## 👤 Author

- **Ayush Pancholi**
- B.Tech (Information Technology)
- GitHub: [@ap11221](https://github.com/ap11221)
