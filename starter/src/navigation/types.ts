// src/navigation/types.ts
// Tipos de parámetros para los navigators del proyecto
// adaptados al dominio Natura Glamping.

export type RootTabParamList = {
  Home: undefined;
  Saved: undefined;
};

export type HomeStackParamList = {
  // Pantalla principal
  HomeList: undefined;

  // Pantalla detalle del glamping
  HomeDetail: {
    id: string;
    name: string;

    location: string;
    price: number;
    capacity: number;
    category: string;
    description: string;
  };
};