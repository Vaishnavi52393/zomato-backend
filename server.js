const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Restaurant Data
const restaurants = [
    {
        id: 1,
        name: "The Royal Kitchen",
        category: "Biryani",
        cuisine: "North Indian, Biryani",
        rating: 4.5,
        price: 250
    },
    {
        id: 2,
        name: "Pizza Paradise",
        category: "Pizza",
        cuisine: "Italian, Pizza",
        rating: 4.3,
        price: 300
    },
    {
        id: 3,
        name: "Burger House",
        category: "Burger",
        cuisine: "Fast Food, Burger",
        rating: 4.2,
        price: 180
    }
];

// Home API
app.get("/", (req, res) => {
    res.send("Zomato Backend API is running!");
});

// Health API
app.get("/health", (req, res) => {
    res.json({
        status: "success",
        message: "Backend is healthy"
    });
});

// Get All Restaurants API
app.get("/api/restaurants", (req, res) => {
    res.json({
        status: "success",
        count: restaurants.length,
        data: restaurants
    });
});

// Get Restaurant By ID
app.get("/api/restaurants/:id", (req, res) => {
    const restaurant = restaurants.find(
        (item) => item.id === Number(req.params.id)
    );

    if (!restaurant) {
        return res.status(404).json({
            status: "error",
            message: "Restaurant not found"
        });
    }

    res.json({
        status: "success",
        data: restaurant
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Zomato Backend running on port ${PORT}`);
});
