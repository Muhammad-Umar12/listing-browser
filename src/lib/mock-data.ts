export type Listing = {
  id: string;
  title: string;
  category: string;
  price: number;
  description: string;
};

export const listings: Listing[] = [
  { id: "1", title: "Wireless Headphones", category: "Electronics", price: 4500, description: "Comfortable wireless headphones for study and travel." },
  { id: "2", title: "Laptop Backpack", category: "Accessories", price: 2800, description: "A durable backpack with space for a laptop." },
  { id: "3", title: "Programming Fundamentals", category: "Books", price: 1200, description: "A beginner-friendly programming book." },
  { id: "4", title: "Wireless Mouse", category: "Electronics", price: 1600, description: "A compact mouse for everyday use." },
  { id: "5", title: "Water Bottle", category: "Accessories", price: 650, description: "Reusable bottle for campus." },
  { id: "6", title: "Database Systems", category: "Books", price: 1800, description: "A reference book for database students." }
];

export function formatPrice(price: number) {
  return `Rs. ${price.toLocaleString("en-PK")}`;
}

export const categories = ["All", "Electronics", "Accessories", "Books"];