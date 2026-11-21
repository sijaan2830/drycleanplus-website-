export const servicesCategories = [
  {
    id: "dry-clean",
    title: "Dry Cleaning",
    tagline: "Eco perc-free couture dry cleaning",
    icon: "Sparkles",
    iconImg: "/icons/dry cleaning.png",
    badge: "Perc-Free",
    turnaround: "24-48 Hours",
    description: "Suits, silk dresses, cashmere coats, and delicate fabrics cleaned with 100% organic non-toxic solvents.",
    startingPrice: "£2.95 / item",
    image: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "wash-fold",
    title: "Laundry & Ironing",
    tagline: "Everyday casuals, shirts, washed, dried & pressed",
    icon: "Shirt",
    iconImg: "/icons/Laundry & Ironing.png",
    badge: "Popular",
    turnaround: "24 Hours",
    description: "Casuals, shirts, gym wear, towels, and bedsheets washed with hypoallergenic detergents and neatly folded or pressed.",
    startingPrice: "£16.50 / 6kg",
    hint: "Weighed right at your doorstep for fair, exact pricing",
    image: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "bedding-linen",
    title: "Duvets & Bedding",
    tagline: "Duvets, pillows & bedsheet sanitization",
    icon: "Bed",
    iconImg: "/icons/Duvets & Bedding.png",
    badge: "Anti-Allergen",
    turnaround: "48 Hours",
    description: "Thermal anti-allergen steam sanitization for feather duvets, mattress covers, pillows and luxury linens.",
    startingPrice: "£11.95 / duvet",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "household-items",
    title: "Household Items",
    tagline: "Curtains, rugs, drapes & home fabric care",
    icon: "Scissors",
    iconImg: "/icons/Household Items.png",
    badge: "Deep Steam",
    turnaround: "48 Hours",
    description: "Deep dust removal, odor neutralization, and steam pressing for blackout curtains, rugs and throws.",
    startingPrice: "£8.95 / item",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "shoe-cleaning",
    title: "Shoe Cleaning",
    tagline: "Sneakers & luxury leather restoration",
    icon: "Footprints",
    badge: "Handcrafted",
    turnaround: "72 Hours",
    description: "Ultrasonic cleaning, suede revival, leather conditioning, and sole de-yellowing for luxury footwear.",
    startingPrice: "£19.00 / pair",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "repairs-alterations",
    title: "Repairs & Tailoring",
    tagline: "Precision hemming, zippers & resizing",
    icon: "Scissors",
    badge: "Master Tailor",
    turnaround: "48-72 Hours",
    description: "Expert alteration services: trouser hemming, waist taking in/out, dress resizing, zipper replacement, button reinforcement, and seam repairs.",
    startingPrice: "£4.50 / fix",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80"
  }
];

export const priceCalculatorItems = [
  // Wash & Fold
  { id: "wf-small", category: "wash-fold", name: "Standard Wash & Fold Bag (up to 6kg)", price: 16.50, unit: "bag", note: "£3.00 per additional kg", hint: "Weighed right at your doorstep for fair, exact pricing", turnaround: "24h", icon: "Package", popular: true },
  { id: "wf-extra-kg", category: "wash-fold", name: "Additional Weight (per extra kg)", price: 3.00, unit: "kg", turnaround: "24h", icon: "Scale" },
  { id: "wf-large", category: "wash-fold", name: "Family Wash & Fold Bag (up to 12kg)", price: 32.00, unit: "bag", turnaround: "24h", icon: "PackageCheck", popular: true },
  { id: "wf-towel", category: "wash-fold", name: "Bath & Spa Towels Pack (5 pcs)", price: 14.00, unit: "pack", turnaround: "24h", icon: "Sparkles" },
  { id: "wf-gym", category: "wash-fold", name: "Gym & Performance Wear Bag (4kg)", price: 16.00, unit: "bag", turnaround: "24h", icon: "Activity" },

  // Dry Cleaning
  { id: "dc-2pc-suit", category: "dry-clean", name: "2-Piece Business Suit (Jacket + Trousers)", price: 19.50, unit: "suit", turnaround: "24h", icon: "Briefcase", popular: true },
  { id: "dc-3pc-suit", category: "dry-clean", name: "3-Piece Tuxedo / Suit", price: 26.00, unit: "suit", turnaround: "48h", icon: "Award" },
  { id: "dc-jacket", category: "dry-clean", name: "Blazer / Suit Jacket", price: 11.50, unit: "item", turnaround: "24h", icon: "Shirt" },
  { id: "dc-dress-std", category: "dry-clean", name: "Day Dress / Midi Dress", price: 15.00, unit: "item", turnaround: "24h", icon: "Sparkles", popular: true },
  { id: "dc-dress-evening", category: "dry-clean", name: "Evening Gown / Silk Gown", price: 28.00, unit: "item", turnaround: "48h", icon: "Sparkles" },
  { id: "dc-coat-wool", category: "dry-clean", name: "Overcoat / Heavy Wool Trench", price: 24.00, unit: "item", turnaround: "48h", icon: "Shield" },
  { id: "dc-sweater", category: "dry-clean", name: "Cashmere / Merino Knitwear", price: 12.50, unit: "item", turnaround: "24h", icon: "Feather" },
  { id: "dc-trousers", category: "dry-clean", name: "Dress Trousers / Slacks", price: 9.00, unit: "item", turnaround: "24h", icon: "Layers" },

  // Wash & Iron & Mix Ironing
  { id: "wi-mix-ironing", category: "wash-iron", name: "Mix Ironing (per kg)", price: 8.00, unit: "kg", hint: "Weighed right at your doorstep for fair, exact pricing", turnaround: "24h", icon: "CheckCircle", popular: true },
  { id: "wi-wash-and-iron", category: "wash-iron", name: "Wash & Iron (per kg)", price: 10.00, unit: "kg", hint: "Weighed right at your doorstep for fair, exact pricing", turnaround: "24h", icon: "Shirt", popular: true },
  { id: "wi-shirt-hang", category: "wash-iron", name: "Dress Shirt (Washed & Hung)", price: 3.50, unit: "shirt", turnaround: "24h", icon: "Shirt" },
  { id: "wi-shirt-fold", category: "wash-iron", name: "Dress Shirt (Washed & Folded)", price: 4.20, unit: "shirt", turnaround: "24h", icon: "Folder" },
  { id: "wi-iron-only", category: "wash-iron", name: "Press & Steam Iron Only (Shirt/Top)", price: 2.80, unit: "item", turnaround: "24h", icon: "CheckCircle" },
  { id: "wi-trousers-press", category: "wash-iron", name: "Trousers / Chinos (Washed & Pressed)", price: 6.50, unit: "pair", turnaround: "24h", icon: "Sliders" },
  { id: "wi-linen-shirt", category: "wash-iron", name: "Linen Shirt (Delicate Steam Finish)", price: 5.50, unit: "item", turnaround: "24h", icon: "Wind" },

  // Bedding & Home
  { id: "bed-duvet-single", category: "bedding-duvets", name: "Single / Twin Duvet (Deep Sanitize)", price: 22.00, unit: "item", turnaround: "48h", icon: "Bed" },
  { id: "bed-duvet-king", category: "bedding-duvets", name: "King / Super King Feather Duvet", price: 34.00, unit: "item", turnaround: "48h", icon: "BedDouble", popular: true },
  { id: "bed-sheet-set", category: "bedding-duvets", name: "Bedsheet & 2 Pillowcases Set", price: 16.50, unit: "set", turnaround: "24h", icon: "Layers" },
  { id: "bed-blanket", category: "bedding-duvets", name: "Heavy Wool / Fleece Blanket", price: 19.00, unit: "item", turnaround: "48h", icon: "Box" },
  { id: "bed-curtain", category: "bedding-duvets", name: "Curtain Panel Dry Clean (Per kg)", price: 12.00, unit: "kg", turnaround: "48h", icon: "Grid" },

  // Shoes & Leather
  { id: "sh-sneaker-basic", category: "shoes-leather", name: "Classic Sneaker Deep Cleaning", price: 29.00, unit: "pair", turnaround: "72h", icon: "Footprints", popular: true },
  { id: "sh-luxury-shoe", category: "shoes-leather", name: "Luxury / Suede Shoe Spa & Protection", price: 42.00, unit: "pair", turnaround: "72h", icon: "Award" },
  { id: "sh-boots", category: "shoes-leather", name: "Leather Boots Conditioning & Clean", price: 48.00, unit: "pair", turnaround: "72h", icon: "Shield" },
  { id: "sh-bag-spa", category: "shoes-leather", name: "Designer Handbag Cleaning & Color Refresh", price: 65.00, unit: "bag", turnaround: "5 days", icon: "Briefcase" },

  // Alterations & Tailoring
  { id: "alt-hemming", category: "repairs-alterations", name: "Trouser / Jeans Hemming", price: 14.00, unit: "pair", turnaround: "48h", icon: "Scissors", popular: true },
  { id: "alt-waist", category: "repairs-alterations", name: "Waist Adjustment (Take in / Let out)", price: 19.00, unit: "item", turnaround: "48h", icon: "Sliders" },
  { id: "alt-zip", category: "repairs-alterations", name: "Zipper Replacement (Jacket / Trousers)", price: 18.00, unit: "item", turnaround: "48h", icon: "Check" },
  { id: "alt-button", category: "repairs-alterations", name: "Button Stitching & Reinforcement (5 pcs)", price: 8.00, unit: "set", turnaround: "24h", icon: "PlusCircle" }
];

export const howItWorksSteps = [
  {
    step: "01",
    title: "Book Online in 60s",
    subtitle: "Select items or quick-bag pickup, choose your 1-hour collection and delivery windows.",
    icon: "Smartphone",
    badge: "Effortless",
    details: ["Instant automated confirmation", "Custom care preferences (e.g. starch, scents)", "Contactless pickup option"]
  },
  {
    step: "02",
    title: "We Collect at Doorstep",
    subtitle: "Our friendly electric-van driver picks up your laundry. We bring free reusable smart bags.",
    icon: "Truck",
    badge: "Free Pickup",
    details: ["Live driver tracking on map", "Digital barcode tagging for each item", "Weight & item verification"]
  },
  {
    step: "03",
    title: "Eco-Friendly Master Clean",
    subtitle: "Processed in state-of-the-art facilities using 100% perc-free non-toxic solvents & WetCare.",
    icon: "Sparkles",
    badge: "Hospital Grade",
    details: ["Fabric-safe ozone sanitization", "Hand-finished steam pressing", "3-stage quality inspection"]
  },
  {
    step: "04",
    title: "Fresh Delivery in 24 Hours",
    subtitle: "Your pristine, fresh garments are returned right on schedule, hung or crisply folded.",
    icon: "Clock",
    badge: "Guaranteed",
    details: ["Hanger recycling program", "Delivered in breathable garment covers", "100% Happiness Guarantee"]
  }
];

export const beforeAfterComparison = [
  {
    id: "coffee-suit",
    title: "Coffee Stain on Cashmere Blazer",
    service: "Eco Dry Cleaning & Hand Spotting",
    turnaround: "24 Hours",
    beforeText: "Stubborn Espresso & Milk Stain",
    afterText: "100% Fabric Restored, Zero Discoloration",
    beforeImg: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=700&q=80",
    afterImg: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "silk-dress",
    title: "Red Wine on Silk Evening Dress",
    service: "Delicate WetCare & Enzyme Treatment",
    turnaround: "36 Hours",
    beforeText: "Deep Red Wine Penetration",
    afterText: "Lustrous Silk Texture Preserved",
    beforeImg: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=80",
    afterImg: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "designer-sneakers",
    title: "Mud & Yellowed Midsole on Luxury Sneakers",
    service: "Ultrasonic Sneaker Spa & Midsole De-Oxidation",
    turnaround: "48 Hours",
    beforeText: "Oxidized Midsoles & Heavy Dirt",
    afterText: "Factory-Fresh Crisp White Finish",
    beforeImg: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=700&q=80",
    afterImg: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=700&q=80"
  }
];

export const ecoStats = [
  { value: "70%", label: "Water Saved", desc: "Advanced water filtration & closed-loop recycling systems" },
  { value: "0%", label: "Perchloroethylene", desc: "100% Perc-free, non-toxic, dermatologically tested solvents" },
  { value: "100%", label: "Electric Fleet", desc: "Zero-emission collection & delivery in metropolitan zones" },
  { value: "500k+", label: "Single-Use Plastics Saved", desc: "With our reusable smart garment bags & hanger return loop" }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Senior Director, Canary Wharf",
    location: "London, UK",
    rating: 5,
    date: "2 days ago",
    service: "Dry Cleaning & Shirt Press",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    comment: "DryClean Plus is a lifesaver. As a busy executive, I don't have time for laundry. The driver arrives strictly inside the 1-hour window, and my suits return looking sharper than when I bought them!"
  },
  {
    id: 2,
    name: "Marcus Vance",
    role: "Architect & Partner",
    location: "Manchester, UK",
    rating: 5,
    date: "1 week ago",
    service: "Wash & Fold + Duvet Cleaning",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    comment: "The 24h turnaround for king-size duvets and sheets is unmatched. Smells fresh, soft, with zero artificial chemical odor. The live tracking app shows exactly where the van is."
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Fashion Stylist",
    location: "Kensington, London",
    rating: 5,
    date: "3 days ago",
    service: "Delicate Silk Gown & Sneaker Spa",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    comment: "I trust DryClean Plus with vintage couture and luxury designer pieces that normal dry cleaners refuse to touch. Their WetCare enzyme treatment is pure wizardry!"
  },
  {
    id: 4,
    name: "David Chen",
    role: "Tech Entrepreneur",
    location: "Birmingham, UK",
    rating: 5,
    date: "5 days ago",
    service: "Weekly Plus Member",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    comment: "Switched to their Plus Membership 6 months ago. Unlimited free deliveries, priority slots, and 15% discount. I haven't touched a washing machine since."
  }
];

export const coverageAreas = [
  { city: "Central London", postcodes: "EC1, EC2, EC3, EC4, WC1, WC2, W1, SW1", turnaround: "24h Standard & 6h Express", status: "Active" },
  { city: "North & West London", postcodes: "NW1, NW3, NW8, W2, W8, W11, W14", turnaround: "24h Standard", status: "Active" },
  { city: "South & East London", postcodes: "SE1, SE11, SE16, E1, E14, SW3, SW7", turnaround: "24h Standard", status: "Active" },
  { city: "Greater Manchester", postcodes: "M1, M2, M3, M4, M15, M50", turnaround: "24h Standard", status: "Active" },
  { city: "Birmingham Metro", postcodes: "B1, B2, B3, B4, B5, B15", turnaround: "24h Standard", status: "Active" },
  { city: "Edinburgh & Glasgow", postcodes: "EH1, EH2, EH3, G1, G2, G3", turnaround: "24h Standard", status: "Active" }
];

export const b2bIndustries = [
  {
    title: "Hotels & Luxury Airbnbs",
    description: "Premium high-thread bed linens, bathrobes, fluffy towels, and guest laundry with guaranteed same-day turnaround.",
    icon: "Building2",
    features: ["Dedicated account manager", "Daily scheduled collections", "Linen inventory tracking"]
  },
  {
    title: "Spas, Wellness & Salons",
    description: "Anti-bacterial ozone disinfection for massage towels, robes, and spa sheets that preserves fabric softness.",
    icon: "Sparkles",
    features: ["Oil & lotion stain breakdown", "Hypoallergenic sanitization", "Bulk volume pricing"]
  },
  {
    title: "Corporate & Uniforms",
    description: "Crisp uniform care for airlines, hospitality staff, security, corporate offices, and retail chains.",
    icon: "Briefcase",
    features: ["Employee allowance vouchers", "Barcoded itemized invoicing", "Direct desk delivery"]
  },
  {
    title: "Gyms & Athletic Clubs",
    description: "High-volume sweat & odor neutralization for athletic apparel, microfiber towels, and sports team kits.",
    icon: "Dumbbell",
    features: ["Thermal enzyme washing", "Quick 12-hour turnaround", "Monthly subscription billing"]
  }
];

export const membershipTiers = [
  {
    id: "payg",
    name: "Pay As You Go",
    tagline: "For occasional laundry and seasonal dry cleaning",
    price: "£0",
    period: "forever free",
    badge: "Flexible",
    features: [
      "Standard 24h & 48h turnaround",
      "Pay only for what you clean",
      "Free collection & delivery on orders over £20",
      "Live driver tracking & SMS updates",
      "Standard customer support"
    ],
    ctaText: "Get Started Free",
    popular: false
  },
  {
    id: "plus",
    name: "DryClean Plus Club",
    tagline: "For busy households & professionals wanting effortless laundry",
    price: "£14.99",
    period: "per month",
    badge: "Most Value • Save £40/mo",
    features: [
      "UNLIMITED Free Collection & Delivery (No min order)",
      "15% Discount on all dry cleaning & alterations",
      "Priority 1-hour pickup & delivery time slots",
      "2 Complimentary Luxury Reusable Laundry Hampers (£25 value)",
      "Free Starch, Fragrance-Free & Hypoallergenic add-ons",
      "Priority VIP phone & WhatsApp concierge support"
    ],
    ctaText: "Join Plus Club (14-Day Free Trial)",
    popular: true
  }
];

export const faqsData = [
  {
    category: "How It Works",
    items: [
      {
        q: "Do I need to separate my laundry before pickup?",
        a: "Not at all! You can hand over your garments in any regular bag or laundry basket. Our facility sorting specialists will inspect every item, read care labels, and separate whites, colors, delicates, and dry clean-only pieces."
      },
      {
        q: "How does the pickup and delivery timing work?",
        a: "When booking, you select a convenient 1-hour collection and delivery window between 7:00 AM and 10:00 PM, 7 days a week. You'll receive real-time driver GPS tracking and SMS alerts when we are 15 minutes away."
      },
      {
        q: "Can I leave my laundry with concierge or on my porch?",
        a: "Yes! During checkout, select 'Contactless / Concierge Pickup' and write down your instructions (e.g. 'Leave with front desk receptionist' or 'In porch parcel box')."
      }
    ]
  },
  {
    category: "Services & Quality",
    items: [
      {
        q: "What makes your dry cleaning eco-friendly?",
        a: "We are 100% perchloroethylene (perc) free. Traditional dry cleaners use toxic perc which harms fabrics, the environment, and health. We use closed-loop WetCare® technology and biodegradable, odorless GreenEarth® solvents."
      },
      {
        q: "What if a stubborn stain cannot be removed?",
        a: "Our certified stain masters treat each stain up to 3 separate cycles with targeted enzymatic spotters. If any item fails our final quality inspection, we will re-clean it free of charge under our 100% Clean Guarantee."
      },
      {
        q: "Do you clean luxury designer brands and delicate silks?",
        a: "Yes! We specialize in designer wear (Gucci, Prada, Chanel, Burberry, etc.), cashmere, wedding gowns, leather, and suede with delicate hand-finishing."
      }
    ]
  },
  {
    category: "Pricing & Billing",
    items: [
      {
        q: "When will my card be charged?",
        a: "We validate your card with a temporary £0 hold when booking. Your card is only charged after your items are weighed/counted and verified at our cleaning facility."
      },
      {
        q: "What is the minimum order value?",
        a: "Our standard minimum order is £20. For DryClean Plus Club members, there is NO minimum order threshold and delivery is always 100% free."
      },
      {
        q: "Are there any hidden service or collection fees?",
        a: "Zero hidden fees! All prices listed on our transparent price calculator include collection, professional cleaning, packaging, and scheduled return delivery."
      }
    ]
  }
];

export const demoOrderData = {
  orderId: "DC-8492",
  customerName: "Alexandre Laurent",
  phone: "+44 7700 900482",
  address: "Flat 14B, Royal Wharf Riverside, London E16 2GY",
  pickupTime: "Today, 08:30 AM (Completed)",
  deliveryTime: "Tomorrow, 06:00 PM - 07:00 PM",
  driverName: "Daniel K. (Electric Van #04)",
  driverPhone: "+44 7700 900199",
  driverRating: 4.96,
  status: "cleaning", // 'picked_up', 'cleaning', 'quality_check', 'out_for_delivery', 'delivered'
  statusStep: 2, // 0 to 4
  items: [
    { name: "2-Piece Business Suit (Navy)", qty: 2, price: 39.00 },
    { name: "Dress Shirts (Washed & Hung)", qty: 5, price: 17.50 },
    { name: "Wash & Fold Standard Bag (6kg)", qty: 1, price: 18.50 },
    { name: "Cashmere Sweater (Cream)", qty: 1, price: 12.50 }
  ],
  subtotal: 87.50,
  discount: -13.12, // Plus member 15% discount
  deliveryFee: 0.00,
  total: 74.38,
  timeline: [
    { step: "Order Confirmed", time: "Aug 16, 07:15 AM", completed: true, desc: "Booking scheduled and driver assigned" },
    { step: "Picked Up by Driver", time: "Aug 16, 08:32 AM", completed: true, desc: "Items collected in smart barcoded hamper" },
    { step: "Eco-Cleaning & Steam Press", time: "Aug 16, 11:20 AM", completed: true, current: true, desc: "Gentle WetCare wash & hand steam finishing in progress" },
    { step: "Quality & Packaging Inspection", time: "Est. Aug 16, 03:00 PM", completed: false, desc: "Triple-point fabric & button check" },
    { step: "Out for 24h Delivery", time: "Est. Aug 17, 06:00 PM", completed: false, desc: "Driver Daniel will arrive at your door" }
  ]
};
