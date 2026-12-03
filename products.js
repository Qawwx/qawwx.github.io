const PRODUCTS = [
   {
    id: 1,
    name: "SanDisk 1TB Portable SSD",
    category: "ssd",
    price: "AED 588",
    oldPrice: "AED 650",
    rating: 4.8,
    badge: "Best Seller",
    deal: true,
    asin: "https://link.amazon/B0es2KNlZ",
    
    // Yahan ssd1.jpg likh dein
    image: "ssd1.jpg", 
    
    description: "Get up to 1000MB/s read speeds with this pocket-sized, durable portable SSD. Features up to 2-meter drop protection.",
    features: ["1TB Capacity", "Up to 1000MB/s Read", "USB-C Connectivity", "2m Drop Protection"],
    pros: ["Very fast speeds", "Pocket-sized", "Durable build"],
    cons: ["Premium price"]
  },
  {
    id: 2,
    name: "Apple iPhone 18 Pro Max 512GB (Burgundy)",
    category: "phone",
    price: "AED 5,999",
    oldPrice: "AED 6,499",
    rating: 4.9,
    badge: "New Arrival",
    deal: true,
    
    // Aapka Affiliate Short Link
    asin: "https://link.amazon/B0ikVxcp8",
    
    // Aapki upload ki hui image
    image: "i18pmb.jpg",
    
    description: "The ultimate iPhone experience with a stunning Burgundy finish. Features the powerful A20 Pro chip, a professional-grade camera system, and all-day battery life.",
    features: [
      "512GB Storage", 
      "6.9-inch ProMotion Display", 
      "A20 Pro Chip", 
      "Burgundy Titanium Finish",
      "Advanced Pro Camera System"
    ],
    pros: [
      "Stunning Burgundy color", 
      "Incredible performance", 
      "Top-tier camera", 
      "Premium build quality"
    ],
    cons: [
      "Very expensive", 
      "Heavy"
    ]
  },
  {
    id: 3,
    name: "Soundcore by Anker Q20i Hybrid Active Noise Cancelling Headphones (Black)",
    category: "audio",
    price: "AED 149",
    oldPrice: "AED 199",
    rating: 4.5,
    badge: "Budget King",
    deal: true,
    
    // Aapka Affiliate Short Link
    asin: "https://link.amazon/B0bevljac",
    
    // Aapki upload ki hui image
    image: "h1.jpg",
    
    description: "Experience immersive sound with hybrid active noise cancellation. The Soundcore Q20i offers up to 40 hours of playtime and a comfortable, lightweight design perfect for daily commutes and travel.",
    features: [
      "Hybrid Active Noise Cancelling", 
      "40-Hour ANC Playtime", 
      "Hi-Res Certified Audio", 
      "Customizable EQ via App",
      "Built-in Microphones for Clear Calls"
    ],
    pros: [
      "Unbeatable price for ANC", 
      "Massive battery life", 
      "Very comfortable to wear",
      "Comes with a travel pouch"
    ],
    cons: [
      "Build quality is mostly plastic", 
      "Not as premium as Sony or Bose"
    ]
  }  ,
  {
    id: 4,
    name: "ASUS Vivobook 15 Slim Laptop (Cool Silver)",
    category: "laptop",
    price: "AED 2,199",
    oldPrice: "AED 2,599",
    rating: 4.5,
    badge: "Best Value",
    deal: true,
    
    // Aapka Affiliate Short Link
    asin: "https://link.amazon/B044K6j72",
    
    // Aapki upload ki hui image
    image: "l1.jpg",
    
    description: "The ASUS Vivobook 15 combines powerful performance with a sleek, lightweight design. Featuring an Intel Core 7 processor and a stunning FHD display, it's perfect for both work and entertainment on the go.",
    features: [
      "15.6-inch FHD (1920 x 1080) Display", 
      "Intel Core 7 150U Processor", 
      "16GB RAM & 512GB SSD", 
      "Intel Graphics",
      "Windows 11 Home"
    ],
    pros: [
      "Excellent performance for the price", 
      "Sleek and lightweight design", 
      "Fast SSD storage", 
      "Good battery life"
    ],
    cons: [
      "Integrated graphics not for heavy gaming", 
      "Display could be brighter"
    ]
  }  ,
  {
    id: 5,
    name: "Tzowla Laptop Travel Backpack (Water Resistant & Anti-Theft)",
    category: "accessories",
    price: "AED 129",
    oldPrice: "AED 179",
    rating: 4.6,
    badge: "Travel Essential",
    deal: true,
    
    // Aapka Affiliate Short Link
    asin: "https://link.amazon/B03Frit1f",
    
    // Aapki upload ki hui image
    image: "b1.jpg",
    
    description: "A stylish and durable laptop backpack designed for travel and daily commutes. Features a water-resistant exterior, anti-theft pockets, and a dedicated compartment for laptops up to 17.3 inches.",
    features: [
      "Fits 15.6-17.3 inch Laptops", 
      "Water Resistant Material", 
      "Anti-Theft Design with Hidden Pockets", 
      "USB Charging Port",
      "Comfortable Airflow Back Design"
    ],
    pros: [
      "Very spacious with lots of pockets", 
      "Great water resistance", 
      "Comfortable to wear for long periods",
      "Excellent value for money"
    ],
    cons: [
      "Can be a bit bulky when fully packed", 
      "Zippers can be slightly stiff at first"
    ]
  }
];
