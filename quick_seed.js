import mongoose from 'mongoose';

// Connection
mongoose.connect('mongodb://127.0.0.1:27017/ecom')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Schema matches server.js
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  description: String,
  image: String
});

const Product = mongoose.model('Product', productSchema);

// Data
const productsData = [
  {
    name: "ProBook Ultra 15 Laptop",
    price: 49999,
    image: "/images/laptop.png",
    category: "Laptops",
    description: "Ultra-thin laptop with 15.6\" 4K display, Intel i7, 16GB RAM, and 512GB SSD.",
  },
  {
    name: "Galaxy Nova Smartphone",
    price: 24999,
    image: "/images/smartphone.png",
    category: "Smartphones",
    description: "Flagship smartphone with 6.7\" AMOLED display, 108MP camera, and 5000mAh battery.",
  },
  {
    name: "SoundElite Pro Headphones",
    price: 3999,
    image: "/images/headphones.png",
    category: "Audio",
    description: "Premium wireless headphones with active noise cancellation and 40-hour battery life.",
  },
  {
    name: "FitPulse Smart Watch",
    price: 7999,
    image: "/images/smartwatch.png",
    category: "Wearables",
    description: "Advanced health tracking, GPS, and 7-day battery life in a premium titanium design.",
  },
  {
    name: "MechStorm RGB Keyboard",
    price: 4499,
    image: "/images/keyboard.png",
    category: "Accessories",
    description: "Mechanical gaming keyboard with hot-swappable switches and per-key RGB backlighting.",
  },
  {
    name: "SwiftGlide Wireless Mouse",
    price: 2499,
    image: "/images/mouse.png",
    category: "Accessories",
    description: "Ultra-lightweight wireless gaming mouse with 25K DPI sensor and 70-hour battery.",
  }
];

const seedData = async () => {
  try {
    await Product.deleteMany();
    console.log('Cleared existing products');
    
    await Product.insertMany(productsData);
    console.log('Added products successfully!');
    
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
