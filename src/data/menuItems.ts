export interface MenuItem {
  id: string;
  name: string;
  category: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export const menuItems: MenuItem[] = [
  { id: "1", name: "Original Recipe Breast", category: "Chicken", calories: 390, protein: 39, carbs: 11, fat: 21 },
  { id: "2", name: "Original Recipe Drumstick", category: "Chicken", calories: 120, protein: 11, carbs: 3, fat: 7 },
  { id: "3", name: "Original Recipe Thigh", category: "Chicken", calories: 280, protein: 18, carbs: 8, fat: 19 },
  { id: "4", name: "Original Recipe Wing", category: "Chicken", calories: 120, protein: 11, carbs: 4, fat: 7 },
  { id: "5", name: "Extra Crispy Breast", category: "Chicken", calories: 490, protein: 39, carbs: 19, fat: 28 },
  { id: "6", name: "Extra Crispy Drumstick", category: "Chicken", calories: 160, protein: 12, carbs: 6, fat: 10 },
  { id: "7", name: "Extra Crispy Thigh", category: "Chicken", calories: 330, protein: 20, carbs: 10, fat: 23 },
  { id: "8", name: "Extra Crispy Wing", category: "Chicken", calories: 170, protein: 13, carbs: 6, fat: 11 },
  { id: "9", name: "Grilled Chicken Breast", category: "Chicken", calories: 210, protein: 38, carbs: 0, fat: 7 },
  { id: "10", name: "Grilled Chicken Drumstick", category: "Chicken", calories: 90, protein: 12, carbs: 0, fat: 4 },
  { id: "11", name: "Grilled Chicken Thigh", category: "Chicken", calories: 150, protein: 20, carbs: 0, fat: 7 },
  { id: "12", name: "Grilled Chicken Wing", category: "Chicken", calories: 80, protein: 11, carbs: 0, fat: 4 },
  { id: "13", name: "Original Recipe Tenders (3 pc)", category: "Chicken", calories: 340, protein: 27, carbs: 18, fat: 17 },
  { id: "14", name: "Popcorn Nuggets (Large)", category: "Chicken", calories: 400, protein: 23, carbs: 24, fat: 24 },
  { id: "15", name: "Chicken Sandwich (Classic)", category: "Sandwiches", calories: 650, protein: 34, carbs: 50, fat: 35 },
  { id: "16", name: "Chicken Sandwich (Spicy)", category: "Sandwiches", calories: 620, protein: 34, carbs: 49, fat: 34 },
  { id: "17", name: "Chicken Little Sandwich", category: "Sandwiches", calories: 300, protein: 15, carbs: 27, fat: 15 },
  { id: "18", name: "8 Piece Bucket (OR)", category: "Buckets", calories: 2160, protein: 196, carbs: 68, fat: 128 },
  { id: "19", name: "8 Piece Bucket (EC)", category: "Buckets", calories: 2640, protein: 204, carbs: 100, fat: 168 },
  { id: "20", name: "12 Piece Bucket (OR)", category: "Buckets", calories: 3240, protein: 294, carbs: 102, fat: 192 },
  { id: "21", name: "16 Piece Bucket (OR)", category: "Buckets", calories: 4320, protein: 392, carbs: 136, fat: 256 },
  { id: "22", name: "Secret Recipe Fries (Ind)", category: "Sides", calories: 320, protein: 4, carbs: 41, fat: 15 },
  { id: "23", name: "Secret Recipe Fries (Lg)", category: "Sides", calories: 690, protein: 8, carbs: 89, fat: 33 },
  { id: "24", name: "Mashed Potatoes & Gravy (Ind)", category: "Sides", calories: 120, protein: 2, carbs: 19, fat: 4 },
  { id: "25", name: "Mashed Potatoes & Gravy (Lg)", category: "Sides", calories: 530, protein: 8, carbs: 83, fat: 18 },
  { id: "26", name: "Coleslaw (Ind)", category: "Sides", calories: 170, protein: 1, carbs: 14, fat: 12 },
  { id: "27", name: "Coleslaw (Lg)", category: "Sides", calories: 640, protein: 4, carbs: 54, fat: 44 },
  { id: "28", name: "Mac & Cheese (Ind)", category: "Sides", calories: 300, protein: 12, carbs: 36, fat: 12 },
  { id: "29", name: "Mac & Cheese (Lg)", category: "Sides", calories: 1170, protein: 47, carbs: 142, fat: 47 },
  { id: "30", name: "Whole Kernel Corn (Ind)", category: "Sides", calories: 100, protein: 3, carbs: 23, fat: 0 },
  { id: "31", name: "Biscuit", category: "Sides", calories: 180, protein: 4, carbs: 21, fat: 9 },
  { id: "32", name: "Famous Bowl", category: "Bowls", calories: 740, protein: 27, carbs: 81, fat: 34 },
  { id: "33", name: "Mac & Cheese Bowl", category: "Bowls", calories: 820, protein: 37, carbs: 70, fat: 43 },
  { id: "34", name: "Chocolate Chip Cookie", category: "Desserts", calories: 170, protein: 2, carbs: 21, fat: 9 },
  { id: "35", name: "Chocolate Chip Cake", category: "Desserts", calories: 300, protein: 3, carbs: 41, fat: 14 },
  { id: "36", name: "Apple Pie Bites", category: "Desserts", calories: 230, protein: 2, carbs: 32, fat: 11 },
  { id: "37", name: "Pepsi (Med)", category: "Drinks", calories: 250, protein: 0, carbs: 69, fat: 0 },
  { id: "38", name: "Diet Pepsi (Med)", category: "Drinks", calories: 0, protein: 0, carbs: 0, fat: 0 },
  { id: "39", name: "Mountain Dew (Med)", category: "Drinks", calories: 280, protein: 0, carbs: 77, fat: 0 },
  { id: "40", name: "Lemonade (Med)", category: "Drinks", calories: 220, protein: 0, carbs: 60, fat: 0 },
  { id: "41", name: "Sweetened Iced Tea (Med)", category: "Drinks", calories: 190, protein: 0, carbs: 50, fat: 0 },
];
