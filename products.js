const PRODUCTS = [
  {
    id: 1,
    name: "Samsung 980 Pro 1TB NVMe SSD",
    category: "ssd",
    price: "AED 349",
    oldPrice: "AED 429",
    rating: 4.8,
    image: "https://m.media-amazon.com/images/I/71p5J8nVwOL._AC_SL1500_.jpg",
    asin: "B08GL575DB",
    badge: "Best Seller",
    deal: true,
    features: [
      "PCIe 4.0 NVMe technology for blazing fast speeds",
      "Read speeds up to 7,000 MB/s",
      "Samsung's own Elpis controller",
      "Reliable thermal control",
      "5-year limited warranty"
    ],
    pros: [
      "Extremely fast read/write speeds",
      "Great for gaming and heavy workloads",
      "Comes with Samsung Magician software",
      "Excellent reliability"
    ],
    cons: [
      "Premium price compared to Gen 3 SSDs",
      "Runs a bit hot under heavy load (heatsink recommended)"
    ]
  },
  {
    id: 2,
    name: "SanDisk Extreme Portable SSD 1TB",
    category: "ssd",
    price: "AED 299",
    oldPrice: "AED 379",
    rating: 4.7,
    image: "https://m.media-amazon.com/images/I/61jX5B1KqRL._AC_SL1500_.jpg",
    asin: "B08GY9NYRM",
    badge: "Top Rated",
    deal: true,
    features: [
      "Up to 1050MB/s read and 1000MB/s write speeds",
      "IP65 rated for water and dust resistance",
      "Up to 2-meter drop protection",
      "Compact and portable design",
      "Includes USB Type-C to Type-A cable"
    ],
    pros: [
      "Very durable and rugged build",
      "Fast transfer speeds",
      "Slim and easily pocketable",
      "Great for travel and outdoor use"
    ],
    cons: [
      "Can get warm during long transfers",
      "Price fluctuates often"
    ]
  },
  {
    id: 3,
    name: "Crucial P3 Plus 2TB NVMe SSD",
    category: "ssd",
    price: "AED 419",
    oldPrice: "AED 499",
    rating: 4.6,
    image: "https://m.media-amazon.com/images/I/61a5rO4NfXL._AC_SL1500_.jpg",
    asin: "B0B25LQQPC",
    badge: "",
    deal: false,
    features: [
      "PCIe Gen4 NVMe interface",
      "Sequential reads up to 5000MB/s",
      "Up to 2TB capacity",
      "Backed by Micron 3D NAND",
      "5-year limited warranty"
    ],
    pros: [
      "Great value for money",
      "High capacity at low price",
      "Reliable Micron technology",
      "Easy to install"
    ],
    cons: [
      "Slower than high-end Gen 4 drives (like 980 Pro)",
      "No DRAM cache"
    ]
  },
  {
    id: 4,
    name: "iPhone 15 Pro 256GB",
    category: "phone",
    price: "AED 4,299",
    oldPrice: "AED 4,599",
    rating: 4.9,
    image: "https://m.media-amazon.com/images/I/81d4Z8r5v-L._AC_SL1500_.jpg",
    asin: "B0CHX1W1XY",
    badge: "Hot",
    deal: true,
    features: [
      "Aerospace-grade titanium design",
      "A17 Pro chip with 6-core GPU",
      "48MP Main camera with 2x Telephoto",
      "Action button for quick shortcuts",
      "USB-C with USB 3 support"
    ],
    pros: [
      "Excellent build quality and lightweight",
      "Top-tier performance",
      "Great camera system",
      "Long software support"
    ],
    cons: [
      "Expensive",
      "Battery life could be better",
      "Some heating issues reported initially"
    ]
  },
  {
    id: 5,
    name: "Samsung Galaxy S24 Ultra",
    category: "phone",
    price: "AED 4,599",
    oldPrice: "AED 4,999",
    rating: 4.8,
    image: "https://m.media-amazon.com/images/I/71R2jY0cXDL._AC_SL1500_.jpg",
    asin: "B0CMD7V3B5",
    badge: "",
    deal: false,
    features: [
      "Titanium frame with Gorilla Armor glass",
      "Snapdragon 8 Gen 3 for Galaxy",
      "200MP main camera with 5x optical zoom",
      "Built-in S Pen",
      "Galaxy AI features"
    ],
    pros: [
      "Incredible zoom camera",
      "Beautiful bright display",
      "S Pen is very useful",
      "Great battery life"
    ],
    cons: [
      "Very expensive",
      "Heavy and bulky",
      "S Pen features are niche"
    ]
  },
  {
    id: 6,
    name: "MacBook Air M3 13\" 256GB",
    category: "laptop",
    price: "AED 4,499",
    oldPrice: "AED 4,899",
    rating: 4.9,
    image: "https://m.media-amazon.com/images/I/71p5J8nVwOL._AC_SL1500_.jpg",
    asin: "B0CX23V2ZK",
    badge: "Editor's Choice",
    deal: false,
    features: [
      "Apple M3 chip with 8-core CPU",
      "13.6-inch Liquid Retina display",
      "Up to 18 hours battery life",
      "Fanless design for silent operation",
      "MagSafe charging"
    ],
    pros: [
      "Outstanding battery life",
      "Incredibly thin and light",
      "Silent operation",
      "Fast M3 chip"
    ],
    cons: [
      "Base model has limited 8GB RAM",
      "Only supports one external display",
      "Expensive upgrades"
    ]
  },
  {
    id: 7,
    name: "Dell XPS 13 Plus",
    category: "laptop",
    price: "AED 5,299",
    oldPrice: "AED 5,799",
    rating: 4.5,
    image: "https://m.media-amazon.com/images/I/71qKkZ8nZEL._AC_SL1500_.jpg",
    asin: "B0BKK4PCC3",
    badge: "",
    deal: true,
    features: [
      "13th Gen Intel Core i7 processor",
      "Edge-to-edge keyboard",
      "Capacitive touch function row",
      "InfinityEdge OLED display",
      "Premium CNC aluminum build"
    ],
    pros: [
      "Gorgeous futuristic design",
      "Excellent display",
      "Fast performance",
      "Good portability"
    ],
    cons: [
      "Invisible touchpad takes time to get used to",
      "Runs hot under load",
      "Expensive"
    ]
  },
  {
    id: 8,
    name: "Sony WH-1000XM5 Headphones",
    category: "audio",
    price: "AED 1,299",
    oldPrice: "AED 1,599",
    rating: 4.8,
    image: "https://m.media-amazon.com/images/I/51aXUq2xJCL._AC_SL1500_.jpg",
    asin: "B09Y2MYL5C",
    badge: "Best ANC",
    deal: true,
    features: [
      "Industry-leading noise cancellation",
      "Auto NC Optimizer",
      "Up to 30-hour battery life",
      "Crystal clear hands-free calling",
      "Multipoint connection"
    ],
    pros: [
      "Best-in-class noise cancellation",
      "Very comfortable to wear all day",
      "Excellent sound quality",
      "Great app support"
    ],
    cons: [
      "Cannot fold up like previous models",
      "Expensive",
      "Touch controls can be sensitive"
    ]
  },
  {
    id: 9,
    name: "AirPods Pro (2nd Gen)",
    category: "audio",
    price: "AED 949",
    oldPrice: "AED 1,099",
    rating: 4.7,
    image: "https://m.media-amazon.com/images/I/61f1nW5o8CL._AC_SL1500_.jpg",
    asin: "B0BDHWDR12",
    badge: "",
    deal: false,
    features: [
      "H2 chip for better ANC",
      "Adaptive Transparency mode",
      "Personalized Spatial Audio",
      "Up to 6 hours listening time",
      "MagSafe charging case"
    ],
    pros: [
      "Excellent integration with Apple devices",
      "Much better ANC than Gen 1",
      "Very comfortable",
      "Great call quality"
    ],
    cons: [
      "Limited features on Android",
      "Battery life is average",
      "Case scratches easily"
    ]
  },
  {
    id: 10,
    name: "Anker 737 Power Bank 24000mAh",
    category: "audio",
    price: "AED 349",
    oldPrice: "AED 449",
    rating: 4.6,
    image: "https://m.media-amazon.com/images/I/71B8f1fK2eL._AC_SL1500_.jpg",
    asin: "B09VPHVT2Z",
    badge: "",
    deal: true,
    features: [
      "140W max charging speed",
      "24,000mAh capacity",
      "Smart digital display",
      "Three ports (2 USB-C, 1 USB-A)",
      "ActiveShield 2.0 safety system"
    ],
    pros: [
      "Can charge laptops easily",
      "Very fast charging",
      "Clear smart display",
      "Sturdy build"
    ],
    cons: [
      "Heavy and bulky",
      "Takes long to recharge fully"
    ]
  },
  {
    id: 11,
    name: "WD Black SN850X 2TB SSD",
    category: "ssd",
    price: "AED 549",
    oldPrice: "AED 649",
    rating: 4.8,
    image: "https://m.media-amazon.com/images/I/71g3jSfV9iL._AC_SL1500_.jpg",
    asin: "B0B7CMZ3QH",
    badge: "Gaming",
    deal: false,
    features: [
      "PCIe Gen4 NVMe interface",
      "Read speeds up to 7,300 MB/s",
      "Optimized for gaming",
      "Game Mode 2.0",
      "Optional heatsink version"
    ],
    pros: [
      "Incredible speed for gaming",
      "Great for PS5",
      "Reliable performance",
      "Good software support"
    ],
    cons: [
      "Requires a heatsink for best performance",
      "Premium pricing"
    ]
  },
  {
    id: 12,
    name: "Google Pixel 8 Pro",
    category: "phone",
    price: "AED 3,499",
    oldPrice: "AED 3,899",
    rating: 4.6,
    image: "https://m.media-amazon.com/images/I/71p5J8nVwOL._AC_SL1500_.jpg",
    asin: "B0CGTDQ2XH",
    badge: "",
    deal: true,
    features: [
      "Google Tensor G3 chip",
      "50MP main camera with AI features",
      "Super Res Zoom up to 30x",
      "7 years of OS and security updates",
      "Actua display"
    ],
    pros: [
      "Best-in-class AI photo editing",
      "Clean Android experience",
      "Long software support",
      "Excellent camera"
    ],
    cons: [
      "Tensor chip can run hot",
      "Battery life is just okay",
      "Charging speed is slow"
    ]
  }
];