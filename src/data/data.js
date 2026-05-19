// Hero section food images
export const heroImages = [
  { id: 1, img: "/images/pizza.png", alt: "Delicious Pizza" },
  { id: 2, img: "/images/burger.png", alt: "Gourmet Burger" },
  { id: 3, img: "/images/sushi.png", alt: "Fresh Sushi" },
];

// Food categories
export const categories = [
  { id: 1, name: "Pizza", icon: "🍕" },
  { id: 2, name: "Burger", icon: "🍔" },
  { id: 3, name: "Sushi", icon: "🍣" },
  { id: 4, name: "Desserts", icon: "🍰" },
  { id: 5, name: "Coffee", icon: "☕" },
  { id: 6, name: "Drinks", icon: "🍹" },
];

// Popular restaurants / food places (now using the 20 Indian dishes provided)
export const restaurants = [
  { id: 1, name: "Butter Chicken", price: 299, img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398", rating: 4.8, deliveryTime: "30-45 min", tags: ["North Indian", "Curry"] },
  { id: 2, name: "Paneer Tikka", price: 249, img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8", rating: 4.5, deliveryTime: "25-35 min", tags: ["Starter", "Tandoor"] },
  { id: 3, name: "Biryani", price: 349, img: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a", rating: 4.9, deliveryTime: "40-55 min", tags: ["Mughlai", "Rice"] },
  { id: 4, name: "Masala Dosa", price: 149, img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976", rating: 4.6, deliveryTime: "20-30 min", tags: ["South Indian", "Breakfast"] },
  { id: 5, name: "Chole Bhature", price: 179, img: "https://images.unsplash.com/photo-1626132647523-66d5087e5db8", rating: 4.7, deliveryTime: "25-35 min", tags: ["Punjabi", "Street Food"] },
  { id: 6, name: "Pav Bhaji", price: 159, img: "https://images.unsplash.com/photo-1601050690597-df0568f70950", rating: 4.4, deliveryTime: "20-30 min", tags: ["Mumbai", "Street Food"] },
  { id: 7, name: "Rajma Chawal", price: 199, img: "https://images.unsplash.com/photo-1613292443284-8d10ef9383fe", rating: 4.5, deliveryTime: "25-40 min", tags: ["Comfort Food", "North Indian"] },
  { id: 8, name: "Palak Paneer", price: 229, img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7", rating: 4.3, deliveryTime: "30-40 min", tags: ["Healthy", "Vegetarian"] },
  { id: 9, name: "Chicken Curry", price: 279, img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe", rating: 4.6, deliveryTime: "35-50 min", tags: ["Non-Veg", "Gravy"] },
  { id: 10, name: "Samosa", price: 49, img: "https://images.unsplash.com/photo-1601050690117-94f5f6fa7f1b", rating: 4.8, deliveryTime: "15-25 min", tags: ["Snack", "Fried"] },
  { id: 11, name: "Aloo Paratha", price: 119, img: "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db", rating: 4.5, deliveryTime: "25-35 min", tags: ["Breakfast", "Punjabi"] },
  { id: 12, name: "Idli Sambhar", price: 129, img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0", rating: 4.7, deliveryTime: "20-30 min", tags: ["South Indian", "Healthy"] },
  { id: 13, name: "Tandoori Chicken", price: 399, img: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91", rating: 4.9, deliveryTime: "40-55 min", tags: ["Tandoor", "Non-Veg"] },
  { id: 14, name: "Kadhai Paneer", price: 259, img: "https://images.unsplash.com/photo-1631452180539-96aca7d48617", rating: 4.4, deliveryTime: "30-45 min", tags: ["North Indian", "Spicy"] },
  { id: 15, name: "Vada Pav", price: 79, img: "https://images.unsplash.com/photo-1606491956689-2ea866880c84", rating: 4.6, deliveryTime: "15-25 min", tags: ["Mumbai", "Snack"] },
  { id: 16, name: "Dal Makhani", price: 219, img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d", rating: 4.8, deliveryTime: "30-45 min", tags: ["Punjabi", "Rich"] },
  { id: 17, name: "Momos", price: 139, img: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9", rating: 4.7, deliveryTime: "20-35 min", tags: ["Street Food", "Snack"] },
  { id: 18, name: "Fish Curry", price: 329, img: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7", rating: 4.5, deliveryTime: "35-50 min", tags: ["Seafood", "Coastal"] },
  { id: 19, name: "Gulab Jamun", price: 99, img: "https://images.unsplash.com/photo-1605197161470-5d7d3d0f1d02", rating: 4.9, deliveryTime: "15-25 min", tags: ["Dessert", "Sweet"] },
  { id: 20, name: "Jalebi", price: 89, img: "https://images.unsplash.com/photo-1630383249896-424e482df921", rating: 4.6, deliveryTime: "15-25 min", tags: ["Dessert", "Sweet"] }
];

// Cart items (pre-populated for the cart page)
export const cartItems = [
  {
    id: 1,
    name: "Pepperoni Pizza",
    description: "Large • Hand-tossed crust",
    img: "/images/pizza.png",
    price: 22.0,
    quantity: 1,
  },
  {
    id: 2,
    name: "Crispy Chicken Burger",
    description: "Extra pickles • No mayo",
    img: "/images/burger.png",
    price: 14.0,
    quantity: 2,
  },
];

// Suggestion items for "You might also like"
export const suggestions = [
  {
    id: 101,
    name: "French Fries",
    img: "/images/french-fries.png",
    price: 4.5,
  },
  {
    id: 102,
    name: "Iced Cola",
    img: "/images/iced-cola.png",
    price: 2.5,
  },
];

// Checkout order items
export const checkoutItems = [
  {
    id: 1,
    name: "Truffle Mushroom Burger",
    description: "No onions, extra sauce",
    quantity: 1,
    price: 16.5,
  },
  {
    id: 2,
    name: "Sweet Potato Fries",
    description: "",
    quantity: 2,
    price: 11.0,
  },
];

// All menu items (full catalog with id, name, price, img)
export const menuItems = [
  { id: 1, name: "Pepperoni Pizza", price: 22.0, img: "/images/pizza.png" },
  { id: 2, name: "Crispy Chicken Burger", price: 14.0, img: "/images/burger.png" },
  { id: 3, name: "Sakura Sushi Platter", price: 28.0, img: "/images/sushi.png" },
  { id: 4, name: "French Fries", price: 4.5, img: "/images/french-fries.png" },
  { id: 5, name: "Iced Cola", price: 2.5, img: "/images/iced-cola.png" },
  { id: 6, name: "Truffle Mushroom Burger", price: 16.5, img: "/images/restaurant.png" },
  { id: 7, name: "Margherita Pizza", price: 18.0, img: "/images/pizza.png" },
  { id: 8, name: "Classic Cheeseburger", price: 12.0, img: "/images/burger.png" },
  { id: 9, name: "Salmon Nigiri Set", price: 24.0, img: "/images/sushi.png" },
  { id: 10, name: "Sweet Potato Fries", price: 5.5, img: "/images/french-fries.png" },
];
