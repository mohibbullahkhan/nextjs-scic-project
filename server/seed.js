require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/nextjs-products";

const seedProducts = [
  {
    name: "Premium Wireless Headphones",
    description:
      "High-quality wireless headphones with active noise cancellation, 30-hour battery life, and premium sound quality.",
    price: 199.99,
    image: "https://placehold.co/600x400/3b82f6/ffffff?text=Premium+Headphones",
    category: "Electronics",
  },
  {
    name: "Elegant Leather Watch",
    description:
      "Sophisticated timepiece with genuine leather strap and water-resistant stainless steel case. Perfect for any occasion.",
    price: 149.99,
    image: "https://placehold.co/600x400/8b5cf6/ffffff?text=Leather+Watch",
    category: "Accessories",
  },
  {
    name: "Designer Sunglasses",
    description:
      "Stylish UV-protective sunglasses with premium lenses and comfortable fit. UV400 protection included.",
    price: 99.99,
    image: "https://placehold.co/600x400/ec4899/ffffff?text=Sunglasses",
    category: "Fashion",
  },
  {
    name: "Smart Home Speaker",
    description:
      "360-degree surround sound with AI assistant integration. Control your smart home devices with voice commands.",
    price: 89.99,
    image: "https://placehold.co/600x400/f59e0b/ffffff?text=Smart+Speaker",
    category: "Electronics",
  },
  {
    name: "Cozy Cashmere Sweater",
    description:
      "Luxuriously soft pure cashmere sweater in classic design. Perfect for any wardrobe. Available in multiple colors.",
    price: 129.99,
    image: "https://placehold.co/600x400/10b981/ffffff?text=Cashmere+Sweater",
    category: "Fashion",
  },
  {
    name: "Minimalist Desk Lamp",
    description:
      "Modern LED desk lamp with adjustable brightness, USB charging port, and sleek minimalist design.",
    price: 59.99,
    image: "https://placehold.co/600x400/06b6d4/ffffff?text=Desk+Lamp",
    category: "Home",
  },
  {
    name: "Stainless Steel Water Bottle",
    description:
      "Double-wall insulated water bottle keeps drinks hot or cold for 24 hours. Eco-friendly and durable.",
    price: 34.99,
    image: "https://placehold.co/600x400/6366f1/ffffff?text=Water+Bottle",
    category: "Home",
  },
  {
    name: "Portable Phone Charger",
    description:
      "20000mAh portable power bank with fast charging support. Charge multiple devices simultaneously.",
    price: 44.99,
    image: "https://placehold.co/600x400/ef4444/ffffff?text=Phone+Charger",
    category: "Electronics",
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing products
    await Product.deleteMany({});
    console.log("Cleared existing products");

    // Insert seed data
    const inserted = await Product.insertMany(seedProducts);
    console.log(`Successfully seeded ${inserted.length} products`);

    await mongoose.connection.close();
    console.log("Connection closed");
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
}

seed();
