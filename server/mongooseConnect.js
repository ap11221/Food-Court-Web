const mongoose = require("mongoose");
try {
  require("dotenv").config();
} catch (e) {}

const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://shivanshvasuofficial:Shiva1234@cluster0.oygyq78.mongodb.net/foodapp";

const mongodb = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected successfully");
        
        const foodCollection = await mongoose.connection.db.collection("food");
        const data = await foodCollection.find({}).toArray();
        global.food_items = data;
        
        const categoryCollection = await mongoose.connection.db.collection("category");
        const catData = await categoryCollection.find({}).toArray();
        global.food_category = catData;
    }
    catch (err) {
        console.error("MongoDB Connection Failed:", err.message);
    }
};

module.exports = mongodb;