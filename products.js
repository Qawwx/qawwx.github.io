const PRODUCTS = [
  // --- PHONES ---
  {
    id: 1, name: "Apple iPhone 17 Pro Max 256GB", category: "phone", price: "AED 5,098", oldPrice: "AED 5,999", rating: 4.9, badge: "Hot", deal: true, asin: "B0FQFHZF6L",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80",
    features: ["6.9-inch ProMotion display", "A19 Pro chip", "Best battery life in any iPhone", "Pro Fusion Camera"],
    pros: ["Excellent build quality", "Top-tier performance", "Best iPhone battery ever"],
    cons: ["Very expensive", "Heavy"]
  },
  {
    id: 2, name: "Samsung Galaxy S26 Ultra 256GB", category: "phone", price: "AED 4,051", oldPrice: "AED 5,398", rating: 4.8, badge: "AI Phone", deal: true, asin: "B0GYRKS878",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80",
    features: ["6.9-inch Privacy Display", "Snapdragon 8 Elite Gen 5", "200MP camera", "Built-in S Pen", "5000mAh battery"],
    pros: ["Best screen on a phone", "Incredible zoom camera", "S Pen is very useful"],
    cons: ["Very expensive", "Heavy"]
  },
  {
    id: 3, name: "Samsung Galaxy A16 5G 256GB", category: "phone", price: "AED 680", oldPrice: "AED 799", rating: 3.6, badge: "Budget 5G", deal: false, asin: "B0DP3G6X5L",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80",
    features: ["6.7-inch Super AMOLED", "50MP Triple Camera", "6 OS & 6 Years Security Updates", "5000mAh battery"],
    pros: ["Great budget 5G option", "Long software support", "Good display"],
    cons: ["Average performance", "Plastic build"]
  },
  {
    id: 4, name: "Samsung Galaxy M16 5G 128GB", category: "phone", price: "AED 517", oldPrice: "AED 599", rating: 4.2, badge: "Value", deal: true, asin: "B0DX2L5N8K",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351cb31b?auto=format&fit=crop&w=600&q=80",
    features: ["6.7-inch Super AMOLED 90Hz", "Dimensity 6300", "50MP Camera", "5000mAh Battery"],
    pros: ["Good performance for price", "Vibrant AMOLED screen", "Decent battery life"],
    cons: ["No 4K video at 60fps", "Average low-light camera"]
  },
  {
    id: 5, name: "Honor X7b 5G 256GB", category: "phone", price: "AED 769", oldPrice: "AED 899", rating: 4.0, badge: "", deal: false, asin: "B0D1M7P8L2",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
    features: ["6.8-inch FHD+ Display", "108MP Main Camera", "6000mAh Battery", "35W Fast Charging"],
    pros: ["Huge 6000mAh battery", "108MP camera for details", "Smooth display"],
    cons: ["Heavy", "Software could be better"]
  },
  {
    id: 6, name: "Google Pixel 8 Pro 128GB", category: "phone", price: "AED 2,899", oldPrice: "AED 3,499", rating: 4.7, badge: "Camera King", deal: true, asin: "B0CGTDQ2XH",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351cb31b?auto=format&fit=crop&w=600&q=80",
    features: ["Google Tensor G3", "50MP main camera", "7 years of OS updates", "Actua display"],
    pros: ["Best AI photo editing", "Clean Android experience", "Long software support"],
    cons: ["Tensor chip can run hot", "Slow charging"]
  },

  // --- LAPTOPS ---
  {
    id: 7, name: "Lenovo ThinkPad E16 Business Laptop", category: "laptop", price: "AED 3,050", oldPrice: "AED 3,500", rating: 5.0, badge: "Business Pick", deal: true, asin: "B0D5LQ1Z8X",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80",
    features: ["16-inch FHD+ display", "Intel Core i7-1355U", "40GB RAM", "1TB SSD", "Windows 11 Pro"],
    pros: ["Excellent keyboard", "Very reliable", "Great for productivity"],
    cons: ["Not for gaming", "Bulky design"]
  },
  {
    id: 8, name: "HP 15.6-inch Windows Laptop", category: "laptop", price: "AED 2,055", oldPrice: "AED 2,400", rating: 4.4, badge: "Value Pick", deal: true, asin: "B0C5J8K2L9",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
    features: ["15.6-inch FHD IPS display", "Intel Core i7-1355U", "16GB RAM", "1TB SSD", "Windows 11 Home"],
    pros: ["Great value for specs", "Fast performance", "Good display"],
    cons: ["Average build quality", "Battery life is average"]
  },
  {
    id: 9, name: "Lenovo ThinkPad X1 Carbon Gen 12", category: "laptop", price: "AED 6,177", oldPrice: "AED 7,000", rating: 4.8, badge: "Premium", deal: false, asin: "B0CXYZ1234",
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80",
    features: ["14-inch OLED display", "Intel Core Ultra 7", "32GB RAM", "1TB SSD", "Ultra-lightweight"],
    pros: ["Incredibly light and durable", "Best-in-class keyboard", "Gorgeous OLED screen"],
    cons: ["Very expensive", "Limited ports"]
  },
  {
    id: 10, name: "Apple MacBook Air M3 13-inch", category: "laptop", price: "AED 4,499", oldPrice: "AED 4,899", rating: 4.9, badge: "Editor's Choice", deal: false, asin: "B0CX23V2ZK",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
    features: ["Apple M3 chip", "13.6-inch Liquid Retina", "Up to 18 hours battery", "Fanless design"],
    pros: ["Outstanding battery life", "Thin and light", "Silent operation"],
    cons: ["Base model has 8GB RAM", "Expensive upgrades"]
  },
  {
    id: 11, name: "ASUS ROG Zephyrus G14 Gaming Laptop", category: "laptop", price: "AED 5,499", oldPrice: "AED 6,200", rating: 4.7, badge: "Gaming", deal: true, asin: "B0D2G5H8J1",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80",
    features: ["14-inch OLED 120Hz", "AMD Ryzen 9", "RTX 4060", "16GB RAM", "1TB SSD"],
    pros: ["Excellent gaming performance", "Portable for a gaming laptop", "Beautiful OLED screen"],
    cons: ["Runs hot under load", "Fan noise is loud"]
  },

  // --- AUDIO & HEADPHONES ---
  {
    id: 12, name: "Sony WH-1000XM6 Headphones", category: "audio", price: "AED 1,117", oldPrice: "AED 1,699", rating: 4.4, badge: "Best ANC", deal: true, asin: "B0F3PQHWTZ",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80",
    features: ["HD NC Processor QN3", "12 microphones", "Adaptive NC Optimizer", "Up to 30-hour battery"],
    pros: ["Best-in-class noise cancellation", "Excellent sound quality", "Comfortable for long use"],
    cons: ["Expensive", "Battery life is average"]
  },
  {
    id: 13, name: "Sony WH-1000XM5 Headphones", category: "audio", price: "AED 835", oldPrice: "AED 1,199", rating: 4.4, badge: "Popular", deal: true, asin: "B09Y2MYL5C",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    features: ["Industry-leading ANC", "30-hour battery", "Hi-Res Audio", "Multipoint connection"],
    pros: ["Excellent noise cancellation", "Lightweight and comfortable", "Great sound quality"],
    cons: ["Cannot fold", "Older model than XM6"]
  },
  {
    id: 14, name: "Soundcore Q20i ANC Headphones", category: "audio", price: "AED 121", oldPrice: "AED 179", rating: 4.5, badge: "Budget King", deal: true, asin: "B0C9NDT5L7",
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=600&q=80",
    features: ["Hybrid Active Noise Cancelling", "40H ANC Playtime", "Hi-Res Audio", "App customization"],
    pros: ["Unbeatable price", "Great battery life", "Good ANC for the price"],
    cons: ["Build quality is average", "Not as premium as Sony/Bose"]
  },
  {
    id: 15, name: "Apple AirPods Pro (2nd Gen)", category: "audio", price: "AED 949", oldPrice: "AED 1,099", rating: 4.7, badge: "", deal: false, asin: "B0BDHWDR12",
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=600&q=80",
    features: ["H2 chip for better ANC", "Adaptive Transparency", "Spatial Audio", "MagSafe charging case"],
    pros: ["Excellent for Apple devices", "Much better ANC than Gen 1", "Comfortable fit"],
    cons: ["Limited features on Android", "Average battery life"]
  },
  {
    id: 16, name: "Anker Soundcore Motion+ Speaker", category: "audio", price: "AED 299", oldPrice: "AED 399", rating: 4.6, badge: "Bass King", deal: true, asin: "B07QK2SPP7",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80",
    features: ["30W Stereo Sound", "Hi-Res Audio", "IPX7 Waterproof", "24-Hour Playtime"],
    pros: ["Incredible bass and volume", "Rugged and waterproof", "Great battery life"],
    cons: ["A bit heavy", "No built-in mic for calls"]
  },
  {
    id: 17, name: "JBL Flip 6 Portable Speaker", category: "audio", price: "AED 385", oldPrice: "AED 499", rating: 4.7, badge: "Outdoor", deal: false, asin: "B09P5C2V1X",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80",
    features: ["Bold JBL Pro Sound", "IP67 Dust & Waterproof", "12-Hour Battery", "Wireless Bluetooth 5.1"],
    pros: ["Very loud and clear", "Perfect for outdoor use", "Compact design"],
    cons: ["Bass is not as deep as Motion+", "Needs app for EQ"]
  },

  // --- SSD & STORAGE ---
  {
    id: 18, name: "Crucial P3 1TB NVMe SSD", category: "ssd", price: "AED 219", oldPrice: "AED 279", rating: 4.6, badge: "Best Seller", deal: true, asin: "B0B25LQQPC",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80",
    features: ["PCIe 3.0 NVMe", "Read speeds up to 3,500 MB/s", "3D NAND technology", "5-year limited warranty"],
    pros: ["Best value for money", "Reliable daily performance", "Great for budget builds"],
    cons: ["Slower than Gen 4 drives", "No DRAM cache"]
  },
  {
    id: 19, name: "WD Black SN850X 1TB Gaming SSD", category: "ssd", price: "AED 339", oldPrice: "AED 450", rating: 4.8, badge: "Gaming Pick", deal: true, asin: "B0B7CKVCCV",
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=600&q=80",
    features: ["PCIe Gen4 NVMe", "Read speeds up to 7,300 MB/s", "Game Mode 2.0", "PS5 compatible"],
    pros: ["Elite gaming performance", "Great for PS5 expansion", "Reliable WD quality"],
    cons: ["Needs heatsink for best performance", "Premium price"]
  },
  {
    id: 20, name: "Samsung 990 Pro 2TB NVMe SSD", category: "ssd", price: "AED 639", oldPrice: "AED 755", rating: 4.8, badge: "High Capacity", deal: true, asin: "B0BHJJ9Y77",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80",
    features: ["PCIe 4.0 NVMe", "Read speeds up to 7,450 MB/s", "Samsung Magician software", "5-year warranty"],
    pros: ["Massive 2TB capacity", "Top-tier performance", "Excellent reliability"],
    cons: ["Premium price", "Runs hot under load"]
  },
  {
    id: 21, name: "Acer Predator GM7 1TB SSD", category: "ssd", price: "AED 289", oldPrice: "AED 350", rating: 4.7, badge: "Value Gen4", deal: true, asin: "B0C1H6V3B4",
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=600&q=80",
    features: ["PCIe Gen4 NVMe", "Up to 7200 MB/s", "Graphene thermal pad", "5-year warranty"],
    pros: ["Great price for Gen 4", "Fast speeds", "Slim design"],
    cons: ["No DRAM cache", "Heatsink not included"]
  },
  {
    id: 22, name: "WD Black SN8100 1TB PCIe 5.0", category: "ssd", price: "AED 644", oldPrice: "AED 750", rating: 4.9, badge: "Fastest", deal: false, asin: "B0D5LQ1Z8X",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80",
    features: ["PCIe 5.0 NVMe", "Read up to 14,900 MB/s", "Energy efficient", "5-year warranty"],
    pros: ["Absolute top speed", "Low heat generation", "Future-proof"],
    cons: ["Requires PCIe 5.0 motherboard", "Very expensive"]
  },

  // --- POWER BANKS & ACCESSORIES ---
  {
    id: 23, name: "Anker 737 Power Bank 24,000mAh", category: "accessories", price: "AED 269", oldPrice: "AED 399", rating: 4.6, badge: "Powerhouse", deal: true, asin: "B09VPHVT2Z",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80",
    features: ["24,000mAh capacity", "140W max output", "3 ports (2 USB-C, 1 USB-A)", "Smart digital display"],
    pros: ["Can charge laptops", "Very fast charging", "Clear smart display"],
    cons: ["Heavy and bulky", "Takes long to recharge fully"]
  },
  {
    id: 24, name: "Anker PowerCore 20K 87W", category: "accessories", price: "AED 169", oldPrice: "AED 249", rating: 4.5, badge: "Value Pick", deal: true, asin: "B0B5J8K2L9",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80",
    features: ["20,000mAh capacity", "87W output", "Built-in USB-C cable", "Compact design"],
    pros: ["Great value", "Built-in cable convenience", "Fast charging"],
    cons: ["Not as powerful as 737", "Average build"]
  },
  {
    id: 25, name: "Anker 65W GaN Charger", category: "accessories", price: "AED 99", oldPrice: "AED 149", rating: 4.7, badge: "Must Have", deal: true, asin: "B08H2L5K9P",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80",
    features: ["65W Fast Charging", "GaN Technology", "3 Ports (2 USB-C, 1 USB-A)", "Compact size"],
    pros: ["Charges laptops and phones", "Very compact", "Doesn't get too hot"],
    cons: ["No cable included", "Pricier than basic chargers"]
  },
  {
    id: 26, name: "Samsung T7 Shield 1TB Portable SSD", category: "ssd", price: "AED 329", oldPrice: "AED 449", rating: 4.8, badge: "Rugged", deal: true, asin: "B09VLHTQZ7",
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=600&q=80",
    features: ["IP65 Water & Dust Resistant", "1050 MB/s Read", "Rubberized exterior", "AES 256-bit encryption"],
    pros: ["Very durable", "Fast speeds for external", "Good software"],
    cons: ["Slightly bulky", "Can get warm"]
  },
  {
    id: 27, name: "Logitech MX Master 3S Mouse", category: "accessories", price: "AED 329", oldPrice: "AED 399", rating: 4.9, badge: "Pro Pick", deal: false, asin: "B09HM94VDS",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80",
    features: ["8K DPI Sensor", "Quiet clicks", "MagSpeed scrolling", "Works on any surface"],
    pros: ["Best-in-class productivity mouse", "Extremely comfortable", "Battery lasts months"],
    cons: ["Expensive", "Heavy for gaming"]
  },
  {
    id: 28, name: "Logitech MX Keys S Keyboard", category: "accessories", price: "AED 419", oldPrice: "AED 499", rating: 4.8, badge: "", deal: true, asin: "B0B6B5S4Y8",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
    features: ["Smart backlighting", "Multi-device pairing", "USB-C charging", "Low-profile keys"],
    pros: ["Excellent typing experience", "Looks premium", "Connects to 3 devices"],
    cons: ["No mechanical feel", "Pricey"]
  },
  {
    id: 29, name: "Apple Watch Series 9 45mm", category: "accessories", price: "AED 1,599", oldPrice: "AED 1,899", rating: 4.8, badge: "Smart", deal: true, asin: "B0CHX3QBCH",
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=600&q=80",
    features: ["S9 SiP chip", "Double tap gesture", "2000 nits display", "Crash Detection"],
    pros: ["Best smartwatch for iPhone", "Bright display", "Accurate health tracking"],
    cons: ["Needs daily charging", "Only works with iPhone"]
  },
  {
    id: 30, name: "Samsung Galaxy Watch 6 44mm", category: "accessories", price: "AED 899", oldPrice: "AED 1,199", rating: 4.6, badge: "Android", deal: true, asin: "B0C7K6N8P3",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80",
    features: ["AMOLED Display", "Sleep Coaching", "Body Composition", "Wear OS"],
    pros: ["Great for Android users", "Sleek design", "Comprehensive health tracking"],
    cons: ["Battery life is average", "Samsung phones get best features"]
  }
];