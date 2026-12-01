export interface Product {
  name: string;
  rating: number;
  reviews: number;
  price: string;
  weight: string;
  image: string;
  bestseller?: boolean;
  padded?: boolean;
  contain?: boolean;
}

export const CELEBRATION_PRODUCTS: Product[] = [
  {
    name: 'Spl Chandrakala',
    rating: 4,
    reviews: 20,
    price: 'Rs. 185.00',
    weight: '250g',
    image: '/assets/img_f7903f308a8d0639666c57126462ce8be6e8fcb9.png',
  },
  {
    name: 'Dry Gulab Jamun',
    rating: 4,
    reviews: 14,
    price: 'Rs. 140.00',
    weight: '250g',
    image: '/assets/img_99950cf5577138f90509cadfe180e021f5baa970.png',
  },
  {
    name: 'Kesar Badam Chandrakala',
    rating: 4,
    reviews: 15,
    price: 'Rs. 195.00',
    weight: '250g',
    image: '/assets/img_df1ac7a51fb5b1fbe416695bf7296b97e75d15be.png',
  },
  {
    name: 'Chandrakala',
    rating: 2,
    reviews: 2,
    price: 'Rs. 120.00',
    weight: '250g',
    image: '/assets/img_0e36c1bbef809f8327bc9135b5d47619818c3482.png',
  },
  {
    name: 'Thanjavur Mixture',
    rating: 3,
    reviews: 4,
    price: 'Rs. 110.00',
    weight: '250g',
    image: '/assets/img_4db723689af065f68220095bc60886255c2ad2f8.png',
  },
  {
    name: 'Kaju Beda',
    rating: 4,
    reviews: 9,
    price: 'Rs. 275.00',
    weight: '250g',
    image: '/assets/img_241d1a846a442da1a67b03f5fdfeefbc8c69527f.png',
  },
  {
    name: 'Coconut Murukku',
    rating: 1,
    reviews: 1,
    price: 'Rs. 80.00',
    weight: '200g',
    image: '/assets/img_c27ef026dd22f27dafabd0023331adf6bbdcd4e7.png',
  },
  {
    name: 'Special Gothumai Halwa',
    rating: 4,
    reviews: 4,
    price: 'Rs. 190.00',
    weight: '250g',
    image: '/assets/img_0b27d58b0d90e666951c05298eea3bb681c10781.jpg',
  },
];

export const TRADITIONS_PRODUCTS: Product[] = [
  {
    name: 'Dry Gulab Jamun',
    rating: 4,
    reviews: 14,
    price: 'Rs. 140.00',
    weight: '250g',
    image: '/assets/img_99950cf5577138f90509cadfe180e021f5baa970.png',
    bestseller: true,
    padded: true,
  },
  {
    name: 'Chandrakala',
    rating: 2,
    reviews: 2,
    price: 'Rs. 120.00',
    weight: '250g',
    image: '/assets/img_0e36c1bbef809f8327bc9135b5d47619818c3482.png',
    bestseller: true,
    padded: true,
  },
  {
    name: 'Ashoka',
    rating: 5,
    reviews: 2,
    price: 'Rs. 120.00',
    weight: '250g',
    image: '/assets/icon_ashoka_pot.svg',
    bestseller: true,
    padded: true,
    contain: true,
  },
  {
    name: 'Amirtham Pack',
    rating: 5,
    reviews: 4,
    price: 'Rs. 185.00',
    weight: '250g',
    image: '/assets/img_8649cd43dbff820c893234b7eea2ba6df7200119.png',
    bestseller: true,
    padded: true,
  },
  {
    name: 'Assorted Cashew Bites Gift Box',
    rating: 2,
    reviews: 2,
    price: 'Rs. 240.00',
    weight: '200g',
    image: '/assets/img_8a8ba4616ab08625f4d987e00c7e8c1087409a01.png',
    bestseller: true,
    padded: true,
  },
  {
    name: 'Chennai Mixture',
    rating: 0,
    reviews: 0,
    price: 'Rs. 105.00',
    weight: '250g',
    image: '/assets/img_4cb984539775f3ddaa6efef0c4bd4c46a68d34f8.png',
    bestseller: true,
    padded: true,
  },
  {
    name: 'Chocolate Soanpapdi',
    rating: 0,
    reviews: 0,
    price: 'Rs. 150.00',
    weight: '250g',
    image: '/assets/img_9b69ea3925fe85b7fbfb8fb7840ab3d5f6c3b147.png',
    bestseller: true,
    padded: true,
  },
  {
    name: 'Grandeur Collection- 6in1',
    rating: 0,
    reviews: 0,
    price: 'Rs. 960.00',
    weight: '600g',
    image: '/assets/img_7ff724f4a11fdb95712684e4efc029b871ef28f7.png',
    bestseller: true,
    padded: true,
  },
];

export const ALL_PRODUCTS: Product[] = [...CELEBRATION_PRODUCTS, ...TRADITIONS_PRODUCTS].filter(
  (product, index, products) => products.findIndex((candidate) => candidate.name === product.name) === index,
);
