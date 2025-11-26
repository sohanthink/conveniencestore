export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image?: string;
}

export const categories: Category[] = [
  {
    id: "snacks",
    name: "Snacks & Chips",
    slug: "snacks",
    description: "Chips, crackers, nuts, and tasty snacks",
    image: "/images/categories/snacks.jpg",
  },
  {
    id: "beverages",
    name: "Beverages",
    slug: "beverages",
    description: "Soft drinks, juices, water, and energy drinks",
    image: "/images/categories/beverages.jpg",
  },
  {
    id: "fresh-food",
    name: "Fresh Food",
    slug: "fresh-food",
    description: "Sandwiches, salads, and ready-to-eat meals",
    image: "/images/categories/fresh-food.jpg",
  },
  {
    id: "dairy",
    name: "Dairy & Frozen",
    slug: "dairy",
    description: "Milk, cheese, ice cream, and frozen treats",
    image: "/images/categories/dairy.jpg",
  },
  {
    id: "candy",
    name: "Candy & Sweets",
    slug: "candy",
    description: "Chocolates, gummies, and sweet treats",
    image: "/images/categories/candy.jpg",
  },
  {
    id: "essentials",
    name: "Daily Essentials",
    slug: "essentials",
    description: "Toiletries, medicines, and household items",
    image: "/images/categories/essentials.jpg",
  },
];
