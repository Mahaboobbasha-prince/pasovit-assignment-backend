// backend_page/seedProducts.js
require("dotenv").config();
const connectDB = require("./config/db");
const Product = require("./models/Product");

const products = [
  {
    name: "Classic White T-Shirt",
    description: "Soft cotton white t-shirt for everyday wear.",
    price: 499,
    image: "https://picsum.photos/300/400?random=1",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 100
  },
  {
    name: "Blue Denim Jeans",
    description: "Regular fit blue denim jeans.",
    price: 1299,
    image: "https://picsum.photos/300/400?random=2",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 80
  },
  {
    name: "Red Hoodie",
    description: "Warm fleece hoodie with kangaroo pocket.",
    price: 1499,
    image: "https://picsum.photos/300/400?random=3",
    category: "Men",
    sizes: ["M", "L"],
    stock: 60
  },
  {
    name: "Black Formal Shirt",
    description: "Slim fit shirt suitable for office and events.",
    price: 999,
    image: "https://picsum.photos/300/400?random=4",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 90
  },
  {
    name: "Women Floral Dress",
    description: "Knee-length floral printed dress for outings.",
    price: 1599,
    image: "https://picsum.photos/300/400?random=5",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 70
  },
  {
    name: "Women Black Leggings",
    description: "Stretchable black leggings for daily wear.",
    price: 699,
    image: "https://picsum.photos/300/400?random=6",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
    stock: 120
  },
  {
    name: "Women Blue Kurti",
    description: "Printed blue kurti ideal for casual occasions.",
    price: 899,
    image: "https://picsum.photos/300/400?random=7",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 80
  },
  {
    name: "Women Winter Jacket",
    description: "Padded jacket to keep you warm in winter.",
    price: 2199,
    image: "https://picsum.photos/300/400?random=8",
    category: "Women",
    sizes: ["M", "L", "XL"],
    stock: 50
  },
  {
    name: "Kids Yellow T-Shirt",
    description: "Bright yellow t-shirt for kids.",
    price: 399,
    image: "https://picsum.photos/300/400?random=9",
    category: "Kids",
    sizes: ["S", "M"],
    stock: 100
  },
  {
    name: "Kids Blue Shorts",
    description: "Comfortable cotton shorts for kids.",
    price: 349,
    image: "https://picsum.photos/300/400?random=10",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 90
  },
  {
    name: "Kids Hoodie",
    description: "Soft hoodie for kids for chilly days.",
    price: 899,
    image: "https://picsum.photos/300/400?random=11",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 60
  },
  {
    name: "Men Checked Shirt",
    description: "Casual checked shirt for outings.",
    price: 1099,
    image: "https://picsum.photos/300/400?random=12",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 85
  },
  {
    name: "Men Track Pants",
    description: "Comfortable track pants for sports and gym.",
    price: 899,
    image: "https://picsum.photos/300/400?random=13",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 75
  },
  {
    name: "Women Maxi Dress",
    description: "Long printed maxi dress for parties.",
    price: 1899,
    image: "https://picsum.photos/300/400?random=14",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 65
  },
  {
    name: "Women White Shirt",
    description: "Formal white shirt for office and meetings.",
    price: 999,
    image: "https://picsum.photos/300/400?random=15",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
    stock: 90
  },
  {
    name: "Kids Jeans",
    description: "Durable jeans for kids daily use.",
    price: 799,
    image: "https://picsum.photos/300/400?random=16",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 80
  },
  {
    name: "Kids Party Dress",
    description: "Cute party dress for little girls.",
    price: 1299,
    image: "https://picsum.photos/300/400?random=17",
    category: "Kids",
    sizes: ["S", "M"],
    stock: 50
  },
  {
    name: "Men Polo T-Shirt",
    description: "Classic polo t-shirt with collar.",
    price: 799,
    image: "https://picsum.photos/300/400?random=18",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 110
  },
  {
    name: "Women Sports T-Shirt",
    description: "Dry-fit t-shirt for workouts and sports.",
    price: 699,
    image: "https://picsum.photos/300/400?random=19",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 95
  },
  {
    name: "Kids Sweatshirt",
    description: "Warm sweatshirt for kids during winter.",
    price: 799,
    image: "https://picsum.photos/300/400?random=20",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 70
  }
];

const seed = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("✅ Products seeded");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding error:", err.message);
    process.exit(1);
  }
};

seed();
