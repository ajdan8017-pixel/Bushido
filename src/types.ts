export interface Product {
  id: string;
  name: string;
  category: 'katana' | 'tactical' | 'hunting' | 'tanto' | 'kitchen' | 'machete';
  categoryLabel: string;
  price: number;
  currency: string;
  image: string;
  bladeLengthCm: number;
  steelGrade: string;
  grindType: string; // 'Single Bevel (Hira-Zukuri)' | 'Convex (Lenticular)' | 'Hollow Grind' | 'V-Grind' | 'Chisel Grind'
  hardnessHrc: number;
  overallLengthCm: number;
  bladeThicknessMm: number;
  weightGrams: number;
  handleMaterial: string;
  sheath: string;
  forgingTechnique: string;
  description: string;
  inStock: boolean;
  featured?: boolean;
}

export interface FilterState {
  searchQuery: string;
  category: string;
  bladeLengthRange: [number, number]; // min, max in cm
  steelGrades: string[];
  grindTypes: string[];
  minHrc: number;
  sortBy: 'popular' | 'price-asc' | 'price-desc' | 'length-desc' | 'hrc-desc';
}

export interface CartItem {
  product: Product;
  quantity: number;
}
