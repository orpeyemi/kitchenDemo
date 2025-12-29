
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
}

export enum AppSection {
  HOME = 'home',
  MENU = 'menu',
  CONNECTING = 'connecting'
}
