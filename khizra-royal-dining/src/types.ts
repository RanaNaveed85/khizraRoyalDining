export interface FoodItem {
  id: string;
  name: string;
  description: string;
  category: 'breakfast' | 'lunch' | 'dinner' | 'bbq' | 'fastfood' | 'dessert' | 'drinks';
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewsCount: number;
  tags: string[];
  isPopular?: boolean;
  isFeatured?: boolean;
  specialOfferText?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  review: string;
  rating: number;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'exterior' | 'interior' | 'bbq' | 'karahi' | 'pizza' | 'burger' | 'dessert' | 'drinks' | 'chef';
  image: string;
}

export interface ReservationDetails {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
}
