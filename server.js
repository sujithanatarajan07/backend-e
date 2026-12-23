const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Product Schema & Model
const ProductSchema = new mongoose.Schema({
  Name: String,
  Category: String,
  Price: String,
  DiscountedPrice: String,
  OfferPercentage: String,
  Ratings: Number,
  RatingsUsers: Number,
  Image: String,
  Description: String,
  Stock: String,
});
const Product1 = mongoose.model("Product1", ProductSchema);

// Pudhusa add panna Order Schema & Model
const OrderSchema = new mongoose.Schema({
  orderID: String,
  items: Array,
  totalAmount: Number,
  orderPosition: { type: String, default: "Confirmed" },
  orderDate: { type: Date, default: Date.now },
});
const Order1 = mongoose.model("Order1", OrderSchema);

// Product Routes
app.post("/addProduct", async (req, res) => {
  const productData = {
    ...req.body,
    Ratings: Number(req.body.Ratings) || 0,
    RatingsUsers: Number(req.body.RatingsUsers) || 0,
  };
  const prod = await Product1.create(productData);
  console.log("Saved:", prod);
  res.json({ success: true, product: prod });
});

app.get("/addProducts", async (req, res) => {
  const prod = await Product1.find();
  res.json(prod);
});

app.delete("/deleteProduct/:id", async (req, res) => {
  await Product1.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: "Product Deleted" });
});

// Pudhusa add panna Order Routes (Without try-catch)
app.post("/orders", async (req, res) => {
  const orderData = {
    orderID: "ORD" + Math.floor(100000 + Math.random() * 900000),
    items: req.body.items,
    totalAmount: req.body.totalAmount,
  };
  const newOrder = await Order1.create(orderData);
  console.log("Order Saved:", newOrder);
  res.json(newOrder);
});

app.get("/orders", async (req, res) => {
  const orders = await Order1.find();
  res.json(orders);
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.log(err));




/*const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
const ProductSchema = new mongoose.Schema({
  Name: String,
  Category: String,
  Price: String,
  DiscountedPrice: String,
  OfferPercentage: String,
  Ratings: Number,
  RatingsUsers: Number,
  Image: String,
  Description: String,
  Stock: String,
});const Product1 = mongoose.model("Product1", ProductSchema);
app.post("/addProduct", async (req, res) => {const productData = {
    ...req.body,
    Ratings: Number(req.body.Ratings) || 0,
    RatingsUsers: Number(req.body.RatingsUsers) || 0, };
  const prod = await Product1.create(productData);
  console.log("Saved:", prod);
  res.json({ success: true, product: prod });
});app.get("/addProducts", async (req, res) => { const prod = await Product1.find();
  res.json(prod);
});app.delete("/deleteProduct/:id", async (req, res) => {
  await Product1.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: "Product Deleted" });
});mongoose.connect(process.env.MONGO_URI)
  .then(() => { console.log("Connected");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.log(err));*/




/*const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const ProductSchema = new mongoose.Schema({
  Name: String,
  Category: String,
  Price: String,
  DiscountedPrice: String,
  OfferPercentage: String,
  Ratings: Number,
  RatingsUsers: Number,
  Image: String,
  Description: String,
  Stock: String,
});

const Product1 = mongoose.model("Product1", ProductSchema);

app.post("/addProduct", async (req, res) => {
  const prod = await Product1.create(req.body);
  res.json({ success: true, product: prod });
});

app.get("/addProducts", async (req, res) => {
  const prod = await Product1.find();
  res.json(prod);
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.log(err));*/

/*const products = [
    {id:101,name:"HP VICTUS",category:"Electronics",price:95000},
    {id:102, name: "FASTRACK WATCH", category: "Accessories", price: 2000 },
    {id:103, name: "NIKE SHOE", category: "Fashion", price: 8500 },
    {id:104, name: "SONY TV", category: "Electronics", price: 30000 },
    {id:105, name: "DIARY MILK", category: "Chocolate", price: 100 },
    {id:106, name: "AIR PODS PRO", category: "Electronics", price: 10000 }
];
const userSchema = new mongoose.Schema({
    id: Number,
    name: String,
    category: String,
    price: Number
});
const detail = mongoose.model("Products", userSchema, "dashboard");
app.get("/products", async (req, res) => {
    const allProducts = await detail.find();
    res.json(allProducts);
});
app.post("/products", async (req, res) => {
    const newProduct = new detail(req.body);
    await newProduct.save();
    res.json({ message: "Product Added" });
});
app.put("/products/:id", async (req, res) => {
    await detail.findOneAndUpdate({ id: req.params.id }, req.body);
    res.json({ message: "Product Updated" });
});
app.delete("/products/:id", async (req, res) => {
    await detail.findOneAndDelete({ id: req.params.id });
    res.json({ message: "Product Deleted" });
});
mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("MongoDB connected");
        await detail.deleteMany({});
        await detail.insertMany(products);
        app.listen(PORT, () => {
            console.log("Server running on http://localhost:5000");
        });
    });

















/*const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
const ProductSchema = new mongoose.Schema({
  productName: String,
  productPrice: Number,
  oldPrice: Number,
  category: String,
  productImage: String
});

const Product = mongoose.model("Product", ProductSchema);
const OrderSchema = new mongoose.Schema({
  orderID: String,
  customerName: String,
  customerPhone: String,
  customerAddress: String,
  items: Array,
  totalAmount: Number,
  orderPosition: {
    type: String,
    default: "Confirmed"
  },
  orderDate: {
    type: Date,
    default: Date.now
  }
});

const Order = mongoose.model("Order", OrderSchema);

const defaultProducts = [
  {
    orderID: 101,
    productName: "Wireless Headphones",
    productPrice: 1499,
    oldPrice: 2499,
    category: "Electronics",
    productImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    orderID: 102,
    productName: "Smart Watch",
    productPrice: 2199,
    oldPrice: 3299,
    category: "Electronics",
    productImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    orderID: 103,
    productName: "Running Shoes",
    productPrice: 1899,
    oldPrice: 2999,
    category: "Fashion",
    productImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    orderID: 104,
    productName: "Classic Backpack",
    productPrice: 999,
    oldPrice: 1599,
    category: "Accessories",
    productImage: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  },
  {
    orderID: 105,
    productName: "Camera",
    productPrice: 25999,
    oldPrice: 31999,
    category: "Electronics",
    productImage: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
  },
  {
    orderID: 106,
    productName: "Sunglasses",
    productPrice: 799,
    oldPrice: 1299,
    category: "Accessories",
    productImage: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
  },
  {
    orderID: 107,
    productName: "Laptop",
    productPrice: 45999,
    oldPrice: 52999,
    category: "Electronics",
    productImage: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
  },
  {
    orderID: 108,
    productName: "Women's Handbag",
    productPrice: 1299,
    oldPrice: 1999,
    category: "Fashion",
    productImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
  },
  {
    orderID: 109,
    productName: "Modern Chair",
    productPrice: 3499,
    oldPrice: 4499,
    category: "Home",
    productImage: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600"
  },
  {
    orderID: 111,
    productName: "Bluetooth Speaker",
    productPrice: 1199,
    oldPrice: 1799,
    category: "Electronics",
    productImage: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
  },
  {
    orderID: 112,
    productName: "Wrist Watch",
    productPrice: 1599,
    oldPrice: 2299,
    category: "Accessories",
    productImage: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600"
  },
];
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
app.post("/addProduct", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/placeOrder", async (req, res) => {
  try {
    const {
      customerName,
      customerPhone,
      customerAddress,
      items,
      totalAmount
    } = req.body;

    if (
      !customerName ||
      !customerPhone ||
      !customerAddress ||
      !Array.isArray(items) ||
      items.length === 0 ||
      !Number.isFinite(Number(totalAmount))
    ) {
      return res.status(400).json({
        message: "Please provide valid order details"
      });
    }

    const order = await Order.create({
      orderID: Date.now().toString(),
      customerName,
      customerPhone,
      customerAddress,
      items,
      totalAmount: Number(totalAmount),
      orderPosition: "Confirmed"
    });

    res.status(201).json({
      message: "Order Placed Successfully",
      order
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET ALL ORDERS
app.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ orderDate: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// TRACK ORDER
app.get("/trackOrder/:id", async (req, res) => {
  try {
    const order = await Order.findOne({
      orderID: req.params.id
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    res.json(order);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE ORDER STATUS
app.put("/updateOrder/:id", async (req, res) => {
  try {
    const allowedStatus = [
      "Confirmed",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled"
    ];

    const { orderPosition } = req.body;

    if (!allowedStatus.includes(orderPosition)) {
      return res.status(400).json({
        message: "Invalid order status"
      });
    }

    const order = await Order.findOneAndUpdate(
      { orderID: req.params.id },
      { orderPosition },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    res.json({
      message: "Order Status Updated",
      order
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE ORDER
app.delete("/deleteOrder/:id", async (req, res) => {
  try {
    const order = await Order.findOneAndDelete({
      orderID: req.params.id
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    res.json({
      message: "Order Deleted Successfully"
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// MONGODB CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    const count = await Product.countDocuments();

    if (count === 0) {
      await Product.insertMany(defaultProducts);
      console.log("12 Sample Products Added");
    }

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => console.log(err));
/*const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const ProductSchema = new mongoose.Schema({
  productName: String,
  productPrice: Number,
  oldPrice: Number,
  category: String,
  productImage: String
});

const Product = mongoose.model("Product", ProductSchema);

const OrderSchema = new mongoose.Schema({
  orderID: String,
  items: Array,
  totalAmount: Number,
  orderPosition: { type: String, default: "Confirmed" }
});

const Order = mongoose.model("Order", OrderSchema);

// Sample products
const defaultProducts = [
  {
    productName: "Wireless Headphones",
    productPrice: 1499,
    oldPrice: 2499,
    category: "Electronics",
    productImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    productName: "Smart Watch",
    productPrice: 2199,
    oldPrice: 3299,
    category: "Electronics",
    productImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    productName: "Running Shoes",
    productPrice: 1899,
    oldPrice: 2999,
    category: "Fashion",
    productImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    productName: "Classic Backpack",
    productPrice: 999,
    oldPrice: 1599,
    category: "Accessories",
    productImage: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  },
  {
    productName: "Camera",
    productPrice: 25999,
    oldPrice: 31999,
    category: "Electronics",
    productImage: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
  },
  {
    productName: "Sunglasses",
    productPrice: 799,
    oldPrice: 1299,
    category: "Accessories",
    productImage: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
  },
  {
    productName: "Laptop",
    productPrice: 45999,
    oldPrice: 52999,
    category: "Electronics",
    productImage: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
  },
  {
    productName: "Women's Handbag",
    productPrice: 1299,
    oldPrice: 1999,
    category: "Fashion",
    productImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
  },
  {
    productName: "Modern Chair",
    productPrice: 3499,
    oldPrice: 4499,
    category: "Home",
    productImage: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600"
  },
  {
    productName: "Bluetooth Speaker",
    productPrice: 1199,
    oldPrice: 1799,
    category: "Electronics",
    productImage: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
  },
  {
    productName: "Wrist Watch",
    productPrice: 1599,
    oldPrice: 2299,
    category: "Accessories",
    productImage: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600"
  },
  {
    productName: "Home Lamp",
    productPrice: 899,
    oldPrice: 1399,
    category: "Home",
    productImage: "https://images.unsplash.com/photo-1507643179773-5e975d7ac515?w=600"
  }
];

// Get products
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Add a new product
app.post("/addProduct", async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

// Place order
app.post("/placeOrder", async (req, res) => {
  const order = await Order.create({
    orderID: Date.now().toString(),
    items: req.body.items,
    totalAmount: req.body.totalAmount
  });

  res.json(order);
});

// Track order
app.get("/trackOrder/:id", async (req, res) => {
  const order = await Order.findOne({ orderID: req.params.id });

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  res.json(order);
});

// MongoDB connection and sample product insertion
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    const count = await Product.countDocuments();

    if (count === 0) {
      await Product.insertMany(defaultProducts);
      console.log("12 Sample Products Added");
    }

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => console.log(err));



/*const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Product Schema
const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true }
});

// Fixed: Keys now match ProductSchema (name, price, image)
const defaultProducts = [
  { name: "Laptop", price: 45000, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },
  { name: "Mobile", price: 15000, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" },
  { name: "Headphone", price: 1200, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { name: "Smart Watch", price: 2500, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { name: "Camera", price: 30000, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500" },
  { name: "Shoes", price: 2000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
  { name: "Backpack", price: 1500, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
  { name: "Keyboard", price: 900, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500" },
  { name: "Speaker", price: 1800, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500" },
  { name: "Tablet", price: 18000, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500" }
];

const Product = mongoose.model("Product", ProductSchema);

// Cart Schema
const CartSchema = new mongoose.Schema({
  productId: String,
  name: String,
  price: Number,
  image: String
});
const Cart = mongoose.model("Cart", CartSchema);

// Order Schema
const OrderSchema = new mongoose.Schema({
  orderID: String,
  items: Array,
  orderPosition: { type: String, default: "confirmed" }
});
const Order = mongoose.model("Order", OrderSchema);

// Home Route
app.get('/', (req, res) => {
  res.json({ message: "E-Commerce Backend Working" });
});

// Get Products
app.get('/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add Product
app.post('/products', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json({ message: "Product Added Successfully", product: product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get Cart
app.get('/cart', async (req, res) => {
  try {
    const cart = await Cart.find();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add Cart
app.post('/cart', async (req, res) => {
  try {
    const product = await Product.findById(req.body._id);
    if (!product) {
      return res.status(404).json({ message: "Product Not Found" });
    }
    await Cart.create({
      productId: product._id.toString(),
      name: product.name,
      price: product.price,
      image: product.image
    });
    const cart = await Cart.find();
    res.json({ message: "Added to Cart", cart: cart });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Place Order
app.post('/orders', async (req, res) => {
  try {
    const cart = await Cart.find();
    if (cart.length === 0) {
      return res.status(400).json({ message: "Cart is Empty" });
    }
    const order = await Order.create({
      orderID: new mongoose.Types.ObjectId().toString(),
      items: cart,
      orderPosition: "confirmed"
    });
    await Cart.deleteMany({});
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Order Tracking
app.get('/orders/:id', async (req, res) => {
  try {
    const order = await Order.findOne({ orderID: req.params.id });
    if (!order) {
      return res.status(404).json({ message: "Order Not Found" });
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(defaultProducts);
      console.log("10 Products Added");
    }

    app.listen(PORT, () => {
      console.log(`APP IS WORKING on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB Connection Error:", err.message);
  });





/*const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json()); 
const PORT = process.env.PORT || 5000;
app.get('/', (req, res) => {
  res.json([
 {
      orderID: "01234",
      orderLoc: "sankari",
      orderPosition: "confirmed",
      orderPay: "online",
      orderContact: "9087654231",
      orderImage:"https://fakestoreapi.com"
    },
    {
      orderID: "12345",
      orderLoc: "salem",
      orderPosition: "delivered",
      orderPay: "COD",
      orderContact: "934556788"
    },
    {
      orderID: "23456",
      orderLoc: "Rasipuram",
      orderPosition: "out of delivery",
      orderPay: "online",
      orderContact: "9085566345"
    },
    {
      orderID: "23459",
      orderLoc: "Mettur",
      orderPosition: "not ordered",
      orderPay: "COD",
      orderContact: "934567890"
    }
  ])
});
//const Item=mongoose.model("Item",userschema,Test)
app.post('/add',async(req,res)=>{
  console.log(req.body)
  const user = await Item.create(req.body)
})
app.get('add/:id',async(req,res)=>{
  const users=await ListItem.findOne({stud_id:req.params.id})
  res.send(users)
})
app.post('/addUser', (req, res) => {
  console.log(req.body);
  res.status(200).json({ message: "Data received", data: req.body });
});
mongoose.connect(process.env.MONGO_URI) 
  .then(() => console.log("MongoDB connected"))
app.listen(PORT, () => {
  console.log(`APP IS WORKING on http://localhost:${PORT}`); 
});*/


