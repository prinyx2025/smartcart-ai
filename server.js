const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const dataFile = path.join(__dirname, 'data.json');

// Helper to read data
const readData = () => {
  const data = fs.readFileSync(dataFile, 'utf8');
  return JSON.parse(data);
};

// Helper to write data
const writeData = (data) => {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
};

// --- Synonyms Dictionary ---
const synonymDict = {
  "headphones": ["earphones", "earbuds", "headset", "ear phones"],
  "snacks": ["chips", "chocolates", "biscuits", "crisps", "snack", "popcorn", "bites"],
  "beverages": ["drinks", "cola", "juice", "soda", "cool drinks", "drink", "water", "coffee", "tea"],
  "fitness": ["gym", "workout", "exercise", "protein", "yoga"],
  "electronics": ["tech", "gadgets", "devices", "watch", "smart", "band", "mouse"],
  "groceries": ["food", "rice", "oil", "vegetables", "cooking"],
  "fashion": ["clothes", "wear", "shirt", "shoes", "jeans", "apparel"],
  "beauty": ["skincare", "cosmetics", "wash", "cream", "shampoo", "lotion", "makeup"],
  "home essentials": ["home", "cleaning", "kitchen", "tool", "spray"]
};

const PRODUCTS = [
    {
      "id": "p1",
      "name": "Classic Salted Potato Chips",
      "description": "Crispy, salted potato slices. Perfect for snacking.",
      "price": 50.00,
      "category": "Snacks",
      "tags": ["chips", "salty", "snack"],
      "stock": 100,
      "image": "https://images.unsplash.com/photo-1566478989037-e624b0e2ce1c?w=400&q=80"
    },
    {
      "id": "p2",
      "name": "Dark Chocolate Bar",
      "description": "Rich 70% dark chocolate with hints of berry.",
      "price": 120.00,
      "category": "Snacks",
      "tags": ["sweet", "chocolate", "dessert"],
      "stock": 80,
      "image": "https://images.unsplash.com/photo-1628148805623-a2be8a3a70ba?w=400&q=80"
    },
    {
      "id": "p3",
      "name": "Sparkling Cola Can",
      "description": "Refreshing chilled carbonated cola drink.",
      "price": 40.00,
      "category": "Beverages",
      "tags": ["drinks", "soda", "cold"],
      "stock": 150,
      "image": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80"
    },
    {
      "id": "p4",
      "name": "Fresh Orange Juice",
      "description": "100% natural cold-pressed orange juice.",
      "price": 99.00,
      "category": "Beverages",
      "tags": ["drinks", "juice", "healthy", "sweet"],
      "stock": 45,
      "image": "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&q=80"
    },
    {
      "id": "p5",
      "name": "Wireless Noise-Canceling Headphones",
      "description": "Over-ear headphones with superior bass and ANC.",
      "price": 2499.00,
      "category": "Electronics",
      "tags": ["tech", "audio", "music", "wireless"],
      "stock": 15,
      "image": "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80"
    },
    {
      "id": "p6",
      "name": "Smart Fitness Band",
      "description": "Track steps, heart rate, and sleep patterns.",
      "price": 1999.00,
      "category": "Electronics",
      "tags": ["tech", "health", "wearable", "fitness"],
      "stock": 25,
      "image": "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&q=80"
    },
    {
      "id": "p7",
      "name": "Yoga Mat with Strap",
      "description": "Non-slip eco-friendly mat for daily workouts.",
      "price": 850.00,
      "category": "Fitness",
      "tags": ["health", "exercise", "yoga", "fitness"],
      "stock": 40,
      "image": "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=400&q=80"
    },
    {
      "id": "p8",
      "name": "Whey Protein Powder (1kg)",
      "description": "Premium chocolate-flavored muscle recovery blend.",
      "price": 3199.00,
      "category": "Fitness",
      "tags": ["health", "protein", "supplement", "fitness"],
      "stock": 20,
      "image": "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&q=80"
    },
    {
      "id": "p9",
      "name": "Premium Basmati Rice",
      "description": "Long-grain aromatic basmati rice.",
      "price": 240.00,
      "category": "Groceries",
      "tags": ["food", "rice", "staple", "carbs"],
      "stock": 60,
      "image": "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80"
    },
    {
      "id": "p10",
      "name": "Refined Sunflower Oil",
      "description": "Light and healthy cooking oil.",
      "price": 180.00,
      "category": "Groceries",
      "tags": ["food", "oil", "cooking"],
      "stock": 80,
      "image": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80"
    },
    {
      "id": "p11",
      "name": "Farm Fresh Produce Box",
      "description": "Assorted fresh local vegetables.",
      "price": 350.00,
      "category": "Groceries",
      "tags": ["food", "vegetables", "healthy", "fresh"],
      "stock": 30,
      "image": "https://images.unsplash.com/photo-1518843875459-f738682238a6?w=400&q=80"
    },
    {
      "id": "p12",
      "name": "Organic Lentils (Dal)",
      "description": "Protein-packed yellow lentils.",
      "price": 140.00,
      "category": "Groceries",
      "tags": ["food", "dahl", "protein"],
      "stock": 75,
      "image": "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=400&q=80"
    },
    {
      "id": "p13",
      "name": "Casual Cotton T-Shirt",
      "description": "Breathable 100% cotton crewneck.",
      "price": 499.00,
      "category": "Fashion",
      "tags": ["clothes", "shirt", "wear", "cotton"],
      "stock": 100,
      "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80"
    },
    {
      "id": "p14",
      "name": "Classic Blue Jeans",
      "description": "Comfortable slim-fit denim.",
      "price": 1299.00,
      "category": "Fashion",
      "tags": ["clothes", "pants", "denim", "wear"],
      "stock": 50,
      "image": "https://images.unsplash.com/photo-1542272604-780c8ee2a66e?w=400&q=80"
    },
    {
      "id": "p15",
      "name": "Urban Sneakers",
      "description": "Stylish everyday walking shoes.",
      "price": 1899.00,
      "category": "Fashion",
      "tags": ["clothes", "shoes", "sneakers", "footwear"],
      "stock": 40,
      "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80"
    },
    {
      "id": "p16",
      "name": "Leather Wallet",
      "description": "Genuine leather bi-fold wallet.",
      "price": 650.00,
      "category": "Fashion",
      "tags": ["accessories", "wallet", "leather"],
      "stock": 60,
      "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80"
    },
    {
      "id": "p17",
      "name": "Hydrating Face Wash",
      "description": "Gentle daily cleanser with Aloe Vera.",
      "price": 250.00,
      "category": "Beauty",
      "tags": ["skincare", "wash", "face", "cosmetics"],
      "stock": 90,
      "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80"
    },
    {
      "id": "p18",
      "name": "Vitamin C Serum",
      "description": "Brightening and anti-aging serum.",
      "price": 699.00,
      "category": "Beauty",
      "tags": ["skincare", "serum", "face"],
      "stock": 35,
      "image": "https://images.unsplash.com/photo-1608248593842-88229ca2322c?w=400&q=80"
    },
    {
      "id": "p19",
      "name": "Nourishing Body Lotion",
      "description": "Deep moisture for dry skin.",
      "price": 399.00,
      "category": "Beauty",
      "tags": ["skincare", "lotion", "body"],
      "stock": 70,
      "image": "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=400&q=80"
    },
    {
      "id": "p20",
      "name": "Adjustable Dumbbells",
      "description": "Space-saving dumbbell set.",
      "price": 4500.00,
      "category": "Fitness",
      "tags": ["gym", "workout", "weights", "exercise"],
      "stock": 10,
      "image": "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80"
    }
];

// 1. Get all products
app.get('/api/products', (req, res) => {
  console.log("Products API hit");
  try {
     res.json(PRODUCTS);
  } catch (err) {
     res.status(500).json({ error: "Failed to send products" });
  }
});

// --- Auth Endpoints ---
app.post('/api/signup', (req, res) => {
  console.log("Incoming request (signup):", req.body);
  const { name, email, phone, password, role } = req.body;
  if (!name || !email || !password || !phone) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const data = readData();
  if (data.users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already exists' });
  }
  const newUser = { id: `u_${Date.now()}`, name, email, phone, password, role: role || 'user', budget: 5000, history: [] };
  data.users.push(newUser);
  writeData(data);
  // Do not send password back
  const { password: pwd, ...userWithoutPassword } = newUser;
  res.json({ success: true, user: userWithoutPassword });
});

app.post('/api/login', (req, res) => {
  console.log("Incoming request (login):", req.body);
  const { email, password } = req.body;
  const data = readData();
  const user = data.users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }
  const { password: pwd, ...userWithoutPassword } = user;
  res.json({ success: true, user: userWithoutPassword });
});

// --- User Endpoints ---
app.get('/api/user/dashboard/:email', (req, res) => {
  const data = readData();
  const email = req.params.email;
  const userOrders = data.orders.filter(o => o.customer && o.customer.email === email);
  
  // mock recommendations or favorites based on past orders
  const favoriteItems = [];
  if (userOrders.length > 0) {
     const allItemIds = userOrders.flatMap(o => o.items.map(i => i.id));
     const topId = allItemIds[0]; // simplistic top logic
     if (topId) {
        const product = data.products.find(p => p.id === topId);
        if (product) favoriteItems.push(product);
     }
  }

  res.json({ orders: userOrders, favorites: favoriteItems });
});

// 2. Chatbot API (Smart NLP with Synonyms)
app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: 'Message is required' });

  const query = message.toLowerCase().trim();
  const data = readData();

  // Keyword extraction: remove common stop words for better partial match
  const stopWords = ["show", "me", "some", "i", "want", "to", "buy", "looking", "for", "a", "an", "the"];
  const queryTokens = query.split(' ').filter(word => !stopWords.includes(word) && word.length > 2);
  let searchTokens = [...queryTokens];

  // Expand searchTokens using synonyms
  for (const token of queryTokens) {
    for (const [key, aliases] of Object.entries(synonymDict)) {
      if (aliases.includes(token) || token === key) {
        searchTokens.push(key, ...aliases);
      }
      // handle two word combinations e.g. cool drinks
      if (query.includes("cool drink") || query.includes("cool drinks")) searchTokens.push("beverages");
      if (query.includes("ear phone")) searchTokens.push("headphones");
    }
  }

  // fuzzy match logic
  let matchedProducts = [];

  // if "budget" or "cheap" requested, return affordable items
  if (query.includes("budget") || query.includes("cheap") || query.includes("affordable")) {
      const cheapProducts = [...data.products].sort((a,b) => a.price - b.price).slice(0, 3);
      return res.json({ reply: "Here are some of our most affordable options:", products: cheapProducts });
  }

  // Standard token based matching
  matchedProducts = PRODUCTS.filter(p => {
    const textCorpus = [p.name, p.category, ...p.tags].map(s => s.toLowerCase());
    return searchTokens.some(token => 
      textCorpus.some(corpusItem => corpusItem.includes(token))
    );
  });

  if (matchedProducts.length > 0) {
    // Unique list up to 4 items
    matchedProducts = [...new Set(matchedProducts)].slice(0, 4);
    res.json({ reply: `I found some great options for you based on "${message}":`, products: matchedProducts });
  } else {
    // Fallback: Return distinct categories to help
    const categories = [...new Set(PRODUCTS.map(p => p.category))].join(", ");
    res.json({ 
      reply: `I couldn't find exactly what you're looking for, but you can browse our top categories: ${categories}. Or try asking for "snacks", "drinks", or "gadgets".`, 
      products: [] 
    });
  }
});

// 3. Recommendations API (Frequently bought together)
app.get('/api/recommendations', (req, res) => {
  const data = readData();
  const cartIds = req.query.cartIds ? req.query.cartIds.split(',') : [];
  
  let recommended = [];
  
  if (cartIds.length > 0) {
     const inCartProducts = PRODUCTS.filter(p => cartIds.includes(p.id));
     const categories = inCartProducts.map(p => p.category);
     recommended = PRODUCTS.filter(p => !cartIds.includes(p.id) && categories.includes(p.category));
  }
  
  if (recommended.length === 0) {
    recommended = [...PRODUCTS].sort(() => 0.5 - Math.random()).slice(0, 4);
  } else {
    recommended = recommended.slice(0,4);
  }

  res.json(recommended);
});

// 4. Checkout API
app.post('/api/checkout', (req, res) => {
  const { cartItems, totalAmount, userDetails } = req.body;
  const data = readData();

  if (!cartItems || cartItems.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }

  if (!userDetails || !userDetails.name || !userDetails.phone) {
     return res.status(400).json({ error: 'Missing user details' });
  }

  let stockErrors = [];
  cartItems.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (product) {
      if (product.stock >= item.quantity) {
        product.stock -= item.quantity;
      } else {
        stockErrors.push(`Not enough stock for ${product.name}`);
      }
    }
  });

  if (stockErrors.length > 0) {
    return res.status(400).json({ errors: stockErrors });
  }

  const newOrder = {
    id: `ord_${Date.now()}`,
    items: cartItems,
    total: totalAmount,
    customer: userDetails, // SAVE DETAILS
    timestamp: new Date().toISOString()
  };

  data.orders.push(newOrder);
  writeData(data);

  res.json({ success: true, orderId: newOrder.id });
});

// 5. Admin Analytics Dashboard API
app.get('/api/admin/dashboard', (req, res) => {
  const data = readData();
  
  const totalRevenue = data.orders.reduce((sum, ord) => sum + ord.total, 0);
  const totalOrders = data.orders.length;
  const lowStockProducts = PRODUCTS.filter(p => p.stock < 20);

  const salesByCategory = {};
  data.orders.forEach(order => {
     order.items.forEach(item => {
        const product = PRODUCTS.find(p => p.id === item.id);
        if (product) {
           salesByCategory[product.category] = (salesByCategory[product.category] || 0) + (item.quantity * product.price);
        }
     });
  });

  // Most recent 5 orders
  const recentOrders = [...data.orders].sort((a,b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 5);

  const revenueHistory = [
    { name: 'Mon', revenue: 1500 },
    { name: 'Tue', revenue: 2300 },
    { name: 'Wed', revenue: 1800 },
    { name: 'Thu', revenue: 2900 },
    { name: 'Fri', revenue: 3500 },
    { name: 'Sat', revenue: 4100 },
    { name: 'Sun', revenue: totalRevenue > 0 ? totalRevenue : 1000 }, 
  ];

  res.json({
    totalRevenue,
    totalOrders,
    lowStock: lowStockProducts,
    revenueHistory,
    salesByCategory: Object.keys(salesByCategory).map(key => ({ name: key, value: salesByCategory[key] })),
    recentOrders
  });
});

app.listen(PORT, () => {
  console.log(`SmartCart Backend running on http://localhost:${PORT}`);
});
