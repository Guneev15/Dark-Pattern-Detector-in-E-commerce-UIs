import {
  ProductItem,
  CouponItem,
  GroceryItem,
  FlightOption,
  HotelOption,
  RideOption,
  SpendCategory,
  DarkPatternDetection
} from '../types';

export const MOCK_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-iphone-16',
    name: 'Apple iPhone 16 (Black, 128 GB) with A18 Chip & Camera Control',
    category: 'Smartphones',
    image: 'https://rukminim2.flixcart.com/image/800/1070/xif0q/mobile/n/v/e/-original-imahft5gfchxyewy.jpeg?q=70',
    currentPrice: 74999,
    originalPrice: 79900,
    discountPercentage: 6,
    lowestPrice: 69999,
    highestPrice: 79900,
    averagePrice: 76400,
    rating: 4.6,
    ratingCount: 14200,
    store: 'Flipkart',
    verdict: {
      status: 'genuine_deal',
      title: 'Solid Price (Only 6% above all-time low)',
      description: 'Historical low was ₹69,999 during Big Billion Days. Current price is fair with no artificial mark-ups.'
    },
    darkPatternsDetected: [
      {
        type: 'Fake Urgency',
        description: 'Site claims "Only 2 left in stock!" — inventory API shows plenty in warehouse.',
        severity: 'medium'
      }
    ],
    priceHistory: [
      { date: 'Oct 2025', price: 79900, store: 'Amazon', event: 'Launch MRP' },
      { date: 'Nov 2025', price: 78999, store: 'Flipkart' },
      { date: 'Dec 2025', price: 77490, store: 'Croma', event: 'Holiday Sale' },
      { date: 'Jan 2026', price: 76999, store: 'Amazon', event: 'Republic Day' },
      { date: 'Feb 2026', price: 76999, store: 'Flipkart' },
      { date: 'Mar 2026', price: 75490, store: 'Reliance Digital' },
      { date: 'Apr 2026', price: 74999, store: 'Vijay Sales' },
      { date: 'May 2026', price: 73999, store: 'Flipkart', event: 'Summer Sale' },
      { date: 'Jun 2026', price: 74999, store: 'Amazon' },
      { date: 'Jul 2026', price: 72499, store: 'Flipkart' },
      { date: 'Aug 2026', price: 78999, store: 'Amazon', event: 'Pre-Sale Hike' },
      { date: 'Sep 2026', price: 69999, store: 'Flipkart', event: 'All-Time Low' },
      { date: 'Oct 2026', price: 74999, store: 'Flipkart' }
    ],
    storeOffers: [
      {
        store: 'Flipkart',
        price: 74999,
        originalPrice: 79900,
        discountPercentage: 6,
        inStock: true,
        deliveryTime: 'Tomorrow by 11 AM',
        rating: 4.6,
        url: 'https://flipkart.com',
        isLowest: true
      },
      {
        store: 'Amazon',
        price: 75900,
        originalPrice: 79900,
        discountPercentage: 5,
        inStock: true,
        deliveryTime: 'Prime 1-Day Delivery',
        rating: 4.5,
        url: 'https://amazon.in',
        isLowest: false
      },
      {
        store: 'Croma',
        price: 76490,
        originalPrice: 79900,
        discountPercentage: 4,
        inStock: true,
        deliveryTime: 'Same Day Store Pickup',
        rating: 4.4,
        url: 'https://croma.com',
        isLowest: false
      },
      {
        store: 'Reliance Digital',
        price: 76990,
        originalPrice: 79900,
        discountPercentage: 3,
        inStock: true,
        deliveryTime: '2-3 Business Days',
        rating: 4.3,
        url: 'https://reliancedigital.in',
        isLowest: false
      },
      {
        store: 'Vijay Sales',
        price: 75490,
        originalPrice: 79900,
        discountPercentage: 5,
        inStock: true,
        deliveryTime: 'Next Day Delivery',
        rating: 4.4,
        url: 'https://vijaysales.com',
        isLowest: false
      }
    ]
  },
  {
    id: 'prod-ps5-slim',
    name: 'Sony PlayStation 5 Slim 1TB SSD Gaming Console (Disc / Digital)',
    category: 'Gaming',
    image: 'https://rukminim2.flixcart.com/image/800/1070/xif0q/gamingconsole/j/g/z/-enriched-transparent-original-imahhgzqcjwdxgzx.png?q=90',
    currentPrice: 49990,
    originalPrice: 54990,
    discountPercentage: 9,
    lowestPrice: 44990,
    highestPrice: 54990,
    averagePrice: 49200,
    rating: 4.8,
    ratingCount: 6800,
    store: 'Amazon',
    verdict: {
      status: 'genuine_deal',
      title: 'Good Festive Discount',
      description: 'Solid ₹5,000 price drop below standard ₹54,990 MRP across all verified electronics retailers.'
    },
    darkPatternsDetected: [],
    priceHistory: [
      { date: 'Nov 2025', price: 54990, store: 'Sony' },
      { date: 'Dec 2025', price: 53990, store: 'Croma' },
      { date: 'Jan 2026', price: 51990, store: 'Amazon' },
      { date: 'Feb 2026', price: 52990, store: 'Flipkart' },
      { date: 'Mar 2026', price: 49990, store: 'Vijay Sales' },
      { date: 'Apr 2026', price: 49990, store: 'Amazon' },
      { date: 'May 2026', price: 47990, store: 'Flipkart' },
      { date: 'Jun 2026', price: 49990, store: 'Amazon' },
      { date: 'Jul 2026', price: 54990, store: 'Sony' },
      { date: 'Aug 2026', price: 44990, store: 'Amazon', event: 'Record Low' },
      { date: 'Sep 2026', price: 49990, store: 'Amazon' }
    ],
    storeOffers: [
      {
        store: 'Amazon',
        price: 49990,
        originalPrice: 54990,
        discountPercentage: 9,
        inStock: true,
        deliveryTime: 'Free Prime Delivery',
        rating: 4.8,
        url: 'https://amazon.in',
        isLowest: true
      },
      {
        store: 'Flipkart',
        price: 50490,
        originalPrice: 54990,
        discountPercentage: 8,
        inStock: true,
        deliveryTime: '2 Days',
        rating: 4.7,
        url: 'https://flipkart.com',
        isLowest: false
      },
      {
        store: 'Croma',
        price: 51990,
        originalPrice: 54990,
        discountPercentage: 5,
        inStock: true,
        deliveryTime: 'Instant Pickup',
        rating: 4.6,
        url: 'https://croma.com',
        isLowest: false
      },
      {
        store: 'Reliance Digital',
        price: 52490,
        originalPrice: 54990,
        discountPercentage: 4,
        inStock: false,
        deliveryTime: 'Out of Stock',
        rating: 4.3,
        url: 'https://reliancedigital.in',
        isLowest: false
      }
    ]
  },
  {
    id: 'prod-macbook-air-m3',
    name: 'Apple MacBook Air 13.6" M3 Chip (16GB RAM, 512GB SSD, Midnight)',
    category: 'Laptops',
    image: 'https://rukminim2.flixcart.com/image/800/1070/xif0q/computer/i/l/c/-original-imahh84ydadhbsmq.jpeg?q=70',
    currentPrice: 114900,
    originalPrice: 134900,
    discountPercentage: 15,
    lowestPrice: 109900,
    highestPrice: 134900,
    averagePrice: 119500,
    rating: 4.7,
    ratingCount: 3100,
    store: 'Reliance Digital',
    verdict: {
      status: 'genuine_deal',
      title: 'Excellent ₹20,000 Total Saving',
      description: 'Reliance Digital currently beats Amazon & Flipkart by ₹2,000 on this 16GB upgraded config.'
    },
    darkPatternsDetected: [
      {
        type: 'Hidden Costs',
        description: 'Sneaky ₹99 "Secured Packaging Fee" auto-ticked at final cart step.',
        severity: 'high'
      }
    ],
    priceHistory: [
      { date: 'Jan 2026', price: 134900, store: 'Apple' },
      { date: 'Feb 2026', price: 129900, store: 'Croma' },
      { date: 'Apr 2026', price: 124900, store: 'Amazon' },
      { date: 'Jun 2026', price: 119900, store: 'Flipkart' },
      { date: 'Aug 2026', price: 109900, store: 'Reliance Digital', event: 'Independence Day Sale' },
      { date: 'Sep 2026', price: 116900, store: 'Amazon' },
      { date: 'Oct 2026', price: 114900, store: 'Reliance Digital' }
    ],
    storeOffers: [
      {
        store: 'Reliance Digital',
        price: 114900,
        originalPrice: 134900,
        discountPercentage: 15,
        inStock: true,
        deliveryTime: 'Standard 2 Days',
        rating: 4.7,
        url: 'https://reliancedigital.in',
        isLowest: true
      },
      {
        store: 'Flipkart',
        price: 116900,
        originalPrice: 134900,
        discountPercentage: 13,
        inStock: true,
        deliveryTime: 'Express Delivery',
        rating: 4.6,
        url: 'https://flipkart.com',
        isLowest: false
      },
      {
        store: 'Amazon',
        price: 117490,
        originalPrice: 134900,
        discountPercentage: 12,
        inStock: true,
        deliveryTime: 'Prime 1-Day',
        rating: 4.6,
        url: 'https://amazon.in',
        isLowest: false
      },
      {
        store: 'Croma',
        price: 119900,
        originalPrice: 134900,
        discountPercentage: 11,
        inStock: true,
        deliveryTime: 'Same Day',
        rating: 4.5,
        url: 'https://croma.com',
        isLowest: false
      }
    ]
  },
  {
    id: 'prod-samsung-s24-ultra',
    name: 'Samsung Galaxy S24 Ultra 5G (Titanium Gray, 12GB RAM, 256GB Storage)',
    category: 'Smartphones',
    image: 'https://rukminim2.flixcart.com/image/800/1070/xif0q/mobile/5/i/n/-original-imahft5ndwfkx6ez.jpeg?q=90',
    currentPrice: 119999,
    originalPrice: 134999,
    discountPercentage: 11,
    lowestPrice: 112999,
    highestPrice: 134999,
    averagePrice: 122400,
    rating: 4.6,
    ratingCount: 5200,
    store: 'Amazon',
    verdict: {
      status: 'wait_to_buy',
      title: 'Price May Drop by ₹5,000 Soon',
      description: 'Frequently discounted to ₹114,999 on weekends. Set a price drop alert.'
    },
    darkPatternsDetected: [],
    priceHistory: [
      { date: 'Feb 2026', price: 134999, store: 'Samsung' },
      { date: 'Apr 2026', price: 129999, store: 'Amazon' },
      { date: 'Jun 2026', price: 124999, store: 'Flipkart' },
      { date: 'Aug 2026', price: 112999, store: 'Amazon', event: 'Lowest Recorded' },
      { date: 'Oct 2026', price: 119999, store: 'Amazon' }
    ],
    storeOffers: [
      {
        store: 'Amazon',
        price: 119999,
        originalPrice: 134999,
        discountPercentage: 11,
        inStock: true,
        deliveryTime: 'Prime Delivery',
        rating: 4.6,
        url: 'https://amazon.in',
        isLowest: true
      },
      {
        store: 'Flipkart',
        price: 121999,
        originalPrice: 134999,
        discountPercentage: 9,
        inStock: true,
        deliveryTime: '2 Days',
        rating: 4.5,
        url: 'https://flipkart.com',
        isLowest: false
      },
      {
        store: 'Croma',
        price: 122999,
        originalPrice: 134999,
        discountPercentage: 8,
        inStock: true,
        deliveryTime: 'In-store Pickup',
        rating: 4.4,
        url: 'https://croma.com',
        isLowest: false
      }
    ]
  }
];

export const MOCK_COUPONS: CouponItem[] = [
  {
    id: 'c-1',
    store: 'Flipkart',
    storeLogo: '',
    code: 'FLIP500',
    discount: '₹500 OFF',
    title: 'Flat ₹500 Off on Electronics',
    description: 'Valid on laptops, smartphones and audio gear on orders above ₹4,999.',
    expiry: 'Expires in 2 days',
    verified: true,
    minOrder: 4999
  },
  {
    id: 'c-2',
    store: 'Amazon',
    storeLogo: '',
    code: 'AMZPRIME250',
    discount: '₹250 CASHBACK',
    title: 'Flat ₹250 Amazon Pay Cashback',
    description: 'Instant cashback on payment through Amazon Pay UPI on any shopping order.',
    expiry: 'Verified Today',
    verified: true,
    minOrder: 1500
  },
  {
    id: 'c-3',
    store: 'Myntra',
    storeLogo: '',
    code: 'MYNTRAFIRST',
    discount: 'FLAT ₹400 OFF',
    title: 'New Customer Welcome Deal',
    description: 'Save flat ₹400 on top fashion brands including Nike, Puma, Levi’s.',
    expiry: 'Valid all month',
    verified: true,
    minOrder: 1999
  },
  {
    id: 'c-4',
    store: 'Swiggy',
    storeLogo: '',
    code: 'SWIGGYIT',
    discount: '60% OFF',
    title: 'Up to ₹120 Off on Food Delivery',
    description: 'Valid at over 5,000 participating restaurants across India.',
    expiry: 'Daily Deal',
    verified: true,
    minOrder: 199
  },
  {
    id: 'c-5',
    store: 'Zomato',
    storeLogo: '',
    code: 'ZOMATOGOLD',
    discount: 'FLAT 50% OFF',
    title: 'Up to ₹150 Off with Gold',
    description: 'Plus free delivery on orders above ₹199 from selected top diners.',
    expiry: 'Verified Today',
    verified: true,
    minOrder: 249
  },
  {
    id: 'c-6',
    store: 'Ajio',
    storeLogo: '',
    code: 'AJIOMANIA',
    discount: 'EXTRA 30% OFF',
    title: 'Festival Wardrobe Refresh',
    description: 'Extra 30% off on premium apparel and footwear cart values above ₹2,990.',
    expiry: 'Expires in 5 days',
    verified: true,
    minOrder: 2990
  }
];

export const MOCK_GROCERY_ITEMS: GroceryItem[] = [
  {
    id: 'g-1',
    name: 'Amul Taaza Homogenised Toned Milk',
    quantity: '1 Litre Tetra Pack',
    image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/19512a.jpg?ts=1690813292',
    prices: {
      blinkit: 74,
      zepto: 72,
      instamart: 75,
      bigbasket: 70
    },
    lowestStore: 'bigbasket'
  },
  {
    id: 'g-2',
    name: 'Aashirvaad Shudh Chakki Atta',
    quantity: '5 kg Pack',
    image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/240092a.jpg?ts=1687328148',
    prices: {
      blinkit: 245,
      zepto: 238,
      instamart: 249,
      bigbasket: 235
    },
    lowestStore: 'bigbasket'
  },
  {
    id: 'g-3',
    name: 'Fortune Sunlite Refined Sunflower Oil',
    quantity: '1 Litre Pouch',
    image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/24194a.jpg?ts=1690814374',
    prices: {
      blinkit: 139,
      zepto: 132,
      instamart: 135,
      bigbasket: 134
    },
    lowestStore: 'zepto'
  },
  {
    id: 'g-4',
    name: 'Tata Tea Gold Leaf Tea',
    quantity: '500 g Pack',
    image: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/160a.jpg?ts=1687948913',
    prices: {
      blinkit: 310,
      zepto: 295,
      instamart: 305,
      bigbasket: 299
    },
    lowestStore: 'zepto'
  }
];

export const MOCK_FLIGHTS: FlightOption[] = [
  {
    id: 'fl-1',
    airline: 'IndiGo',
    flightNumber: '6E 2145',
    logo: '',
    departure: '06:30 DEL',
    arrival: '08:45 BOM',
    duration: '2h 15m',
    stops: 'Non-stop',
    prices: {
      makemytrip: 4899,
      easemytrip: 4599,
      cleartrip: 4799,
      goindigo: 4650
    },
    lowestProvider: 'EaseMyTrip',
    lowestPrice: 4599
  },
  {
    id: 'fl-2',
    airline: 'Air India',
    flightNumber: 'AI 805',
    logo: '',
    departure: '09:00 DEL',
    arrival: '11:15 BOM',
    duration: '2h 15m',
    stops: 'Non-stop (Free Meal)',
    prices: {
      makemytrip: 5399,
      easemytrip: 5199,
      cleartrip: 5299,
      goindigo: 5499
    },
    lowestProvider: 'EaseMyTrip',
    lowestPrice: 5199
  }
];

export const MOCK_HOTELS: HotelOption[] = [
  {
    id: 'ht-1',
    name: 'Taj Lands End, Bandra Mumbai',
    location: 'Bandra West, Mumbai',
    stars: 5,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
    prices: {
      booking: 14500,
      agoda: 13850,
      makemytrip: 14200
    },
    lowestProvider: 'Agoda',
    lowestPrice: 13850
  },
  {
    id: 'ht-2',
    name: 'Grand Hyatt Goa',
    location: 'Bambolim, North Goa',
    stars: 5,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80',
    prices: {
      booking: 18200,
      agoda: 17400,
      makemytrip: 16999
    },
    lowestProvider: 'MakeMyTrip',
    lowestPrice: 16999
  }
];

export const MOCK_RIDES: RideOption[] = [
  {
    id: 'rd-1',
    rideType: 'Auto',
    olaFare: 110,
    uberFare: 125,
    rapidoFare: 98,
    lowestApp: 'Rapido',
    etaMinutes: 3
  },
  {
    id: 'rd-2',
    rideType: 'Bike',
    olaFare: 65,
    uberFare: 72,
    rapidoFare: 55,
    lowestApp: 'Rapido',
    etaMinutes: 2
  },
  {
    id: 'rd-3',
    rideType: 'Mini/Economy',
    olaFare: 245,
    uberFare: 215,
    rapidoFare: 230,
    lowestApp: 'Uber',
    etaMinutes: 5
  },
  {
    id: 'rd-4',
    rideType: 'Prime/Sedan',
    olaFare: 320,
    uberFare: 299,
    rapidoFare: 310,
    lowestApp: 'Uber',
    etaMinutes: 6
  }
];

export const MOCK_SPEND_CATEGORIES: SpendCategory[] = [
  { category: 'Electronics & Gadgets', amount: 48500, percentage: 42, color: '#5855E5' },
  { category: 'Food Delivery & Dining', amount: 24800, percentage: 22, color: '#f59e0b' },
  { category: 'Fashion & Apparel', amount: 18600, percentage: 16, color: '#ec4899' },
  { category: 'Quick Groceries & Home', amount: 14200, percentage: 12, color: '#10b981' },
  { category: 'Cabs & Travel', amount: 8900, percentage: 8, color: '#06b6d4' }
];

export const MOCK_DARK_PATTERN_EXAMPLES: DarkPatternDetection[] = [
  {
    text: 'Hurry! Only 2 left in stock at this price — 1,842 people looking at this now!',
    category: 'Fake Urgency',
    confidence: 0.96,
    severity: 'high',
    explanation: 'Uses artificial stock counts and inflated viewer statistics to rush checkout decisions without comparing.'
  },
  {
    text: 'Convenience & handling fee of ₹79 added at final OTP verification screen',
    category: 'Hidden Costs',
    confidence: 0.92,
    severity: 'high',
    explanation: 'Conceals non-negotiable delivery or platform surcharges until the consumer has already invested time.'
  },
  {
    text: 'No thanks, I prefer paying full price and losing out on exclusive deals',
    category: 'Confirmshaming',
    confidence: 0.98,
    severity: 'medium',
    explanation: 'Employs emotional guilt and derogatory phrasing on the opt-out button to dissuade closing promo popups.'
  },
  {
    text: 'Extended 2-Year Complete Accidental Damage Plan (₹899 pre-checked)',
    category: 'Trick Questions',
    confidence: 0.88,
    severity: 'medium',
    explanation: 'Pre-selects expensive auxiliary warranties without explicit affirmative consent.'
  },
  {
    text: 'Free 14-day trial auto-renews at ₹399/month. To cancel, please call our helpline between 10am-2pm on weekdays.',
    category: 'Roach Motel',
    confidence: 0.95,
    severity: 'high',
    explanation: 'Makes onboarding seamless in 1 click, but deliberately erects high friction barriers to cancel or unsubscribe.'
  }
];
