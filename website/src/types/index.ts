export type StoreName =
  | 'Amazon'
  | 'Flipkart'
  | 'Croma'
  | 'Reliance Digital'
  | 'Vijay Sales'
  | 'Meesho'
  | 'Myntra'
  | 'Tata Cliq'
  | 'Nykaa'
  | 'Blinkit'
  | 'Zepto'
  | 'Instamart'
  | 'BigBasket';

export interface StoreOffer {
  store: StoreName;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  inStock: boolean;
  deliveryTime: string;
  rating: number;
  url: string;
  isLowest?: boolean;
}

export interface PricePoint {
  date: string;
  price: number;
  store: string;
  event?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  image: string;
  currentPrice: number;
  originalPrice: number;
  discountPercentage: number;
  lowestPrice: number;
  highestPrice: number;
  averagePrice: number;
  rating: number;
  ratingCount: number;
  store: StoreName;
  storeOffers: StoreOffer[];
  priceHistory: PricePoint[];
  verdict: {
    status: 'genuine_deal' | 'wait_to_buy' | 'fake_sale_detected';
    title: string;
    description: string;
  };
  darkPatternsDetected?: {
    type: string;
    description: string;
    severity: 'low' | 'medium' | 'high';
  }[];
}

export interface CouponItem {
  id: string;
  store: StoreName | 'Swiggy' | 'Zomato' | 'Ajio';
  storeLogo: string;
  code: string;
  discount: string;
  title: string;
  description: string;
  expiry: string;
  verified: boolean;
  minOrder?: number;
}

export interface GroceryItem {
  id: string;
  name: string;
  quantity: string;
  image: string;
  prices: {
    blinkit: number;
    zepto: number;
    instamart: number;
    bigbasket: number;
  };
  lowestStore: 'blinkit' | 'zepto' | 'instamart' | 'bigbasket';
}

export interface FlightOption {
  id: string;
  airline: string;
  flightNumber: string;
  logo: string;
  departure: string;
  arrival: string;
  duration: string;
  stops: string;
  prices: {
    makemytrip: number;
    easemytrip: number;
    cleartrip: number;
    goindigo: number;
  };
  lowestProvider: string;
  lowestPrice: number;
}

export interface HotelOption {
  id: string;
  name: string;
  location: string;
  stars: number;
  rating: number;
  image: string;
  prices: {
    booking: number;
    agoda: number;
    makemytrip: number;
  };
  lowestProvider: string;
  lowestPrice: number;
}

export interface RideOption {
  id: string;
  rideType: 'Auto' | 'Bike' | 'Mini/Economy' | 'Prime/Sedan';
  olaFare: number;
  uberFare: number;
  rapidoFare: number;
  lowestApp: 'Ola' | 'Uber' | 'Rapido';
  etaMinutes: number;
}

export interface SpendCategory {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

export interface DarkPatternDetection {
  text: string;
  category:
    | 'Fake Urgency'
    | 'Hidden Costs'
    | 'Confirmshaming'
    | 'Trick Questions'
    | 'Forced Continuity'
    | 'Roach Motel'
    | 'Misdirection'
    | 'Social Proof Manipulation'
    | 'Not Dark';
  confidence: number;
  severity: 'low' | 'medium' | 'high';
  explanation: string;
}
