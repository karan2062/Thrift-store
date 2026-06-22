const imageModules = import.meta.glob("../assets/cat/**/*.{jpg,jpeg,png,JPG}", {
  eager: true,
  import: "default",
});

const getImage = (folder, filename) => {
  const folderLower = folder.toLowerCase();
  const filenameLower = filename.toLowerCase();
  const key = Object.keys(imageModules).find((path) => {
    const normalized = path.replace(/\\/g, "/").toLowerCase();
    return (
      normalized.includes(`/cat/${folderLower}/`) &&
      normalized.endsWith(filenameLower)
    );
  });
  return key ? imageModules[key] : "";
};

const createProduct = (
  folder,
  filename,
  title,
  description,
  price,
  rating,
  discount,
  id
) => ({
  id,
  title,
  description,
  price,
  rating,
  discount,
  thumbnail: getImage(folder, filename),
});

export const shopCategories = [
  {
    id: "laptop",
    title: "Laptops & Computers",
    products: [
      createProduct("laptop", "Asus Expertbook.jpg", "Asus Expertbook B9", "Lightweight business laptop with all-day battery.", 899, 4.6, 18, "lap-1"),
      createProduct("laptop", "Asus Rog strix g16.jpg", "Asus ROG Strix G16", "High-performance gaming laptop with RTX graphics.", 1499, 4.8, 22, "lap-2"),
      createProduct("laptop", "asus v16 (v3607).jpg", "Asus V16 (V3607)", "Slim everyday laptop for work and entertainment.", 749, 4.4, 15, "lap-3"),
      createProduct("laptop", "Asus vivobook 15.jpg", "Asus Vivobook 15", "Affordable 15-inch notebook for students.", 599, 4.3, 12, "lap-4"),
      createProduct("laptop", "legion 5.jpg", "Lenovo Legion 5", "Popular mid-range gaming laptop with fast refresh display.", 1099, 4.7, 20, "lap-5"),
      createProduct("laptop", "legion 7.jpg", "Lenovo Legion 7", "Premium gaming rig with powerful cooling system.", 1799, 4.9, 25, "lap-6"),
      createProduct("laptop", "legion 7ti.jpg", "Lenovo Legion 7 Ti", "Top-tier gaming laptop for serious gamers.", 2199, 4.9, 28, "lap-7"),
      createProduct("laptop", "macbook m4.jpg", "Apple MacBook M4", "Apple silicon power in a sleek portable design.", 1299, 4.8, 10, "lap-8"),
      createProduct("laptop", "macbookm5.jpg", "Apple MacBook M5", "Next-gen MacBook with blazing-fast M5 chip.", 1599, 4.9, 12, "lap-9"),
      createProduct("laptop", "macbookneo.jpg", "Apple MacBook Neo", "Entry-level MacBook perfect for everyday tasks.", 999, 4.5, 15, "lap-10"),
    ],
  },
  {
    id: "mobile",
    title: "Mobile Phones",
    products: [
      createProduct("mobile", "25 ultra.jpg", "Samsung Galaxy S25 Ultra", "Flagship camera phone with S Pen support.", 1199, 4.8, 20, "mob-1"),
      createProduct("mobile", "huwai nova 4.jpg", "Huawei Nova 4", "Stylish mid-range phone with great display.", 399, 4.2, 25, "mob-2"),
      createProduct("mobile", "infinx gt 30 pro.jpg", "Infinix GT 30 Pro", "Budget gaming phone with smooth performance.", 349, 4.3, 18, "mob-3"),
      createProduct("mobile", "iphone 17.jpg", "Apple iPhone 17", "Latest iPhone with advanced camera and iOS.", 999, 4.9, 8, "mob-4"),
      createProduct("mobile", "iqoo 15.jpg", "iQOO 15", "Performance-focused phone built for speed.", 649, 4.6, 22, "mob-5"),
      createProduct("mobile", "oneplus 15.jpg", "OnePlus 15", "Fast charging flagship with clean OxygenOS.", 799, 4.7, 15, "mob-6"),
      createProduct("mobile", "onepluse nord ce 3 5g.jpg", "OnePlus Nord CE 3 5G", "Affordable 5G phone with solid specs.", 299, 4.4, 30, "mob-7"),
      createProduct("mobile", "readmi note 15 4g.jpg", "Redmi Note 15 4G", "Value-packed phone with long battery life.", 249, 4.3, 28, "mob-8"),
      createProduct("mobile", "realme gt8pro.jpg", "Realme GT 8 Pro", "Sleek design with powerful Snapdragon chip.", 549, 4.5, 20, "mob-9"),
      createProduct("mobile", "vivo x200.jpg", "Vivo X200", "Camera-centric phone with portrait modes.", 699, 4.6, 18, "mob-10"),
    ],
  },
  {
    id: "gadget",
    title: "Gadgets & Gaming",
    products: [
      createProduct("Gadget", "Airpod max.jpg", "Apple AirPods Max", "Premium over-ear headphones with spatial audio.", 549, 4.7, 15, "gad-1"),
      createProduct("Gadget", "AirPods pro3.jpg", "Apple AirPods Pro 3", "Active noise cancellation in a compact fit.", 249, 4.8, 12, "gad-2"),
      createProduct("Gadget", "fantech Atom87.jpg", "Fantech Atom87 Keyboard", "Mechanical keyboard for gaming and typing.", 79, 4.4, 20, "gad-3"),
      createProduct("Gadget", "Led hexagon lights.jpg", "LED Hexagon Lights", "Modular wall lights for room ambiance.", 89, 4.5, 25, "gad-4"),
      createProduct("Gadget", "maxpower II.jpg", "MaxPower II Speaker", "Portable Bluetooth speaker with deep bass.", 129, 4.3, 18, "gad-5"),
      createProduct("Gadget", "Phantom II.jpg", "Devialet Phantom II", "High-end wireless speaker with rich sound.", 899, 4.9, 10, "gad-6"),
      createProduct("Gadget", "Portal hq55.jpg", "Portal HQ55 Monitor", "Smart display for video calls and streaming.", 199, 4.4, 22, "gad-7"),
      createProduct("Gadget", "ps5.jpg", "PlayStation 5 Console", "Next-gen gaming console with 4K graphics.", 499, 4.9, 8, "gad-8"),
      createProduct("Gadget", "sy-c5 cooling stand.jpg", "SY-C5 Cooling Stand", "Laptop cooler to reduce heat during gaming.", 45, 4.2, 30, "gad-9"),
      createProduct("Gadget", "Xbox wireless controller.jpg", "Xbox Wireless Controller", "Ergonomic controller for PC and Xbox.", 59, 4.6, 15, "gad-10"),
    ],
  },
  {
    id: "beauty",
    title: "Beauty & Personal Care",
    products: [
      createProduct("beauty", "aaua.jpg", "AAUA Glow Serum", "Vitamin-rich serum for radiant, even skin.", 29, 4.3, 20, "bea-1"),
      createProduct("beauty", "colisin keratin mail hair treatement.jpg", "Colisin Keratin Hair Treatment", "Repairs damaged hair and adds smooth shine.", 24, 4.5, 25, "bea-2"),
      createProduct("beauty", "loreal paris elvive extraordinary oil.jpg", "L'Oreal Elvive Extraordinary Oil", "Nourishing hair oil for dry, frizzy hair.", 18, 4.6, 15, "bea-3"),
      createProduct("beauty", "Loreal paris hyaluron moisture.jpg", "L'Oreal Hyaluron Moisture", "Hydrating shampoo for soft, bouncy hair.", 22, 4.4, 18, "bea-4"),
      createProduct("beauty", "PONDS dry skin  hydrating.jpg", "POND'S Dry Skin Hydrating Cream", "Daily moisturizer for dry and sensitive skin.", 12, 4.2, 22, "bea-5"),
      createProduct("beauty", "victoria's secret bare vanilla perfume.jpg", "Victoria's Secret Bare Vanilla", "Warm vanilla fragrance with a soft, cozy scent.", 65, 4.8, 12, "bea-6"),
    ],
  },
];

export const allShopProducts = shopCategories.flatMap((category) =>
  category.products.map((product) => ({
    ...product,
    category: category.title,
    categoryId: category.id,
  }))
);
