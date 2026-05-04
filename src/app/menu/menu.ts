import { Component } from '@angular/core';

interface Juice {
  name: string;
  description: string;
  price: number;
  image: string;
  id?: number;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  templateUrl: './menu.html',
  styleUrls: ['./menu.css'],
})
export class Menu {
  juices: Juice[] = [];

  ngOnInit(): void {
    this.juices = [
      {
        name: 'Muskmelon Juice',
        description: 'Refreshing and hydrating, rich in vitamins A and C.',
        price: 110,
        image: 'assets/juices/muskmelon.png',
        id: 1
      },
      {
        name: 'ABC Juice (Apple • Beetroot • Carrot)',
        description: 'A powerful detox blend packed with antioxidants.',
        price: 150,
        image: 'assets/juices/abc.png',
        id: 2
      },
      {
        name: 'Black Grape Juice',
        description: 'Sweet and tangy, full of natural resveratrol goodness.',
        price: 120,
        image: 'assets/juices/blackgrapes.png',
        id: 3
      },
      {
        name: 'Pineapple Juice',
        description: 'Tropical delight with natural enzymes for digestion.',
        price: 130,
        image: 'assets/juices/pineapple.png',
        id: 4
      },
      {
        name: 'Mosambi Juice',
        description: 'Classic citrus refreshment, light and energizing.',
        price: 100,
        image: 'assets/juices/mosambi.png',
        id: 5
      },
      {
        name: 'Watermelon Juice',
        description: 'Cool and hydrating, perfect for summer freshness.',
        price: 120,
        image: 'assets/juices/watermelon.png',
        id: 6
      },
      {
        name: 'Pomegranate Juice',
        description: 'Rich in antioxidants, naturally sweet and revitalizing.',
        price: 180,
        image: 'assets/juices/pomegranate.png',
        id: 7
      },
      {
        name: 'Orange Juice',
        description: 'Bright and tangy, packed with vitamin C for a natural boost.',
        price: 150,
        image: 'assets/juices/orange.png',
        id: 8
      },
      {
        name: 'Fruit Bowl',
        description: 'A refreshing mix of seasonal fruits, packed with natural goodness.',
        price: 150,
        image: 'assets/juices/fruitbowl.png',
        id: 9
      }
    ];
  }
}
