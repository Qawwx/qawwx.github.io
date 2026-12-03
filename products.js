const PRODUCTS = [
  // --- PHONES (1-6) ---
  {
    id: 1, name: "Apple iPhone 17 Pro Max 256GB", category: "phone", price: "AED 5,098", oldPrice: "AED 5,999", rating: 4.9, badge: "Hot", deal: true, asin: "B0FQFHZF6L",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80",
    description: "The most advanced iPhone ever. Featuring the A19 Pro chip and best battery life.",
    features: ["6.9-inch ProMotion display", "A19 Pro chip", "Best battery life"],
    pros: ["Excellent build", "Top-tier performance"], cons: ["Very expensive"]
  },
  {
    id: 2, name: "Samsung Galaxy S26 Ultra", category: "phone", price: "AED 4,051", oldPrice: "AED 5,398", rating: 4.8, badge: "AI Phone", deal: true, asin: "B0GYRKS878",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80",
    description: "The ultimate Android flagship with a massive 200MP camera.",
    features: ["6.9-inch Display", "Snapdragon 8 Elite", "200MP camera"],
    pros: ["Best screen", "Incredible zoom"], cons: ["Heavy"]
  },
  {
    id: 3, name: "Samsung Galaxy A16 5G", category: "phone", price: "AED 680", oldPrice: "AED 799", rating: 3.6, badge: "Budget 5G", deal: false, asin: "B0DP3G6X5L",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351cb31b?auto=format&fit=crop&w=600&q=80",
    description: "A great budget 5G phone with a Super AMOLED display.",
    features: ["6.7-inch AMOLED", "50MP Camera", "6 Years Updates"],
    pros: ["Budget 5G", "Long support"], cons: ["Average performance"]
  },
  {
    id: 4, name: "Google Pixel 11 Pro", category: "phone", price: "AED 3,899", oldPrice: "AED 4,299", rating: 4.8, badge: "AI Camera", deal: true, asin: "B0CGTDQ2XH",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
    description: "Google's AI-powered flagship with Magic Capture.",
    features: ["50MP sensor", "Magic Capture", "Clean Android"],
    pros: ["Best AI photos", "Great camera"], cons: ["Can run hot"]
  },
  {
    id: 5, name: "Xiaomi 18 Pro Max", category: "phone", price: "AED 3,499", oldPrice: "AED 3,899", rating: 4.7, badge: "Flagship", deal: false, asin: "B0GYRKS878",
    image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=600&q=80",
    description: "Xiaomi's latest flagship with a 2.9-inch rear AMOLED display.",
    features: ["6.9-inch AMOLED", "Snapdragon 8 Elite", "Dual 200MP"],
    pros: ["Unique display", "Great battery"], cons: ["Heavy"]
  },
  {
    id: 6, name: "Apple iPhone 18 Pro Max", category: "phone", price: "AED 5,499", oldPrice: "AED 5,999", rating: 4.9, badge: "New", deal: true, asin: "B0FQFHZF6L",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=600&q=80",
    description: "The mature Apple flagship with refined cameras.",
    features: ["6.9-inch ProMotion", "A20 Pro chip", "Touch ID"],
    pros: ["Incredible performance", "Premium build"], cons: ["Expensive"]
  },

  // --- LAPTOPS (7-12) ---
  {
    id: 7, name: "Apple MacBook Air 13 (M5)", category: "laptop", price: "AED 4,799", oldPrice: "AED 5,299", rating: 4.8, badge: "New Chip", deal: false, asin: "B0D5LQ1Z8X",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
    description: "The 2026 MacBook Air with the new M5 chip.",
    features: ["Apple M5 chip", "13.6-inch Retina", "18 hours battery"],
    pros: ["Silent operation", "Best battery"], cons: ["Limited base RAM"]
  },
  {
    id: 8, name: "Dell XPS 14 (2026)", category: "laptop", price: "AED 6,299", oldPrice: "AED 6,999", rating: 4.7, badge: "Editor's Choice", deal: false, asin: "B0CXYZ1234",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80",
    description: "The best ultraportable laptop with an OLED display.",
    features: ["Core Ultra X7", "14-inch OLED", "21-hour battery"],
    pros: ["Premium build", "Beautiful screen"], cons: ["Very expensive"]
  },
  {
    id: 9, name: "Lenovo ThinkPad E16", category: "laptop", price: "AED 3,050", oldPrice: "AED 3,500", rating: 5.0, badge: "Business", deal: true, asin: "B0D5LQ1Z8X",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
    description: "Reliable and fast. Perfect for professionals.",
    features: ["16-inch FHD+", "Core i7", "40GB RAM"],
    pros: ["Excellent keyboard", "Very reliable"], cons: ["Bulky design"]
  },
  {
    id: 10, name: "HP OmniBook Ultra 14", category: "laptop", price: "AED 4,299", oldPrice: "AED 4,899", rating: 4.8, badge: "Best Overall", deal: false, asin: "B0C5J8K2L9",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=600&q=80",
    description: "Exceptional battery life and performance.",
    features: ["14-inch OLED", "Core Ultra", "35-hour battery"],
    pros: ["Incredible battery", "Fast"], cons: ["Expensive"]
  },
  {
    id: 11, name: "Asus Zenbook A16", category: "laptop", price: "AED 5,999", oldPrice: "AED 6,499", rating: 4.7, badge: "AI PC", deal: false, asin: "B0D2G5H8J1",
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80",
    description: "A 16-inch thin-and-light laptop with AI performance.",
    features: ["16-inch 3K OLED", "Snapdragon X2", "64GB RAM"],
    pros: ["Incredible performance", "Large screen"], cons: ["Overkill"]
  },
  {
    id: 12, name: "Apple MacBook Neo", category: "laptop", price: "AED 2,199", oldPrice: "AED 2,499", rating: 4.7, badge: "Budget Mac", deal: true, asin: "B0D5LQ1Z8X",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80",
    description: "The cheapest MacBook ever made. Perfect for students.",
    features: ["13-inch Retina", "A18 Pro chip", "Touch ID"],
    pros: ["Affordable Mac", "Great for students"], cons: ["Limited RAM"]
  },

  // --- AUDIO (13-19) ---
  {
    id: 13, name: "Sony WH-1000XM6", category: "audio", price: "AED 1,117", oldPrice: "AED 1,699", rating: 4.4, badge: "Best ANC", deal: true, asin: "B0F3PQHWTZ",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80",
    description: "Industry-leading noise cancellation.",
    features: ["HD NC Processor", "12 microphones", "30-hour battery"],
    pros: ["Best noise cancellation", "Comfortable"], cons: ["Expensive"]
  },
  {
    id: 14, name: "Apple AirPods Pro 3", category: "audio", price: "AED 899", oldPrice: "AED 1,099", rating: 4.8, badge: "Top Earbuds", deal: true, asin: "B0BDHWDR12",
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=600&q=80",
    description: "The best wireless earbuds for Apple users.",
    features: ["H2 chip", "Heart rate monitor", "IP57"],
    pros: ["Excellent ANC", "Apple integration"], cons: ["Premium price"]
  },
  {
    id: 15, name: "Sennheiser Momentum 5", category: "audio", price: "AED 1,499", oldPrice: "AED 1,799", rating: 4.8, badge: "Audiophile", deal: true, asin: "B0C9NDT5L7",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    description: "Audiophile-grade headphones with Dolby Atmos.",
    features: ["57-hour battery", "Dolby Atmos", "Custom EQ"],
    pros: ["Incredible sound", "Repairable"], cons: ["Bulky"]
  },
  {
    id: 16, name: "Sony WF-1000XM6 Earbuds", category: "audio", price: "AED 1,099", oldPrice: "AED 1,299", rating: 4.8, badge: "Best Android", deal: true, asin: "B0F3PQHWTZ",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
    description: "Exceptional ANC earbuds for Android.",
    features: ["HD NC Processor", "8-hour ANC", "Auracast"],
    pros: ["Excellent ANC", "Android-friendly"], cons: ["Not ideal for iOS"]
  },
  {
    id: 17, name: "Bowers & Wilkins PX8 S2", category: "audio", price: "AED 2,199", oldPrice: "AED 2,499", rating: 4.8, badge: "Premium", deal: false, asin: "B09Y2MYL5C",
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=600&q=80",
    description: "Premium over-ear headphones with best-in-class sound.",
    features: ["30-hour battery", "Premium ANC", "Luxury materials"],
    pros: ["Best sound", "Gorgeous design"], cons: ["Very expensive"]
  },
  {
    id: 18, name: "Anker Soundcore Space 2", category: "audio", price: "AED 479", oldPrice: "AED 599", rating: 4.6, badge: "Budget ANC", deal: true, asin: "B0C9NDT5L7",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
    description: "Excellent midrange noise-canceling headphones.",
    features: ["50-hour battery", "Adaptive ANC", "Voice controls"],
    pros: ["Great value", "Long battery"], cons: ["Average build"]
  },
  {
    id: 19, name: "Google Pixel Buds Pro 2", category: "audio", price: "AED 799", oldPrice: "AED 949", rating: 4.7, badge: "Android Pick", deal: true, asin: "B0BDHWDR12",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80",
    description: "Premium earbuds for Android users.",
    features: ["Tensor chip", "Gemini", "IP54"],
    pros: ["Great for Android", "Comfortable"], cons: ["Limited on iOS"]
  },

  // --- SSD & STORAGE (20-30) ---
  {
    id: 20, name: "Samsung 990 Pro 1TB NVMe SSD", category: "ssd", price: "AED 890", oldPrice: "AED 997", rating: 4.8, badge: "Best Seller", deal: true, asin: "B0BHJF2VRN",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80",
    description: "Blazing fast speeds with the Samsung 990 Pro.",
    features: ["PCIe 4.0", "7,450 MB/s read", "Samsung controller"],
    pros: ["Extremely fast", "Reliable"], cons: ["Premium price"]
  },
  {
    id: 21, name: "WD Black SN850X 1TB SSD", category: "ssd", price: "AED 339", oldPrice: "AED 450", rating: 4.8, badge: "Gaming Pick", deal: true, asin: "B0B7CKVCCV",
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=600&q=80",
    description: "The ultimate gaming SSD for PC or PS5.",
    features: ["PCIe Gen4", "7,300 MB/s read", "PS5 compatible"],
    pros: ["Elite gaming", "PS5 compatible"], cons: ["Needs heatsink"]
  },
  {
    id: 22, name: "Samsung 9100 PRO 2TB SSD", category: "ssd", price: "AED 1,299", oldPrice: "AED 1,499", rating: 4.9, badge: "Flagship", deal: true, asin: "B0BHJJ9Y77",
    image: "https://images.unsplash.com/photo-1601737487795-dab272f52420?auto=format&fit=crop&w=600&q=80",
    description: "Samsung's latest flagship SSD with 14,800 MB/s reads.",
    features: ["PCIe 5.0", "14,800 MB/s", "Thermal Guard"],
    pros: ["Top-tier performance", "Great thermals"], cons: ["Very expensive"]
  },
  {
    id: 23, name: "WD_BLACK SN8100 2TB SSD", category: "ssd", price: "AED 1,099", oldPrice: "AED 1,299", rating: 4.8, badge: "Low Heat", deal: false, asin: "B0B7CKVCCV",
    image: "https://images.unsplash.com/photo-1574060701523-4932411f90f8?auto=format&fit=crop&w=600&q=80",
    description: "WD's flagship PCIe 5.0 SSD with low heat.",
    features: ["PCIe 5.0", "14,900 MB/s", "Low heat"],
    pros: ["Fast and efficient", "Reliable"], cons: ["Needs heatsink"]
  },
  {
    id: 24, name: "Crucial T705 2TB SSD", category: "ssd", price: "AED 899", oldPrice: "AED 1,099", rating: 4.8, badge: "Value", deal: true, asin: "B0B25LQQPC",
    image: "https://images.unsplash.com/photo-1563770660941-10a63607753a?auto=format&fit=crop&w=600&q=80",
    description: "One of the best-performing PCIe 5.0 SSDs.",
    features: ["PCIe 5.0", "14,500 MB/s", "AES 256-bit"],
    pros: ["Great performance", "Good value"], cons: ["Runs hot"]
  },
  {
    id: 25, name: "Samsung T7 Shield 1TB Portable", category: "ssd", price: "AED 329", oldPrice: "AED 449", rating: 4.8, badge: "Rugged", deal: true, asin: "B09VLHTQZ7",
    image: "https://images.unsplash.com/photo-1618410320928-25228d811631?auto=format&fit=crop&w=600&q=80",
    description: "A durable, fast, and portable SSD.",
    features: ["IP65 rated", "1050 MB/s", "Rubberized"],
    pros: ["Very durable", "Good software"], cons: ["Gets warm"]
  },
  {
    id: 26, name: "SanDisk Extreme PRO 128GB SD", category: "ssd", price: "AED 149", oldPrice: "AED 199", rating: 4.8, badge: "Essential", deal: true, asin: "B08GY9NYRM",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80",
    description: "The gold standard for photographers.",
    features: ["200MB/s read", "UHS-I V30", "4K/8K ready"],
    pros: ["Very reliable", "Perfect for 4K"], cons: ["Needs good reader"]
  },
  {
  id: 27, // (Ya jo bhi ID aapke yahan ho)
  name: "SanDisk Portable SSD 1TB (V3)",
  category: "ssd",
  price: "AED 588",
  oldPrice: "AED 650",
  rating: 4.5,
  image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=600&q=80",
  asin: "B0H4H1SNMY", // <--- YEH NAYA ASIN DAALEIN
  badge: "Everyday",
  deal: true,
  description: "Simple, fast, and portable for everyday transfers.",
  features: ["1TB Capacity", "800MB/s Read", "USB-C"],
  pros: ["Great entry price", "Compact"], cons: ["Not as fast as Extreme"]
},
  {
    id: 28, name: "SanDisk Portable SSD 2TB (V3)", category: "ssd", price: "AED 731", oldPrice: "AED 850", rating: 4.5, badge: "Value", deal: true, asin: "B0C5SC2V95",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80",
    description: "2TB of portable storage at a great price.",
    features: ["2TB Capacity", "800MB/s Read", "USB-C"],
    pros: ["Affordable 2TB", "Slim design"], cons: ["Average speed"]
  },
  {
    id: 29, name: "SanDisk Extreme Portable 1TB", category: "ssd", price: "AED 692", oldPrice: "AED 799", rating: 4.7, badge: "Best Seller", deal: true, asin: "B08GTYFC37",
    image: "https://images.unsplash.com/photo-1563770660941-10a63607753a?auto=format&fit=crop&w=600&q=80",
    description: "NVMe performance with 1050MB/s read speeds.",
    features: ["1TB Capacity", "1050MB/s Read", "IP65 Rated"],
    pros: ["Fast and portable", "Rugged"], cons: ["Gets warm"]
  },
  {
    id: 30, name: "SanDisk Extreme Portable 2TB", category: "ssd", price: "AED 1,200", oldPrice: "AED 1,450", rating: 4.7, badge: "High Capacity", deal: true, asin: "B08GX3S4T7",
    image: "https://images.unsplash.com/photo-1601737487795-dab272f52420?auto=format&fit=crop&w=600&q=80",
    description: "Massive 2TB capacity with 1050MB/s speeds.",
    features: ["2TB Capacity", "1050MB/s Read", "IP65 Rated"],
    pros: ["Huge storage", "Fast"], cons: ["Can get warm"]
  },
 {
  id: 31, // (Ya jo bhi ID aapke products.js mein SanDisk 1TB/2TB ke liye ho)
  name: "SanDisk Portable SSD 1TB (Standard V3)", // Naam apne hisaab se check kar lein
  category: "ssd",
  price: "AED 588",
  oldPrice: "AED 650",
  rating: 4.5,
  image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=600&q=80",
  
  // ASIN YAHAN UPDATE KAREIN
  asin: "B0H3XD9351", 
  
  badge: "Everyday",
  deal: true,
  description: "Simple, fast, and portable for everyday transfers.",
  features: ["1TB Capacity", "800MB/s Read", "USB-C"],
  pros: ["Great entry price", "Compact"], cons: ["Not as fast as Extreme"]
},
{
  id: 32,
  name: "SanDisk Portable SSD 2TB (V3)",
  category: "ssd",
  price: "AED 731",
  oldPrice: "AED 850",
  rating: 4.5,
  image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80",
  asin: "B0C5JNWF58", /* <-- Yeh aapka naya ASIN hai */
  badge: "Value",
  deal: true,
  description: "2TB of portable storage at a great price. Perfect for laptops and consoles.",
  features: ["2TB Capacity", "Up to 800MB/s Read", "USB-C", "Shock Resistant"],
  pros: ["Affordable 2TB", "Good for backups", "Slim design"],
  cons: ["Average speed", "No encryption mentioned"]
},
  {
    id: 33, name: "SanDisk Extreme PRO 2TB", category: "ssd", price: "AED 1,547", oldPrice: "AED 1,800", rating: 4.5, badge: "Creator Pick", deal: true, asin: "B08GV4YYV7",
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=600&q=80",
    description: "2TB of professional-grade speed.",
    features: ["2TB Capacity", "2000MB/s R/W", "IP55 Rated"],
    pros: ["Incredible speed", "Compact"], cons: ["Very expensive"]
  },
  {
    id: 34, name: "SanDisk Extreme PRO 4TB", category: "ssd", price: "AED 2,599", oldPrice: "AED 2,999", rating: 4.4, badge: "Workstation", deal: true, asin: "B08RX3343D",
    image: "https://images.unsplash.com/photo-1563770660941-10a63607753a?auto=format&fit=crop&w=600&q=80",
    description: "Massive 4TB capacity for heavy video files.",
    features: ["4TB Capacity", "2000MB/s R/W", "IP55 Rated"],
    pros: ["Massive space", "Reliable"], cons: ["Overkill for casuals"]
  },
  {
    id: 35, name: "SanDisk Extreme PRO 8TB", category: "ssd", price: "AED 4,999", oldPrice: "AED 5,500", rating: 4.9, badge: "Ultimate", deal: false, asin: "B0D5LQ1Z8X",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80",
    description: "The ultimate workstation drive for 8K RAW.",
    features: ["8TB Capacity", "2000MB/s", "RAID Ready"],
    pros: ["Massive capacity", "Top speed"], cons: ["Extremely expensive"]
  },
  {
    id: 36, name: "SanDisk SSD PLUS 2TB (Internal)", category: "ssd", price: "AED 535", oldPrice: "AED 650", rating: 4.6, badge: "PC Upgrade", deal: true, asin: "B0B25LQQPC",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80",
    description: "Upgrade your old laptop with this 2TB SATA SSD.",
    features: ["2TB Capacity", "SATA III", "535 MB/s Read"],
    pros: ["Great for old PCs", "Affordable 2TB"], cons: ["SATA is slower"]
  },
  {
    id: 37, name: "SanDisk Optimus GX PRO (SN8100)", category: "ssd", price: "AED 1,099", oldPrice: "AED 1,299", rating: 4.9, badge: "Flagship", deal: false, asin: "B0D5LQ1Z8X",
    image: "https://images.unsplash.com/photo-1601737487795-dab272f52420?auto=format&fit=crop&w=600&q=80",
    description: "PCIe 5.0 performance for AI PCs and gaming.",
    features: ["PCIe 5.0", "14,900 MB/s", "Energy Efficient"],
    pros: ["Top-tier speed", "Future-proof"], cons: ["Requires PCIe 5.0"]
  },
  {
    id: 38, name: "SanDisk Optimus GX (SN7100) 1TB", category: "ssd", price: "AED 339", oldPrice: "AED 450", rating: 4.8, badge: "Gaming", deal: true, asin: "B0B7CKVCCV",
    image: "https://images.unsplash.com/photo-1574060701523-4932411f90f8?auto=format&fit=crop&w=600&q=80",
    description: "Built for gamers who want fast load times.",
    features: ["PCIe 4.0", "7,250 MB/s", "PS5 Compatible"],
    pros: ["Great gaming", "Good value"], cons: ["Needs heatsink"]
  },
  {
    id: 39, name: "SanDisk Optimus GX (SN7100) 4TB", category: "ssd", price: "AED 2,598", oldPrice: "AED 2,949", rating: 4.8, badge: "Massive", deal: false, asin: "B0D2G5H8J1",
    image: "https://images.unsplash.com/photo-1618410320928-25228d811631?auto=format&fit=crop&w=600&q=80",
    description: "4TB of gaming-grade storage for your PC.",
    features: ["4TB Capacity", "PCIe 4.0", "7,000 MB/s"],
    pros: ["Huge capacity", "Fast load times"], cons: ["Expensive"]
  },
  {
    id: 40, name: "SanDisk Optimus (SN5100) 1TB", category: "ssd", price: "AED 289", oldPrice: "AED 379", rating: 4.7, badge: "Value", deal: true, asin: "B0B25LQQPC",
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=600&q=80",
    description: "The perfect balance of speed and affordability.",
    features: ["PCIe 4.0", "5,000 MB/s", "Reliable 3D NAND"],
    pros: ["Excellent value", "Reliable"], cons: ["No DRAM cache"]
  },
  {
    id: 41, name: "SanDisk Fortnite Edition 1TB", category: "ssd", price: "AED 650", oldPrice: "AED 750", rating: 4.7, badge: "Gamer", deal: false, asin: "B09HM94VDS",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    description: "Official Fortnite-themed portable SSD.",
    features: ["1TB Capacity", "800MB/s Read", "Fortnite Design"],
    pros: ["Collectible design", "Durable"], cons: ["Niche"]
  },
  {
    id: 42, name: "Anker 737 Power Bank 24K", category: "accessories", price: "AED 269", oldPrice: "AED 399", rating: 4.6, badge: "Powerhouse", deal: true, asin: "B09VPHVT2Z",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80",
    description: "A massive power bank for laptops.",
    features: ["24,000mAh", "140W output", "Smart display"],
    pros: ["Charges laptops", "Very fast"], cons: ["Heavy"]
  },
  {
    id: 43, name: "Logitech MX Master 3S", category: "accessories", price: "AED 329", oldPrice: "AED 399", rating: 4.9, badge: "Pro Pick", deal: true, asin: "B09HM94VDS",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80",
    description: "The ultimate mouse for creators.",
    features: ["8K DPI", "Quiet clicks", "MagSpeed"],
    pros: ["Perfect shape", "Works on glass"], cons: ["Expensive"]
  },
  {
    id: 44, name: "PlayStation 5 Pro 2TB", category: "accessories", price: "AED 2,899", oldPrice: "AED 3,199", rating: 4.9, badge: "Hot", deal: true, asin: "B0FQFHZF6L",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80",
    description: "The most powerful PlayStation ever.",
    features: ["2TB SSD", "Ray Tracing", "8K Output"],
    pros: ["Incredible 4K", "Massive storage"], cons: ["Expensive"]
  },
  {
    id: 45, name: "Apple Watch Ultra 3", category: "accessories", price: "AED 3,199", oldPrice: "AED 3,499", rating: 4.9, badge: "Ultimate", deal: true, asin: "B0CHX3QBCH",
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=600&q=80",
    description: "The most rugged Apple Watch.",
    features: ["Titanium", "36-hour battery", "Dual GPS"],
    pros: ["Bright display", "Rugged"], cons: ["Bulky"]
  }
];