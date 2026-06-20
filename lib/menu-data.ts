export type Meal = {
  lunch: string[];
  dinner: string[];
};

export type DayMenu = {
  day: string;
  short: string;
  premium: Meal;
  normal: Meal;
};

// Index 0 = Monday ... 6 = Sunday, matching JS getDay() mapped via (getDay()+6)%7
export const weekMenu: DayMenu[] = [
  {
    day: "Monday",
    short: "Mon",
    premium: {
      lunch: ["Rice / Roti", "Dal", "Mix Veg", "Aloo Bharta", "Papad", "Sweet"],
      dinner: ["Roti", "Chilli Gobi", "Bundi"],
    },
    normal: {
      lunch: ["Rice / Roti", "Dal", "Mix Veg", "Aloo Bharta", "Papad"],
      dinner: ["Roti", "Chilli Gobi", "Bhundi"],
    },
  },
  {
    day: "Tuesday",
    short: "Tue",
    premium: {
      lunch: ["Rice / Roti", "Dal", "Egg Masala / Veg Curry", "Veg Fry", "Salad"],
      dinner: ["Paratha", "Paneer Dal Makhani"],
    },
    normal: {
      lunch: ["Rice / Roti", "Dal", "Egg Masala / Veg Curry", "Veg Fry", "Khatta"],
      dinner: ["Roti", "Paneer Buto Dali"],
    },
  },
  {
    day: "Wednesday",
    short: "Wed",
    premium: {
      lunch: [
        "Rice / Roti",
        "Dal",
        "Rajputana Chicken Masala / Rajputana Paneer Curry",
        "Chips",
      ],
      dinner: ["Roti", "Punjabi Dum Aloo", "Semiya Kheer"],
    },
    normal: {
      lunch: ["Rice / Roti", "Dal", "Chicken Masala / Paneer Masala", "Chips"],
      dinner: ["Roti", "Aloo Dum", "Semiya"],
    },
  },
  {
    day: "Thursday",
    short: "Thu",
    premium: {
      lunch: ["Veg Pulao"],
      dinner: ["Rumali Roti", "Manchurian"],
    },
    normal: {
      lunch: ["Veg Biryani"],
      dinner: ["Rumali Roti", "Manchurian"],
    },
  },
  {
    day: "Friday",
    short: "Fri",
    premium: {
      lunch: ["Egg / Chicken Fried Rice / Paneer Veg Fried Rice", "Raita", "Sweet"],
      dinner: ["Chole Bhature"],
    },
    normal: {
      lunch: ["Rice / Roti", "Dal", "Fish Masala / Mushroom Curry", "Veg Fry", "Khatta"],
      dinner: ["Roti", "Chole"],
    },
  },
  {
    day: "Saturday",
    short: "Sat",
    premium: {
      lunch: ["Rice / Roti", "Fish Masala / Mushroom Curry", "Veg Fry", "Salad"],
      dinner: ["Roti", "Egg Masala / Mix Veg"],
    },
    normal: {
      lunch: ["Rice / Roti", "Dal", "Veg Curry", "Veg Fry", "Salad"],
      dinner: ["Roti", "Egg Masala / Mix Veg"],
    },
  },
  {
    day: "Sunday",
    short: "Sun",
    premium: {
      lunch: ["Chicken Dum Biryani / Veg Dum Biryani"],
      dinner: ["Aloo Paratha", "Dahi Chatni / Badam Chatni", "Tikha Chatni"],
    },
    normal: {
      lunch: ["Chicken Biryani / Veg Biryani"],
      dinner: ["Roti", "Veg Tadka / Egg Tadka"],
    },
  },
];

export const plans = [
  {
    id: "normal" as const,
    name: "Normal",
    price: 3500,
    tagline: "Everyday darbar thali",
  },
  {
    id: "premium" as const,
    name: "Premium",
    price: 4000,
    tagline: "Royal weekly specials",
  },
];

export const features = [
  { label: "Daily Fresh Cooking", icon: "chefHat" },
  { label: "Home Delivery Available", icon: "truck" },
  { label: "Hygienic Packaging", icon: "shield" },
  { label: "Veg & Non-Veg Options", icon: "leaf" },
  { label: "Weekly Special Dishes", icon: "star" },
] as const;
