export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  featured?: boolean;
}

export const products: Product[] = [
  // Snacks
  {
    id: "snack-1",
    name: "Classic Potato Chips",
    description: "Crispy, salty potato chips - perfect for any time",
    price: 3.99,
    category: "snacks",
    image: "/images/products/chips.jpg",
    featured: true,
  },
  {
    id: "snack-2",
    name: "Mixed Nuts",
    description: "Premium roasted mixed nuts",
    price: 5.99,
    category: "snacks",
    image: "/images/products/nuts.jpg",
  },
  {
    id: "snack-3",
    name: "Cheese Crackers",
    description: "Delicious cheese-flavored crackers",
    price: 2.99,
    category: "snacks",
    image: "/images/products/crackers.jpg",
  },
  {
    id: "snack-4",
    name: "Pretzels",
    description: "Crunchy salted pretzels",
    price: 3.49,
    category: "snacks",
    image: "/images/products/pretzels.jpg",
  },

  // Beverages
  {
    id: "bev-1",
    name: "Cola Soda",
    description: "Refreshing cola soft drink",
    price: 2.49,
    category: "beverages",
    image: "/images/products/cola.jpg",
    featured: true,
  },
  {
    id: "bev-2",
    name: "Orange Juice",
    description: "100% pure orange juice",
    price: 4.99,
    category: "beverages",
    image: "/images/products/oj.jpg",
  },
  {
    id: "bev-3",
    name: "Bottled Water",
    description: "Pure spring water, 500ml",
    price: 1.49,
    category: "beverages",
    image: "/images/products/water.jpg",
  },
  {
    id: "bev-4",
    name: "Energy Drink",
    description: "Boost your energy with this refreshing drink",
    price: 3.99,
    category: "beverages",
    image: "/images/products/energy.jpg",
  },

  // Fresh Food
  {
    id: "fresh-1",
    name: "Turkey Sandwich",
    description: "Fresh turkey sandwich with lettuce and tomato",
    price: 6.99,
    category: "fresh-food",
    image: "/images/products/sandwich.jpg",
    featured: true,
  },
  {
    id: "fresh-2",
    name: "Garden Salad",
    description: "Fresh mixed greens with dressing",
    price: 5.99,
    category: "fresh-food",
    image: "/images/products/salad.jpg",
  },
  {
    id: "fresh-3",
    name: "Hot Dog",
    description: "Classic hot dog with all the fixings",
    price: 3.99,
    category: "fresh-food",
    image: "/images/products/hotdog.jpg",
  },
  {
    id: "fresh-4",
    name: "Breakfast Burrito",
    description: "Eggs, cheese, and bacon wrapped in a tortilla",
    price: 5.49,
    category: "fresh-food",
    image: "/images/products/burrito.jpg",
  },

  // Dairy
  {
    id: "dairy-1",
    name: "Whole Milk",
    description: "Fresh whole milk, 1 gallon",
    price: 4.99,
    category: "dairy",
    image: "/images/products/milk.jpg",
    featured: true,
  },
  {
    id: "dairy-2",
    name: "Ice Cream Pint",
    description: "Premium vanilla ice cream",
    price: 5.99,
    category: "dairy",
    image: "/images/products/icecream.jpg",
  },
  {
    id: "dairy-3",
    name: "Cheese Slices",
    description: "American cheese slices, 12 pack",
    price: 3.99,
    category: "dairy",
    image: "/images/products/cheese.jpg",
  },
  {
    id: "dairy-4",
    name: "Yogurt Cup",
    description: "Creamy strawberry yogurt",
    price: 1.99,
    category: "dairy",
    image: "/images/products/yogurt.jpg",
  },

  // Candy
  {
    id: "candy-1",
    name: "Chocolate Bar",
    description: "Rich milk chocolate bar",
    price: 2.49,
    category: "candy",
    image: "/images/products/chocolate.jpg",
    featured: true,
  },
  {
    id: "candy-2",
    name: "Gummy Bears",
    description: "Assorted fruit-flavored gummy bears",
    price: 2.99,
    category: "candy",
    image: "/images/products/gummies.jpg",
  },
  {
    id: "candy-3",
    name: "Hard Candies",
    description: "Classic assorted hard candies",
    price: 1.99,
    category: "candy",
    image: "/images/products/hardcandy.jpg",
  },

  // Essentials
  {
    id: "ess-1",
    name: "Pain Reliever",
    description: "Over-the-counter pain relief tablets",
    price: 7.99,
    category: "essentials",
    image: "/images/products/medicine.jpg",
  },
  {
    id: "ess-2",
    name: "Toothpaste",
    description: "Mint-flavored toothpaste",
    price: 3.99,
    category: "essentials",
    image: "/images/products/toothpaste.jpg",
  },
  {
    id: "ess-3",
    name: "Hand Sanitizer",
    description: "Antibacterial hand sanitizer",
    price: 2.99,
    category: "essentials",
    image: "/images/products/sanitizer.jpg",
  },
];

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((product) => product.category === categorySlug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
