import { Order } from '../types';
import { INITIAL_PRODUCTS } from './products';

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-101',
    trackingCode: 'PASHA-8492019',
    customerName: 'رضا محمدی',
    customerPhone: '09121112233',
    address: 'تهران، میدان ونک، خیابان ملاصدرا، پلاک ۴۲',
    items: [
      {
        product: INITIAL_PRODUCTS[0], // S24 Ultra
        selectedColor: INITIAL_PRODUCTS[0].colors[0],
        quantity: 1
      }
    ],
    totalPrice: 62900000,
    paymentMethod: 'online',
    status: 'processing',
    createdAt: '۱۴۰۳/۰۵/۱۸ - ۱۴:۳۰'
  },
  {
    id: 'ord-102',
    trackingCode: 'PASHA-7732910',
    customerName: 'سارا احمدی',
    customerPhone: '09358889900',
    address: 'اصفهان، خیابان چهارباغ عباسی، کوچه ۱۰',
    items: [
      {
        product: INITIAL_PRODUCTS[1], // MacBook Pro
        selectedColor: INITIAL_PRODUCTS[1].colors[0],
        quantity: 1
      },
      {
        product: INITIAL_PRODUCTS[3], // Sony WH-1000XM5
        selectedColor: INITIAL_PRODUCTS[3].colors[0],
        quantity: 1
      }
    ],
    totalPrice: 197000000,
    paymentMethod: 'wallet',
    status: 'shipped',
    createdAt: '۱۴۰۳/۰۵/۱۷ - ۰۹:۱۵'
  },
  {
    id: 'ord-103',
    trackingCode: 'PASHA-9102834',
    customerName: 'علی کاظمی',
    customerPhone: '09124445566',
    address: 'شیراز، خیابان زند، مجتمع آفتاب',
    items: [
      {
        product: INITIAL_PRODUCTS[2], // PS5
        selectedColor: INITIAL_PRODUCTS[2].colors[0],
        quantity: 1
      }
    ],
    totalPrice: 28900000,
    paymentMethod: 'online',
    status: 'delivered',
    createdAt: '۱۴۰۳/۰۵/۱۵ - ۱۸:۰۰'
  },
  {
    id: 'ord-104',
    trackingCode: 'PASHA-3392811',
    customerName: 'مریم حسینی',
    customerPhone: '09197776655',
    address: 'مشهد، بلوار سجاد، خیابان بهار',
    items: [
      {
        product: INITIAL_PRODUCTS[5], // Galaxy Watch
        selectedColor: INITIAL_PRODUCTS[5].colors[0],
        quantity: 2
      }
    ],
    totalPrice: 23600000,
    paymentMethod: 'cash',
    status: 'pending',
    createdAt: '۱۴۰۳/۰۵/۱۸ - ۱۶:۴۵'
  }
];
