export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  category: string;
  tags: string[];
}

export interface CanvasItem extends Product {
  instanceId: string;
  x: number;
  y: number;
  rotation: number;
  zIndex: number;
}

export interface ClientProfile {
  name: string;
  occasion: string;
  preferences: string;
}

export enum AppState {
  EDITING = 'EDITING',
  PREVIEW = 'PREVIEW',
}