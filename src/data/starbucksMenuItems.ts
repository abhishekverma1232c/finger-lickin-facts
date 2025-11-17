export interface StarbucksMenuItem {
  id: string;
  name: string;
  category: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export const starbucksMenuItems: StarbucksMenuItem[] = [
  // Hot Coffees
  { id: "sb1", name: "Caffè Americano (Grande)", category: "Hot Coffees", calories: 15, protein: 1, carbs: 3, fat: 0 },
  { id: "sb2", name: "Caffè Latte (Grande)", category: "Hot Coffees", calories: 190, protein: 13, carbs: 19, fat: 7 },
  { id: "sb3", name: "Cappuccino (Grande)", category: "Hot Coffees", calories: 140, protein: 10, carbs: 14, fat: 5 },
  { id: "sb4", name: "Caramel Macchiato (Grande)", category: "Hot Coffees", calories: 250, protein: 10, carbs: 34, fat: 7 },
  { id: "sb5", name: "White Chocolate Mocha (Grande)", category: "Hot Coffees", calories: 430, protein: 13, carbs: 59, fat: 16 },
  { id: "sb6", name: "Pumpkin Spice Latte (Grande)", category: "Hot Coffees", calories: 380, protein: 14, carbs: 52, fat: 14 },
  { id: "sb7", name: "Flat White (Grande)", category: "Hot Coffees", calories: 220, protein: 15, carbs: 21, fat: 9 },
  
  // Cold Coffees
  { id: "sb8", name: "Iced Caffè Americano (Grande)", category: "Cold Coffees", calories: 15, protein: 1, carbs: 3, fat: 0 },
  { id: "sb9", name: "Iced Latte (Grande)", category: "Cold Coffees", calories: 190, protein: 13, carbs: 19, fat: 7 },
  { id: "sb10", name: "Iced Caramel Macchiato (Grande)", category: "Cold Coffees", calories: 250, protein: 10, carbs: 34, fat: 7 },
  { id: "sb11", name: "Iced White Chocolate Mocha (Grande)", category: "Cold Coffees", calories: 430, protein: 13, carbs: 59, fat: 16 },
  { id: "sb12", name: "Cold Brew (Grande)", category: "Cold Coffees", calories: 5, protein: 0, carbs: 0, fat: 0 },
  { id: "sb13", name: "Vanilla Sweet Cream Cold Brew (Grande)", category: "Cold Coffees", calories: 110, protein: 1, carbs: 14, fat: 6 },
  { id: "sb14", name: "Nitro Cold Brew (Grande)", category: "Cold Coffees", calories: 5, protein: 0, carbs: 0, fat: 0 },
  
  // Frappuccinos
  { id: "sb15", name: "Caramel Frappuccino (Grande)", category: "Frappuccinos", calories: 370, protein: 5, carbs: 54, fat: 15 },
  { id: "sb16", name: "Mocha Frappuccino (Grande)", category: "Frappuccinos", calories: 370, protein: 5, carbs: 51, fat: 15 },
  { id: "sb17", name: "Java Chip Frappuccino (Grande)", category: "Frappuccinos", calories: 440, protein: 6, carbs: 63, fat: 18 },
  { id: "sb18", name: "Vanilla Bean Frappuccino (Grande)", category: "Frappuccinos", calories: 380, protein: 5, carbs: 57, fat: 15 },
  { id: "sb19", name: "Strawberry Frappuccino (Grande)", category: "Frappuccinos", calories: 370, protein: 0, carbs: 77, fat: 0 },
  { id: "sb20", name: "Coffee Frappuccino (Grande)", category: "Frappuccinos", calories: 230, protein: 3, carbs: 46, fat: 3 },
  
  // Teas
  { id: "sb21", name: "Chai Tea Latte (Grande)", category: "Teas", calories: 240, protein: 6, carbs: 45, fat: 4 },
  { id: "sb22", name: "Iced Chai Tea Latte (Grande)", category: "Teas", calories: 240, protein: 6, carbs: 45, fat: 4 },
  { id: "sb23", name: "Green Tea Latte (Grande)", category: "Teas", calories: 280, protein: 9, carbs: 48, fat: 5 },
  { id: "sb24", name: "Iced Black Tea (Grande)", category: "Teas", calories: 0, protein: 0, carbs: 0, fat: 0 },
  { id: "sb25", name: "Iced Green Tea (Grande)", category: "Teas", calories: 0, protein: 0, carbs: 0, fat: 0 },
  { id: "sb26", name: "Iced Passion Tango Tea (Grande)", category: "Teas", calories: 0, protein: 0, carbs: 0, fat: 0 },
  
  // Refreshers
  { id: "sb27", name: "Strawberry Açaí Refresher (Grande)", category: "Refreshers", calories: 90, protein: 0, carbs: 23, fat: 0 },
  { id: "sb28", name: "Mango Dragonfruit Refresher (Grande)", category: "Refreshers", calories: 90, protein: 0, carbs: 21, fat: 0 },
  { id: "sb29", name: "Pineapple Passionfruit Refresher (Grande)", category: "Refreshers", calories: 130, protein: 0, carbs: 32, fat: 0 },
  { id: "sb30", name: "Pink Drink (Grande)", category: "Refreshers", calories: 140, protein: 1, carbs: 27, fat: 2.5 },
  { id: "sb31", name: "Dragon Drink (Grande)", category: "Refreshers", calories: 130, protein: 1, carbs: 26, fat: 2.5 },
  
  // Hot Breakfast
  { id: "sb32", name: "Bacon, Gouda & Egg Sandwich", category: "Hot Breakfast", calories: 360, protein: 18, carbs: 33, fat: 17 },
  { id: "sb33", name: "Turkey Bacon & Egg White Sandwich", category: "Hot Breakfast", calories: 230, protein: 18, carbs: 28, fat: 5 },
  { id: "sb34", name: "Sausage, Cheddar & Egg Sandwich", category: "Hot Breakfast", calories: 480, protein: 20, carbs: 36, fat: 28 },
  { id: "sb35", name: "Spinach, Feta & Egg White Wrap", category: "Hot Breakfast", calories: 290, protein: 20, carbs: 33, fat: 10 },
  { id: "sb36", name: "Impossible Breakfast Sandwich", category: "Hot Breakfast", calories: 430, protein: 22, carbs: 36, fat: 22 },
  
  // Bakery
  { id: "sb37", name: "Blueberry Muffin", category: "Bakery", calories: 380, protein: 5, carbs: 55, fat: 16 },
  { id: "sb38", name: "Chocolate Croissant", category: "Bakery", calories: 330, protein: 6, carbs: 37, fat: 17 },
  { id: "sb39", name: "Butter Croissant", category: "Bakery", calories: 280, protein: 5, carbs: 31, fat: 15 },
  { id: "sb40", name: "Banana Bread", category: "Bakery", calories: 420, protein: 6, carbs: 62, fat: 17 },
  { id: "sb41", name: "Classic Coffee Cake", category: "Bakery", calories: 390, protein: 5, carbs: 53, fat: 18 },
  { id: "sb42", name: "Blueberry Scone", category: "Bakery", calories: 460, protein: 6, carbs: 61, fat: 22 },
  
  // Lunch
  { id: "sb43", name: "Chicken & Quinoa Protein Bowl", category: "Lunch", calories: 420, protein: 27, carbs: 42, fat: 15 },
  { id: "sb44", name: "Turkey Pesto Panini", category: "Lunch", calories: 550, protein: 31, carbs: 49, fat: 25 },
  { id: "sb45", name: "Ham & Swiss Panini", category: "Lunch", calories: 400, protein: 25, carbs: 37, fat: 15 },
  { id: "sb46", name: "Tomato & Mozzarella Panini", category: "Lunch", calories: 360, protein: 16, carbs: 42, fat: 15 },
  
  // Snacks
  { id: "sb47", name: "Everything Bagel", category: "Snacks", calories: 300, protein: 10, carbs: 57, fat: 3.5 },
  { id: "sb48", name: "Plain Bagel", category: "Snacks", calories: 280, protein: 10, carbs: 56, fat: 1.5 },
  { id: "sb49", name: "String Cheese", category: "Snacks", calories: 80, protein: 7, carbs: 0, fat: 6 },
  { id: "sb50", name: "Protein Box - Eggs & Cheese", category: "Snacks", calories: 470, protein: 23, carbs: 44, fat: 21 },
  { id: "sb51", name: "Fruit & Cheese Box", category: "Snacks", calories: 410, protein: 15, carbs: 53, fat: 16 },
  
  // Cake Pops & Treats
  { id: "sb52", name: "Birthday Cake Pop", category: "Treats", calories: 160, protein: 2, carbs: 22, fat: 7 },
  { id: "sb53", name: "Chocolate Cake Pop", category: "Treats", calories: 150, protein: 2, carbs: 21, fat: 7 },
  { id: "sb54", name: "Cookies & Cream Cake Pop", category: "Treats", calories: 160, protein: 2, carbs: 23, fat: 7 },
  { id: "sb55", name: "Double Chocolate Brownie", category: "Treats", calories: 480, protein: 6, carbs: 61, fat: 25 },
  { id: "sb56", name: "Chocolate Chip Cookie", category: "Treats", calories: 360, protein: 4, carbs: 46, fat: 18 },
];
