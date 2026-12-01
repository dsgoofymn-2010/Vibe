import stock from "../data/photos.json";

export const venue = {
  phone: "+91 98944 24897",
  call: "tel:+919894424897",
  menu: "https://www.zomato.com/chennai/the-vibe-t-nagar/menu",
  book: "https://www.zomato.com/chennai/the-vibe-t-nagar/book",
  maps: "https://www.google.com/maps/dir/?api=1&destination=The+Vibe+Restobar%2C+22%2F23+Venkatanarayana+Road%2C+T.+Nagar%2C+Chennai+600017",
  studio: "https://www.menefides.site"
};
export const sections = ["Home", "Experience", "Menu", "Events", "Gallery", "Visit"];
export const photos = [
  { ...stock.hero, key: "hero", title: "The lounge", artAlt: "Golden ceiling arches over plum banquettes and a geometric floor." },
  { ...stock.lounge, key: "lounge", title: "After dark", artAlt: "A pleated brass lamp lights a round table at a plum velvet booth." },
  { ...stock.kitchen, key: "kitchen", title: "From the kitchen", artAlt: "A plate of rigatoni with herbs and grated cheese on a dark table." },
  { ...stock.cocktail, key: "cocktail", title: "At the bar", artAlt: "An amber drink with a twist of citrus in a stemmed coupe." },
  { ...stock.music, key: "music", title: "Live sound", artAlt: "Hands at a mixing console in warm amber and plum light." }
] as const;

export type Photo = (typeof photos)[number];

export function photoUrl(photo: Photo, width: number) {
  if (process.env.NEXT_PUBLIC_LOCAL_PHOTOS === "1") return `/images/${photo.key}-${width}.jpg`;
  return `${photo.src}?auto=compress&cs=tinysrgb&fm=jpg&w=${width}&q=81`;
}
