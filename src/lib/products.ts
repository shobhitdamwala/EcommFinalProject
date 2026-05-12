export type ProductReview = {
  id: number;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
};

export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  gallery: string[];
  rating: number;
  reviews: number;
  badge?: string;
  description: string;
  longDescription: string;
  highlights: string[];
  materials: string[];
  sizes: string[];
  colors: string[];
  shipping: string[];
  reviewList: ProductReview[];
};

export type CartItem = Product & {
  quantity: number;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Tailored City Blazer",
    category: "Mens",
    price: 89,
    originalPrice: 115,
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.8,
    reviews: 124,
    badge: "Best seller",
    description:
      "Sharp structure, lightweight feel, and a clean finish for polished daily wear.",
    longDescription:
      "A modern blazer designed for everyday confidence. The Tailored City Blazer balances refined structure with a lighter drape, making it easy to style for work, events, and elevated casual looks without feeling too formal.",
    highlights: [
      "Modern tailored silhouette",
      "Lightweight all-day layering",
      "Structured shoulders with soft movement",
    ],
    materials: ["68% polyester", "28% rayon", "4% elastane"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Midnight", "Stone", "Charcoal"],
    shipping: [
      "Ships in 1-2 business days",
      "Free returns within 14 days",
      "Premium gift wrap available",
    ],
    reviewList: [
      {
        id: 101,
        author: "James R.",
        rating: 5,
        title: "Excellent fit",
        comment:
          "The structure feels premium and the fit is clean without being too stiff.",
        date: "Apr 14, 2026",
      },
      {
        id: 102,
        author: "Noah P.",
        rating: 4,
        title: "Great for office wear",
        comment:
          "Easy to pair with trousers or denim. Lightweight enough for long days.",
        date: "Mar 28, 2026",
      },
    ],
  },
  {
    id: 2,
    name: "Weekend Linen Shirt",
    category: "Mens",
    price: 54,
    image:
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.6,
    reviews: 76,
    description:
      "Breathable linen texture with an easy silhouette built for relaxed styling.",
    longDescription:
      "A warm-weather essential with relaxed polish. This linen shirt is breathable, soft on the skin, and easy to wear open over a tee or buttoned up for clean off-duty looks.",
    highlights: [
      "Breathable linen weave",
      "Relaxed everyday profile",
      "Easy layering piece for travel",
    ],
    materials: ["100% linen"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Sand", "White", "Olive"],
    shipping: [
      "Ships in 1-2 business days",
      "Free exchanges on size changes",
      "Care guide included",
    ],
    reviewList: [
      {
        id: 201,
        author: "Ethan M.",
        rating: 5,
        title: "Perfect summer shirt",
        comment:
          "Feels airy and premium. I’ve worn it repeatedly and it only gets better.",
        date: "Apr 08, 2026",
      },
      {
        id: 202,
        author: "Leo W.",
        rating: 4,
        title: "Clean relaxed look",
        comment:
          "Great shape and easy to style. Slightly roomy in the best way.",
        date: "Mar 11, 2026",
      },
    ],
  },
  {
    id: 3,
    name: "Silhouette Midi Dress",
    category: "Womens",
    price: 96,
    originalPrice: 128,
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.9,
    reviews: 188,
    badge: "New arrival",
    description:
      "Fluid movement, flattering shape, and refined detail made for statement moments.",
    longDescription:
      "The Silhouette Midi Dress is designed to feel elegant without trying too hard. With a graceful drape and defined waist, it transitions from day events to evening plans with ease.",
    highlights: [
      "Elegant midi-length shape",
      "Soft drape with flattering structure",
      "Dress-up or dress-down versatility",
    ],
    materials: ["92% viscose", "8% elastane"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Plum", "Black", "Sage"],
    shipping: [
      "Ships in 24 hours",
      "Complimentary returns within 14 days",
      "Delicate-care instructions included",
    ],
    reviewList: [
      {
        id: 301,
        author: "Ava T.",
        rating: 5,
        title: "So flattering",
        comment:
          "The shape is beautiful and the fabric moves really well. Feels elevated instantly.",
        date: "Apr 18, 2026",
      },
      {
        id: 302,
        author: "Mia L.",
        rating: 5,
        title: "Beautiful quality",
        comment:
          "Excellent finish and the fit was exactly what I hoped for.",
        date: "Mar 30, 2026",
      },
    ],
  },
  {
    id: 4,
    name: "Everyday Knit Set",
    category: "Womens",
    price: 72,
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.7,
    reviews: 102,
    description:
      "Soft-touch texture and elevated comfort with a clean modern profile.",
    longDescription:
      "A coordinated knit set designed for modern comfort. It balances softness and polish, making it an easy choice for travel, coffee runs, or styled everyday wear.",
    highlights: [
      "Soft knit texture",
      "Relaxed but elevated silhouette",
      "Easy matching set styling",
    ],
    materials: ["55% cotton", "35% acrylic", "10% nylon"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Oat", "Slate", "Rosewood"],
    shipping: [
      "Ships in 1-2 business days",
      "Easy returns",
      "Packaging made from recycled materials",
    ],
    reviewList: [
      {
        id: 401,
        author: "Harper D.",
        rating: 5,
        title: "Comfort and style",
        comment:
          "This is the set I keep reaching for. Looks put together with no effort.",
        date: "Apr 05, 2026",
      },
      {
        id: 402,
        author: "Ella S.",
        rating: 4,
        title: "Very wearable",
        comment:
          "Soft, cozy, and still polished enough to wear out. Great everyday piece.",
        date: "Mar 19, 2026",
      },
    ],
  },
  {
    id: 5,
    name: "Playground Denim Jacket",
    category: "Kids",
    price: 42,
    image:
      "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.5,
    reviews: 64,
    description:
      "Durable layers and easy comfort for active days full of movement and fun.",
    longDescription:
      "A playful classic reworked for everyday adventure. This denim jacket is sturdy enough for active kids while staying comfortable and easy to layer over tees and knits.",
    highlights: [
      "Durable outer layer",
      "Comfortable fit for movement",
      "Easy to pair with everyday outfits",
    ],
    materials: ["100% cotton denim"],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    colors: ["Sky Blue", "Indigo"],
    shipping: [
      "Ships in 1-2 business days",
      "Machine-wash friendly",
      "Size exchange support available",
    ],
    reviewList: [
      {
        id: 501,
        author: "Sophia K.",
        rating: 5,
        title: "My kid loves it",
        comment:
          "Great quality and holds up well. Easy layer for cooler mornings.",
        date: "Apr 02, 2026",
      },
      {
        id: 502,
        author: "Lucas B.",
        rating: 4,
        title: "Nice fit",
        comment:
          "Looks great and feels durable. Slightly roomy which works well for layering.",
        date: "Mar 09, 2026",
      },
    ],
  },
  {
    id: 6,
    name: "Mini Explorer Set",
    category: "Kids",
    price: 38,
    originalPrice: 49,
    image:
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.8,
    reviews: 51,
    badge: "Limited drop",
    description:
      "Soft essentials with playful energy, ready for school, weekends, and travel.",
    longDescription:
      "A coordinated kids set built around softness, flexibility, and playful detail. It’s easy to wear, easy to wash, and designed for high-energy days.",
    highlights: [
      "Soft coordinated pieces",
      "Movement-friendly comfort",
      "Limited seasonal colorway",
    ],
    materials: ["95% cotton", "5% elastane"],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    colors: ["Sunrise", "Teal"],
    shipping: [
      "Ships in 1-2 business days",
      "Free size swap within 7 days",
      "Gift-ready packaging available",
    ],
    reviewList: [
      {
        id: 601,
        author: "Emily N.",
        rating: 5,
        title: "Great value set",
        comment:
          "Soft and practical, and the colors are even better in person.",
        date: "Apr 01, 2026",
      },
      {
        id: 602,
        author: "Ben C.",
        rating: 4,
        title: "Good everyday outfit",
        comment:
          "Nice fit and very wearable. Washes well too.",
        date: "Mar 14, 2026",
      },
    ],
  },
  {
    id: 7,
    name: "Classic Leather Loafers",
    category: "Mens",
    price: 110,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1549298916-f52d724204b4?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.7,
    reviews: 91,
    description:
      "A versatile finish that moves seamlessly from office styling to evening looks.",
    longDescription:
      "Classic loafers with a sleek profile and polished finish. Comfortable enough for daily wear while still bringing a refined final touch to dressed-up looks.",
    highlights: [
      "Polished leather finish",
      "Comfortable everyday sole",
      "Versatile office-to-evening styling",
    ],
    materials: ["Leather upper", "Rubber sole", "Padded insole"],
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["Black", "Espresso"],
    shipping: [
      "Ships in 2 business days",
      "Protective dust bag included",
      "Free returns within 14 days",
    ],
    reviewList: [
      {
        id: 701,
        author: "Daniel J.",
        rating: 5,
        title: "Premium feel",
        comment:
          "Looks sharp, fits well, and feels much more expensive than it is.",
        date: "Apr 07, 2026",
      },
      {
        id: 702,
        author: "Chris A.",
        rating: 4,
        title: "Very clean design",
        comment:
          "Comfortable after a short break-in period. Great shape overall.",
        date: "Mar 26, 2026",
      },
    ],
  },
  {
    id: 8,
    name: "Modern Shoulder Bag",
    category: "Womens",
    price: 84,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.9,
    reviews: 143,
    description:
      "Minimal structure with standout presence and enough room for daily essentials.",
    longDescription:
      "A structured shoulder bag that feels modern and polished. The clean lines and practical storage make it a statement piece you can carry every day.",
    highlights: [
      "Structured minimalist shape",
      "Fits daily essentials comfortably",
      "Polished hardware accents",
    ],
    materials: ["Vegan leather", "Microfiber lining", "Metal hardware"],
    sizes: ["One size"],
    colors: ["Ivory", "Mocha", "Black"],
    shipping: [
      "Ships in 24 hours",
      "Dust bag included",
      "Easy 14-day returns",
    ],
    reviewList: [
      {
        id: 801,
        author: "Grace H.",
        rating: 5,
        title: "Looks so chic",
        comment:
          "Beautiful finish and the size is perfect for daily essentials.",
        date: "Apr 10, 2026",
      },
      {
        id: 802,
        author: "Olivia M.",
        rating: 5,
        title: "Love the shape",
        comment:
          "Structured in a good way and very easy to style.",
        date: "Mar 27, 2026",
      },
    ],
  },
  {
    id: 9,
    name: "Cloud Runner Sneakers",
    category: "Unisex",
    price: 68,
    originalPrice: 82,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.6,
    reviews: 119,
    description:
      "Flexible comfort and a sporty profile designed for all-day city movement.",
    longDescription:
      "A light, versatile sneaker built for comfort and clean everyday style. The Cloud Runner blends soft support with a sporty low-profile look that works across outfits.",
    highlights: [
      "Lightweight cushioned comfort",
      "Breathable upper construction",
      "Daily wear versatility",
    ],
    materials: ["Mesh upper", "Foam midsole", "Rubber outsole"],
    sizes: ["38", "39", "40", "41", "42", "43"],
    colors: ["White", "Silver", "Graphite"],
    shipping: [
      "Ships in 1-2 business days",
      "Free returns on unworn pairs",
      "Care cloth included",
    ],
    reviewList: [
      {
        id: 901,
        author: "Mason T.",
        rating: 5,
        title: "Super comfortable",
        comment:
          "Great cushioning and easy to wear for long walks or errands.",
        date: "Apr 16, 2026",
      },
      {
        id: 902,
        author: "Zoe K.",
        rating: 4,
        title: "Nice everyday pair",
        comment:
          "Comfortable and lightweight. Works well with a lot of outfits.",
        date: "Mar 22, 2026",
      },
    ],
  },
  {
    id: 10,
    name: "Layered Winter Hoodie",
    category: "Kids",
    price: 46,
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
    ],
    rating: 4.7,
    reviews: 58,
    description:
      "Warm fleece interior and a playful relaxed fit for cooler-weather comfort.",
    longDescription:
      "A cozy hoodie built for colder days, with a soft brushed interior and easy fit that makes it perfect for school, travel, and weekend layering.",
    highlights: [
      "Soft fleece interior",
      "Warm but easy to move in",
      "Relaxed fit for layering",
    ],
    materials: ["80% cotton", "20% polyester fleece"],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    colors: ["Berry", "Navy", "Heather Grey"],
    shipping: [
      "Ships in 1-2 business days",
      "Machine washable",
      "Easy gift option available",
    ],
    reviewList: [
      {
        id: 1001,
        author: "Charlotte E.",
        rating: 5,
        title: "Very cozy",
        comment:
          "Warm, soft, and easy to wash. Great everyday hoodie for colder days.",
        date: "Apr 03, 2026",
      },
      {
        id: 1002,
        author: "Henry V.",
        rating: 4,
        title: "Good winter layer",
        comment:
          "Comfortable and roomy enough to wear over other clothes.",
        date: "Mar 13, 2026",
      },
    ],
  },
];

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export function getProductById(id: number) {
  return products.find((product) => product.id === id);
}

export function getRelatedProducts(currentId: number, category: string, limit = 4) {
  const sameCategory = products.filter(
    (product) => product.id !== currentId && product.category === category,
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const fallback = products.filter(
    (product) =>
      product.id !== currentId &&
      !sameCategory.some((relatedProduct) => relatedProduct.id === product.id),
  );

  return [...sameCategory, ...fallback].slice(0, limit);
}
