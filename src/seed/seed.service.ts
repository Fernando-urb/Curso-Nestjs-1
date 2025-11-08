import { Injectable } from '@nestjs/common';
import { CARS_SEED } from './data/cars.seed';
import { CarsService } from '../cars/cars.service';
import { BrandsService } from 'src/brands/brands.service';
import { BRANDS_SEED } from './data/brands.seed ';

@Injectable()
export class SeedService {
  constructor(
    private readonly carsService: CarsService,
    private readonly brandsService: BrandsService,
  ) {}
  populateDB() {
    this.brandsService.fillBrandsWithSeedData(BRANDS_SEED); // ✅ método correcto
    this.carsService.fillCarsWithSeedData(CARS_SEED); // ✅ ya estaba bien
    return 'SEED executed';
  }
}
