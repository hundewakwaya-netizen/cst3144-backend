// server.js
import express from "express";
import cors from "cors";
import { MongoClient, ObjectId } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ❗ Replace later with your MongoDB URL
const MONGODB_URI = process.env.MONGODB_URI;
const client = new MongoClient(MONGODB_URI);

let db, lessonsCollection, ordersCollection;

async function connectDB() {
    try {
        await client.connect();
        db = client.db("cst3144");
        lessonsCollection = db.collection("lessons");
        ordersCollection = db.collection("orders");
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting:", error);
    }
}

connectDB();


// ============================
//    GET /lessons
// ============================

app.get("/lessons", async (req, res) => {
    try {
        const lessons = await lessonsCollection.find({}).toArray();
        res.json(lessons);
    } catch (error) {
        res.status(500).send("Error fetching lessons");
    }
});


// ============================
//    POST /orders
// ============================

app.post("/orders", async (req, res) => {
    try {
        const order = req.body;
        await ordersCollection.insertOne(order);
        res.json({ message: "Order saved" });
    } catch (error) {
        res.status(500).send("Error saving order");
    }
});


// ============================
//    PUT /lessons/:id
// ============================

app.put("/lessons/:id", async (req, res) => {
    try {
        const lessonId = req.params.id;
        const update = req.body;

        await lessonsCollection.updateOne(
            { _id: new ObjectId(lessonId) },
            { $set: update }
        );

        res.json({ message: "Lesson updated" });
    } catch (error) {
        res.status(500).send("Error updating lesson");
    }
});


// ============================
//    Server Start
// ============================

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Backend running on port " + PORT);
});
