const db = require("./db");

const products = [
  {
    name: "Ethiopian Yirgacheffe",
    description: "Bright and fruity with notes of blueberry, lemon, and dark chocolate. A classic single-origin from the birthplace of coffee.",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop",
    category: "Single Origin",
    roast_level: "Light",
    origin: "Ethiopia",
    weight: "250g",
  },
  {
    name: "Colombian Supremo",
    description: "Rich, full-bodied with caramel sweetness and a nutty finish. Grown in the highlands of Huila.",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=400&h=400&fit=crop",
    category: "Single Origin",
    roast_level: "Medium",
    origin: "Colombia",
    weight: "250g",
  },
  {
    name: "Sumatra Mandheling",
    description: "Earthy and bold with low acidity, herbal notes, and a syrupy body. A beloved Indonesian classic.",
    price: 17.49,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=400&h=400&fit=crop",
    category: "Single Origin",
    roast_level: "Dark",
    origin: "Indonesia",
    weight: "250g",
  },
  {
    name: "House Blend",
    description: "Our signature blend of Central and South American beans. Smooth, balanced, and perfect for every day.",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=400&h=400&fit=crop",
    category: "Blend",
    roast_level: "Medium",
    origin: "Blend",
    weight: "250g",
  },
  {
    name: "Espresso Roast",
    description: "Bold and intense with dark chocolate and smoky undertones. Crafted for the perfect shot of espresso.",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=400&h=400&fit=crop",
    category: "Blend",
    roast_level: "Dark",
    origin: "Blend",
    weight: "250g",
  },
  {
    name: "Breakfast Blend",
    description: "Light and lively with bright citrus notes and a clean finish. The perfect way to start your morning.",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=400&h=400&fit=crop",
    category: "Blend",
    roast_level: "Light",
    origin: "Blend",
    weight: "250g",
  },
  {
    name: "Guatemalan Antigua",
    description: "Complex and elegant with cocoa, spice, and a hint of smokiness. Grown near volcanic soil.",
    price: 19.49,
    image: "https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=400&h=400&fit=crop",
    category: "Single Origin",
    roast_level: "Medium",
    origin: "Guatemala",
    weight: "250g",
  },
  {
    name: "Kenya AA",
    description: "Wine-like acidity with blackcurrant and grapefruit flavors. One of Africa's finest exports.",
    price: 21.99,
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400&h=400&fit=crop",
    category: "Single Origin",
    roast_level: "Medium",
    origin: "Kenya",
    weight: "250g",
  },
  {
    name: "Decaf Swiss Water",
    description: "All the flavor, none of the caffeine. Smooth and mellow with chocolate and caramel notes.",
    price: 16.49,
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400&h=400&fit=crop",
    category: "Decaf",
    roast_level: "Medium",
    origin: "Blend",
    weight: "250g",
  },
  {
    name: "Cold Brew Blend",
    description: "Specially crafted for cold brewing. Smooth, chocolatey, and low acidity with a sweet finish.",
    price: 15.49,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop",
    category: "Blend",
    roast_level: "Medium-Dark",
    origin: "Blend",
    weight: "250g",
  },
  {
    name: "Brazilian Santos",
    description: "Smooth and nutty with low acidity and sweet chocolate undertones. A crowd-pleasing classic.",
    price: 14.49,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
    category: "Single Origin",
    roast_level: "Medium",
    origin: "Brazil",
    weight: "250g",
  },
  {
    name: "Costa Rican Tarrazu",
    description: "Bright and crisp with honey sweetness and citrus zest. Grown at high altitude in the Tarrazu region.",
    price: 18.49,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=400&fit=crop",
    category: "Single Origin",
    roast_level: "Light-Medium",
    origin: "Costa Rica",
    weight: "250g",
  },
];

const insert = db.prepare(`
  INSERT OR REPLACE INTO products (name, description, price, image, category, roast_level, origin, weight)
  VALUES (@name, @description, @price, @image, @category, @roast_level, @origin, @weight)
`);

const insertMany = db.transaction((items) => {
  for (const item of items) {
    insert.run(item);
  }
});

insertMany(products);
console.log(`Seeded ${products.length} coffee products`);
