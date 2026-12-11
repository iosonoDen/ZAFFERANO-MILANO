import data from "@/data/menu.json";

export type Dish = {
  name: string;
  description: string;
  descriptionEn: string;
  price: string;
  signature?: boolean;
};

export type Course = {
  id: string;
  label: string;
  labelEn: string;
  dishes: Dish[];
};

export const menu = {
  wordmark: data.wordmark,
  restaurant: data.restaurant,
  city: data.city,
  tagline: data.tagline,
  address: data.address,
  courses: data.courses as Course[],
};
