import galleryData from "@/data/gallery.json";

export type GalleryItem = {
  id: string;
  image: string;
  category: "maternity" | "portrait";
  title: string;
  caption: string;
  exif: string;
  featured: boolean;
};

export const galleryItems = galleryData as GalleryItem[];

export const featuredItems = () => galleryItems.filter((i) => i.featured);

export const itemsByCategory = (category: GalleryItem["category"]) =>
  galleryItems.filter((i) => i.category === category);
