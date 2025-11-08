import { v4 as uuidv4 } from 'uuid';
import { Brand } from '../../brands/entities/brand.entity';

export const BRANDS_SEED: Brand[] = [
  {
    id: uuidv4(),
    name: 'volvo',
    createdAt: new Date().getTime(),
  },
  {
    id: uuidv4(),
    name: 'Fit',
    createdAt: new Date().getTime(),
  },
  {
    id: uuidv4(),
    name: 'Meriva',
    createdAt: new Date().getTime(),
  },
];
