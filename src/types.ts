export interface Translation {
  title: string;
  subtitle?: string;
  description?: string;
  [key: string]: any;
}

export interface Program {
  id: string;
  icon: string;
  titleEn: string;
  titleUr: string;
  descEn: string;
  descUr: string;
  image: string;
}

export interface Testimonial {
  id: string;
  nameEn: string;
  nameUr: string;
  roleEn: string;
  roleUr: string;
  quoteEn: string;
  quoteUr: string;
  avatar: string;
}

export interface StatItem {
  id: string;
  value: number;
  labelEn: string;
  labelUr: string;
  icon: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  titleEn: string;
  titleUr: string;
  categoryEn: string;
  categoryUr: string;
}
