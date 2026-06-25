import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();

app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/ecom")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });


const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  description: String,
  image: String
});

const Product = mongoose.model("Product", productSchema);


app.get("/", (req, res) => {
  res.send("Welcome to Balee Store Backend");
});


app.get("/getproducts", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});


app.get("/getproduct/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    res.json(product);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});


app.post("/postproducts", async (req, res) => {
  try {
    const { name, price, category, description, image } = req.body;

    const newProduct = new Product({
      name,
      price,
      category,
      description,
      image,
    });

    await newProduct.save();

    res.status(201).json({
      message: "Product Added Successfully",
      product: newProduct,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});


app.put("/updateproduct/:id", async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.json({
      message: "Product Updated",
      product: updatedProduct,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

app.delete("/deleteproduct/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    res.json({
      message: "Product Deleted Successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

const PORT = 2000;

app.listen(PORT, () => {
  console.log(`Server Running on http://localhost:${PORT}`);
});
