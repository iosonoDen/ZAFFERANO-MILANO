import data from "@/data/menu.json";

export type Dish = {
  name: string;
  description: string;
  price: string;
  signature?: boolean;
};

export type Course = {
  id: string;
  label: string;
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

export const heroLines = (() => {
  const [lead, accent] = data.tagline.split(", ");
  return {
    lead: lead ?? data.tagline,
    accent: accent ?? "",
  };
})();
