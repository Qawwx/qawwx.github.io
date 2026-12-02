const PRODUCTS = [
  // --- PHONES ---
  {
    id: 1, name: "Apple iPhone 17 Pro Max 256GB", category: "phone", price: "AED 5,098", oldPrice: "AED 5,999", rating: 4.9, badge: "Hot", deal: true, asin: "B0FQFHZF6L",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80",
    description: "The most advanced iPhone ever. Featuring the A19 Pro chip and best battery life.",
    features: ["6.9-inch ProMotion display", "A19 Pro chip", "Best battery life", "Pro Fusion Camera"],
    pros: ["Excellent build quality", "Top-tier performance", "Best iPhone battery"],
    cons: ["Very expensive", "Heavy"]
  },
  {
    id: 2, name: "Samsung Galaxy S26 Ultra 256GB", category: "phone", price: "AED 4,051", oldPrice: "AED 5,398", rating: 4.8, badge: "AI Phone", deal: true, asin: "B0GYRKS878",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80",
    description: "The ultimate Android flagship with a massive 200MP camera and built-in S Pen.",
    features: ["6.9-inch Privacy Display", "Snapdragon 8 Elite", "200MP camera", "Built-in S Pen"],
    pros: ["Best screen on a phone", "Incredible zoom", "Useful S Pen"],
    cons: ["Very expensive", "Heavy"]
  },
  {
    id: 3, name: "Samsung Galaxy A16 5G 256GB", category: "phone", price: "AED 680", oldPrice: "AED 799", rating: 3.6, badge: "Budget 5G", deal: false, asin: "B0DP3G6X5L",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351cb31b?auto=format&fit=crop&w=600&q=80",
    description: "A great budget 5G phone with a Super AMOLED display and 6 years of updates.",
    features: ["6.7-inch Super AMOLED", "50MP Triple Camera", "6 Years Updates", "5000mAh battery"],
    pros: ["Great budget 5G", "Long software support", "Good display"],
    cons: ["Average performance", "Plastic build"]
  },
  {
    id: 4, name: "Google Pixel 11 Pro", category: "phone", price: "AED 3,899", oldPrice: "AED 4,299", rating: 4.8, badge: "AI Camera", deal: true, asin: "B0CGTDQ2XH",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
    description: "Google's AI-powered flagship with Magic Capture and Magic Cue features.",
    features: ["50MP main sensor", "Magic Capture", "Magic Cue AI", "19 hours battery"],
    pros: ["Best AI photo tools", "Clean Android", "Great camera"],
    cons: ["Tensor chip can run hot", "Slow charging"]
  },
  {
    id: 5, name: "Xiaomi 18 Pro Max", category: "phone", price: "AED 3,499", oldPrice: "AED 3,899", rating: 4.7, badge: "Flagship", deal: false, asin: "B0GYRKS878",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80",
    description: "Xiaomi's latest flagship with a 2.9-inch rear AMOLED display.",
    features: ["6.9-inch AMOLED", "Snapdragon 8 Elite", "Dual 200MP cameras", "7050mAh battery"],
    pros: ["Unique rear display", "Massive battery", "Great cameras"],
    cons: ["Heavy", "Software can be buggy"]
  },
  {
    id: 6, name: "Apple iPhone 18 Pro Max 256GB", category: "phone", price: "AED 5,499", oldPrice: "AED 5,999", rating: 4.9, badge: "New", deal: true, asin: "B0FQFHZF6L",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=600&q=80",
    description: "The mature Apple flagship with refined cameras and all-day battery life.",
    features: ["6.9-inch ProMotion", "A20 Pro chip", "Advanced cameras", "Touch ID"],
    pros: ["Incredible performance", "Excellent cameras", "Premium build"],
    cons: ["Very expensive", "Heavy"]
  },

  // --- LAPTOPS ---
  {
    id: 7, name: "Apple MacBook Air 13 (M5, 2026)", category: "laptop", price: "AED 4,799", oldPrice: "AED 5,299", rating: 4.8, badge: "New Chip", deal: false, asin: "B0D5LQ1Z8X",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
    description: "The 2026 MacBook Air with the new M5 chip delivers incredible performance.",
    features: ["Apple M5 chip", "13.6-inch Liquid Retina", "18 hours battery", "Fanless design"],
    pros: ["Outstanding performance", "Silent operation", "Best battery"],
    cons: ["Limited base RAM", "Expensive upgrades"]
  },
  {
    id: 8, name: "Dell XPS 14 (2026)", category: "laptop", price: "AED 6,299", oldPrice: "AED 6,999", rating: 4.7, badge: "Editor's Choice", deal: false, asin: "B0CXYZ1234",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80",
    description: "The best ultraportable laptop tested in 2026 with a stunning OLED display.",
    features: ["Intel Core Ultra X7", "14-inch OLED", "21-hour battery", "Premium build"],
    pros: ["Premium build", "Excellent battery", "Beautiful screen"],
    cons: ["Very expensive", "Not for budget"]
  },
  {
    id: 9, name: "Lenovo ThinkPad E16 Business", category: "laptop", price: "AED 3,050", oldPrice: "AED 3,500", rating: 5.0, badge: "Business", deal: true, asin: "B0D5LQ1Z8X",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
    description: "Reliable, fast, and secure. The perfect laptop for professionals.",
    features: ["16-inch FHD+", "Intel Core i7", "40GB RAM", "1TB SSD"],
    pros: ["Excellent keyboard", "Very reliable", "Great productivity"],
    cons: ["Not for gaming", "Bulky"]
  },
  {
    id: 10, name: "HP OmniBook Ultra 14", category: "laptop", price: "AED 4,299", oldPrice: "AED 4,899", rating: 4.8, badge: "Best Overall", deal: false, asin: "B0C5J8K2L9",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80",
    description: "CNET's favorite laptop of 2026. Exceptional battery life.",
    features: ["14-inch 3K OLED", "Intel Core Ultra", "35-hour battery", "AI features"],
    pros: ["Incredible battery", "Beautiful OLED", "Fast"],
    cons: ["Expensive", "Limited availability"]
  },
  {
    id: 11, name: "Asus Zenbook A16", category: "laptop", price: "AED 5,999", oldPrice: "AED 6,499", rating: 4.7, badge: "AI PC", deal: false, asin: "B0D2G5H8J1",
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80",
    description: "A 16-inch thin-and-light laptop with leading AI performance.",
    features: ["16-inch 3K OLED", "Snapdragon X2 Elite", "64GB RAM", "2TB SSD"],
    pros: ["Incredible performance", "Large screen", "Thin and light"],
    cons: ["Very expensive", "Overkill"]
  },
  {
    id: 12, name: "Apple MacBook Neo", category: "laptop", price: "AED 2,199", oldPrice: "AED 2,499", rating: 4.7, badge: "Budget Mac", deal: true, asin: "B0D5LQ1Z8X",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
    description: "The cheapest MacBook ever made. Perfect for students.",
    features: ["13-inch Retina", "A18 Pro chip", "Touch ID", "13+ hours battery"],
    pros: ["Affordable Mac", "Colorful design", "Great for students"],
    cons: ["Not for heavy work", "Limited RAM"]
  },

  // --- AUDIO ---
  {
    id: 13, name: "Sony WH-1000XM6 Headphones", category: "audio", price: "AED 1,117", oldPrice: "AED 1,699", rating: 4.4, badge: "Best ANC", deal: true, asin: "B0F3PQHWTZ",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80",
    description: "Industry-leading noise cancellation with the new HD NC Processor QN3.",
    features: ["HD NC Processor", "12 microphones", "Adaptive NC", "30-hour battery"],
    pros: ["Best noise cancellation", "Excellent sound", "Comfortable"],
    cons: ["Expensive", "Average battery"]
  },
  {
    id: 14, name: "Apple AirPods Pro 3", category: "audio", price: "AED 899", oldPrice: "AED 1,099", rating: 4.8, badge: "Top Earbuds", deal: true, asin: "B0BDHWDR12",
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=600&q=80",
    description: "The best wireless earbuds for Apple users with a heart rate monitor.",
    features: ["H2 chip", "Heart rate monitor", "IP57 water", "Live Translation"],
    pros: ["Excellent ANC", "Health tracking", "Apple integration"],
    cons: ["Limited on Android", "Premium price"]
  },
  {
    id: 15, name: "Sennheiser Momentum 5", category: "audio", price: "AED 1,499", oldPrice: "AED 1,799", rating: 4.8, badge: "Audiophile", deal: true, asin: "B0C9NDT5L7",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    description: "Audiophile-grade headphones with Dolby Atmos and 57 hours battery.",
    features: ["57-hour battery", "Dolby Atmos", "User-repairable", "Custom EQ"],
    pros: ["Incredible sound", "Massive battery", "Repairable"],
    cons: ["Bulky", "Premium price"]
  },
  {
    id: 16, name: "Sony WF-1000XM6 Earbuds", category: "audio", price: "AED 1,099", oldPrice: "AED 1,299", rating: 4.8, badge: "Best Android", deal: true, asin: "B0F3PQHWTZ",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
    description: "The best earbuds for Android users with exceptional ANC.",
    features: ["HD NC Processor", "8-hour ANC", "Fast Pair", "Auracast"],
    pros: ["Excellent ANC", "Great sound", "Android-friendly"],
    cons: ["Not ideal for iOS", "Expensive"]
  },
  {
    id: 17, name: "Bowers & Wilkins PX8 S2", category: "audio", price: "AED 2,199", oldPrice: "AED 2,499", rating: 4.8, badge: "Premium", deal: false, asin: "B09Y2MYL5C",
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=600&q=80",
    description: "Premium over-ear headphones with best-in-class sound.",
    features: ["30-hour battery", "Premium ANC", "Multipoint", "Luxury materials"],
    pros: ["Best sound", "Gorgeous design", "Comfortable"],
    cons: ["Very expensive", "ANC not best"]
  },
  {
    id: 18, name: "Anker Soundcore Space 2", category: "audio", price: "AED 479", oldPrice: "AED 599", rating: 4.6, badge: "Budget ANC", deal: true, asin: "B0C9NDT5L7",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
    description: "Excellent midrange noise-canceling headphones with 50-hour battery.",
    features: ["50-hour battery", "Adaptive ANC", "Voice controls", "Comfortable"],
    pros: ["Great value", "Long battery", "Good ANC"],
    cons: ["Average build", "Not premium"]
  },
  {
    id: 19, name: "Google Pixel Buds Pro 2", category: "audio", price: "AED 799", oldPrice: "AED 949", rating: 4.7, badge: "Android Pick", deal: true, asin: "B0BDHWDR12",
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=600&q=80",
    description: "The best premium earbuds for Android users with Gemini integration.",
    features: ["Tensor chip", "Gemini", "IP54 water", "12-hour battery"],
    pros: ["Great for Android", "Excellent ANC", "Comfortable"],
    cons: ["Limited on iOS", "Average battery"]
  },

  // --- SSD & STORAGE ---
  {
    id: 20, name: "Samsung 990 Pro 1TB NVMe SSD", category: "ssd", price: "AED 890", oldPrice: "AED 997", rating: 4.8, badge: "Best Seller", deal: true, asin: "B0BHJF2VRN",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80",
    description: "Experience blazing fast speeds with the Samsung 990 Pro.",
    features: ["PCIe 4.0", "7,450 MB/s read", "Samsung controller", "5-year warranty"],
    pros: ["Extremely fast", "Great for gaming", "Reliable"],
    cons: ["Premium price", "Runs hot"]
  },
  {
    id: 21, name: "WD Black SN850X 1TB Gaming SSD", category: "ssd", price: "AED 339", oldPrice: "AED 450", rating: 4.8, badge: "Gaming Pick", deal: true, asin: "B0B7CKVCCV",
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=600&q=80",
    description: "The ultimate gaming SSD for PC or PS5.",
    features: ["PCIe Gen4", "7,300 MB/s read", "Game Mode 2.0", "PS5 compatible"],
    pros: ["Elite gaming", "Great for PS5", "Reliable"],
    cons: ["Needs heatsink", "Premium price"]
  },
  {
    id: 22, name: "Samsung 9100 PRO 2TB PCIe 5.0 SSD", category: "ssd", price: "AED 1,299", oldPrice: "AED 1,499", rating: 4.9, badge: "Flagship", deal: true, asin: "B0BHJJ9Y77",
    image: "https://images.unsplash.com/photo-1601737487795-dab272f52420?auto=format&fit=crop&w=600&q=80",
    description: "Samsung's latest flagship SSD with 14,800 MB/s reads.",
    features: ["PCIe 5.0", "14,800 MB/s", "Thermal Guard", "5-year warranty"],
    pros: ["Top-tier performance", "Great thermals", "Reliable"],
    cons: ["Very expensive", "Needs PCIe 5.0"]
  },
  {
    id: 23, name: "WD_BLACK SN8100 2TB SSD", category: "ssd", price: "AED 1,099", oldPrice: "AED 1,299", rating: 4.8, badge: "Low Heat", deal: false, asin: "B0B7CKVCCV",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80",
    description: "WD's flagship PCIe 5.0 SSD with excellent efficiency.",
    features: ["PCIe 5.0", "14,900 MB/s", "Low heat", "5-year warranty"],
    pros: ["Fast and efficient", "Good for ITX", "Reliable"],
    cons: ["Needs heatsink", "Expensive"]
  },
  {
    id: 24, name: "Crucial T705 2TB PCIe 5.0 SSD", category: "ssd", price: "AED 899", oldPrice: "AED 1,099", rating: 4.8, badge: "Value", deal: true, asin: "B0B25LQQPC",
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=600&q=80",
    description: "One of the best-performing PCIe 5.0 SSDs, now priced lower.",
    features: ["PCIe 5.0", "14,500 MB/s", "AES 256-bit", "5-year warranty"],
    pros: ["Great performance", "Good value", "Reliable"],
    cons: ["Needs heatsink", "Runs hot"]
  },
  {
    id: 25, name: "Samsung 990 EVO Plus 4TB SSD", category: "ssd", price: "AED 1,499", oldPrice: "AED 1,799", rating: 4.8, badge: "Massive", deal: false, asin: "B0B7CMZ3QH",
    image: "https://images.unsplash.com/photo-1601737487795-dab272f52420?auto=format&fit=crop&w=600&q=80",
    description: "Massive 4TB capacity for gamers who need space.",
    features: ["4TB capacity", "7,250 MB/s", "PCIe 4.0/5.0", "5-year warranty"],
    pros: ["Huge capacity", "Fast enough", "Reliable"],
    cons: ["No DRAM", "Expensive"]
  },
  {
    id: 26, name: "Samsung T7 Shield 1TB Portable SSD", category: "ssd", price: "AED 329", oldPrice: "AED 449", rating: 4.8, badge: "Rugged", deal: true, asin: "B09VLHTQZ7",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80",
    description: "A durable, fast, and portable SSD that survives drops.",
    features: ["IP65 rated", "1050 MB/s", "Rubberized", "AES 256-bit"],
    pros: ["Very durable", "Fast", "Good software"],
    cons: ["Bulky", "Gets warm"]
  },
  {
    id: 27, name: "SanDisk Extreme PRO 128GB SDXC", category: "ssd", price: "AED 149", oldPrice: "AED 199", rating: 4.8, badge: "Essential", deal: true, asin: "B08GY9NYRM",
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=600&q=80",
    description: "The gold standard for photographers with fast speeds.",
    features: ["200MB/s read", "UHS-I V30", "Shock proof", "4K/8K ready"],
    pros: ["Very reliable", "Fast", "Perfect for 4K"],
    cons: ["Needs good reader"]
  },

  // --- ACCESSORIES & GAMING ---
  {
    id: 28, name: "Anker 737 Power Bank 24,000mAh", category: "accessories", price: "AED 269", oldPrice: "AED 399", rating: 4.6, badge: "Powerhouse", deal: true, asin: "B09VPHVT2Z",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80",
    description: "A massive power bank capable of charging laptops.",
    features: ["24,000mAh", "140W output", "3 ports", "Smart display"],
    pros: ["Charges laptops", "Very fast", "Clear display"],
    cons: ["Heavy", "Slow recharge"]
  },
  {
    id: 29, name: "Anker PowerCore 20K 87W", category: "accessories", price: "AED 169", oldPrice: "AED 249", rating: 4.5, badge: "Value", deal: true, asin: "B0B5J8K2L9",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80",
    description: "Slim, compact, and powerful with built-in cable.",
    features: ["20,000mAh", "87W output", "Built-in cable", "Compact"],
    pros: ["Great value", "Convenient", "Fast"],
    cons: ["Not as powerful", "Average build"]
  },
  {
    id: 30, name: "Logitech MX Master 3S Mouse", category: "accessories", price: "AED 329", oldPrice: "AED 399", rating: 4.9, badge: "Pro Pick", deal: true, asin: "B09HM94VDS",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80",
    description: "The ultimate mouse for creators and professionals.",
    features: ["8K DPI", "Quiet clicks", "MagSpeed", "USB-C"],
    pros: ["Perfect shape", "Magic scroll", "Works on glass"],
    cons: ["Heavy for gaming", "Expensive"]
  },
  {
    id: 31, name: "LG UltraGear 27\" OLED Monitor", category: "accessories", price: "AED 3,499", oldPrice: "AED 3,999", rating: 4.8, badge: "Gaming", deal: false, asin: "B0B7CKVCCV",
    image: "https://images.unsplash.com/photo-1527443195645-1133f7f28990?auto=format&fit=crop&w=600&q=80",
    description: "Dominate games with a 240Hz OLED panel and 0.03ms response.",
    features: ["27-inch OLED", "240Hz", "0.03ms", "HDR400"],
    pros: ["Unbelievable colors", "Zero blur", "Gorgeous"],
    cons: ["Very expensive", "Burn-in risk"]
  },
  {
    id: 32, name: "PlayStation 5 Pro 2TB", category: "accessories", price: "AED 2,899", oldPrice: "AED 3,199", rating: 4.9, badge: "Hot", deal: true, asin: "B0FQFHZF6L",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80",
    description: "The most powerful PlayStation ever. Features 8K gaming.",
    features: ["2TB SSD", "Ray Tracing", "8K Output", "DualSense"],
    pros: ["Incredible 4K 60fps", "Massive storage", "Smooth"],
    cons: ["Expensive", "Needs good TV"]
  },
  {
    id: 33, name: "Keychron K2 Mechanical Keyboard", category: "accessories", price: "AED 349", oldPrice: "AED 450", rating: 4.7, badge: "Pro Pick", deal: false, asin: "B08H2L5K9P",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80",
    description: "A compact 75% mechanical keyboard with aluminum frame.",
    features: ["75% Layout", "Bluetooth 5.1", "Hot-swappable", "Mac/Win"],
    pros: ["Excellent typing", "Premium look", "Great battery"],
    cons: ["Bulky", "No wrist rest"]
  },
  {
    id: 34, name: "DJI Osmo Pocket 3 Creator Combo", category: "accessories", price: "AED 2,799", oldPrice: "AED 3,199", rating: 4.9, badge: "Vlogger", deal: false, asin: "B0C9NDT5L7",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80",
    description: "A pocket-sized 4K gimbal camera for vloggers.",
    features: ["1-inch CMOS", "3-axis Gimbal", "4K/120fps", "2-inch Screen"],
    pros: ["Incredible video", "Portable", "Great stabilization"],
    cons: ["Fragile gimbal", "Expensive"]
  },
  {
    id: 35, name: "GoPro HERO13 Black", category: "accessories", price: "AED 1,799", oldPrice: "AED 2,099", rating: 4.7, badge: "Action Cam", deal: false, asin: "B0B7CKVCCV",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80",
    description: "The ultimate action camera with 5.3K video.",
    features: ["5.3K60", "HyperSmooth", "Waterproof", "Lens Mods"],
    pros: ["Superb video", "Best stabilization", "Rugged"],
    cons: ["Short battery", "Expensive mods"]
  },
  {
    id: 36, name: "Apple Watch Ultra 3", category: "accessories", price: "AED 3,199", oldPrice: "AED 3,499", rating: 4.9, badge: "Ultimate", deal: true, asin: "B0CHX3QBCH",
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=600&q=80",
    description: "The most rugged Apple Watch with 36-hour battery.",
    features: ["Titanium", "36-hour battery", "Dual GPS", "100m water"],
    pros: ["Bright display", "Great battery", "Rugged"],
    cons: ["Very expensive", "Bulky"]
  },
  {
    id: 37, name: "Samsung Galaxy Watch 9", category: "accessories", price: "AED 1,099", oldPrice: "AED 1,299", rating: 4.7, badge: "Android", deal: false, asin: "B0C7K6N8P3",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80",
    description: "Samsung's best smartwatch with advanced health tracking.",
    features: ["AMOLED", "Health tracking", "40-hour battery", "Wear OS"],
    pros: ["Great for Android", "Bright", "Comprehensive"],
    cons: ["Average battery", "Samsung needed"]
  },
  {
    id: 38, name: "Google Pixel Watch 5", category: "accessories", price: "AED 1,399", oldPrice: "AED 1,599", rating: 4.6, badge: "Health", deal: true, asin: "B0C7K6N8P3",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80",
    description: "Google's smartwatch with advanced health alerts.",
    features: ["Actua display", "40-hour battery", "Health alerts", "Google integration"],
    pros: ["Unique health", "Clean design", "Pixel integration"],
    cons: ["Bubbly design", "Android only"]
  },
  {
    id: 39, name: "Apple Watch Series 12", category: "accessories", price: "AED 1,699", oldPrice: "AED 1,999", rating: 4.9, badge: "Best Watch", deal: true, asin: "B0CHX3QBCH",
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=600&q=80",
    description: "Apple's latest smartwatch with tougher Ceramic Shield.",
    features: ["Ceramic Shield", "2-day battery", "Sleep apnea", "Siri AI"],
    pros: ["Best smartwatch", "Durable", "Health tracking"],
    cons: ["Expensive", "iPhone only"]
  },
  {
    id: 40, name: "Oura Ring 5", category: "accessories", price: "AED 1,899", oldPrice: "AED 2,199", rating: 4.7, badge: "Discreet", deal: false, asin: "B09VPHVT2Z",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80",
    description: "The best sleep and recovery tracker in a ring.",
    features: ["Sleep tracking", "Recovery", "Heart rate", "7-day battery"],
    pros: ["Discreet", "Excellent sleep", "Long battery"],
    cons: ["Subscription", "Expensive"]
  }
];