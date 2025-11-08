import { Car } from 'src/cars/interfaces/car.interface';
import { v4 as uuidv4 } from 'uuid';

export const CARS_SEED: Car[] = [
  {
    id: uuidv4(),
    brand: 'Toyota',
    model: 'Corola',
  },
  {
    id: uuidv4(),
    brand: 'Honda',
    model: 'Civis',
  },
  {
    id: uuidv4(),
    brand: 'Chevrolet',
    model: 'Onix',
  },
];
