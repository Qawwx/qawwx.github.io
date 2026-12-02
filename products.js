const PRODUCTS = [
  {
    id: 1,
    name: "Samsung 990 Pro 1TB NVMe SSD",
    category: "ssd",
    price: "AED 890",
    oldPrice: "AED 997",
    rating: 4.8,
    image: "https://m.media-amazon.com/images/I/71p5J8nVwOL._AC_SL1500_.jpg",
    asin: "B0BHJF2VRN",
    badge: "Best Seller",
    deal: true,
    features: [
      "PCIe 4.0 NVMe technology",
      "Read speeds up to 7,450 MB/s",
      "Samsung's own controller",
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
      "Premium price",
      "Runs a bit hot under heavy load"
    ]
  },
  {
    id: 2,
    name: "WD Black SN8100 1TB PCIe 5.0 SSD",
    category: "ssd",
    price: "AED 1,250",
    oldPrice: "AED 1,400",
    rating: 4.9,
    image: "https://m.media-amazon.com/images/I/71g3jSfV9iL._AC_SL1500_.jpg",
    asin: "B0D5LQ1Z8X",
    badge: "New",
    deal: false,
    features: [
      "PCIe 5.0 NVMe interface",
      "Read speeds up to 14,900 MB/s",
      "Energy efficient design",
      "5-year limited warranty",
      "Best overall PCIe 5.0 SSD for 2026"
    ],
    pros: [
      "Fastest consumer SSD available",
      "Surprisingly low heat generation",
      "Elite performance"
    ],
    cons: [
      "Requires PCIe 5.0 compatible motherboard",
      "Very expensive"
    ]
  },
  {
    id: 3,
    name: "Sony WH-1000XM6 Wireless Headphones",
    category: "audio",
    price: "AED 1,139",
    oldPrice: "AED 1,699",
    rating: 4.7,
    image: "https://m.media-amazon.com/images/I/51aXUq2xJCL._AC_SL1500_.jpg",
    asin: "B0F3QJLD3B",
    badge: "Best ANC",
    deal: true,
    features: [
      "Industry-leading noise cancellation with QN3 processor",
      "12 microphones for clear calls",
      "Up to 30-hour battery life",
      "Foldable design with compact case",
      "Studio quality sound"
    ],
    pros: [
      "Best-in-class noise cancellation",
      "Excellent sound quality",
      "Comfortable for long use",
      "Foldable design returns"
    ],
    cons: [
      "Expensive",
      "Battery life is average"
    ]
  },
  {
    id: 4,
    name: "Apple iPhone 17 Pro Max 256GB",
    category: "phone",
    price: "AED 4,126",
    oldPrice: "AED 5,099",
    rating: 4.9,
    image: "https://m.media-amazon.com/images/I/81d4Z8r5v-L._AC_SL1500_.jpg",
    asin: "B0FQFHZF6L",
    badge: "Hot",
    deal: true,
    features: [
      "6.9-inch ProMotion display",
      "A19 Pro chip",
      "Best battery life in any iPhone",
      "Pro Fusion Camera System",
      "Center Stage front camera"
    ],
    pros: [
      "Excellent build quality",
      "Top-tier performance",
      "Best iPhone battery ever",
      "Great camera system"
    ],
    cons: [
      "Very expensive",
      "Heavy"
    ]
  },
  {
    id: 5,
    name: "Samsung Galaxy S26 Ultra",
    category: "phone",
    price: "AED 4,999",
    oldPrice: "AED 5,499",
    rating: 4.8,
    image: "https://m.media-amazon.com/images/I/71R2jY0cXDL._AC_SL1500_.jpg",
    asin: "B0CMD7V3B5",
    badge: "",
    deal: false,
    features: [
      "6.9-inch AMOLED display with Privacy Display",
      "Snapdragon 8 Gen 4 for Galaxy",
      "200MP main camera with 5x optical zoom",
      "Built-in S Pen",
      "Galaxy AI features"
    ],
    pros: [
      "Best screen on a phone",
      "Incredible zoom camera",
      "S Pen is very useful",
      "Great battery life"
    ],
    cons: [
      "Very expensive",
      "Heavy"
    ]
  },
  {
    id: 6,
    name: "Dell XPS 14 (2026)",
    category: "laptop",
    price: "AED 5,899",
    oldPrice: "AED 6,499",
    rating: 4.7,
    image: "https://m.media-amazon.com/images/I/71qKkZ8nZEL._AC_SL1500_.jpg",
    asin: "B0D5LQ1Z8X",
    badge: "Editor's Choice",
    deal: false,
    features: [
      "Intel Core Ultra X7 processor",
      "14-inch OLED display (1800p)",
      "Up to 21 hours battery life",
      "Premium aluminum build",
      "Improved keyboard and touchpad"
    ],
    pros: [
      "Premium build quality",
      "Excellent battery life",
      "Beautiful OLED screen",
      "Fast performance"
    ],
    cons: [
      "Expensive",
      "Not for budget buyers"
    ]
  }
];