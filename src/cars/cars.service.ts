import { Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './interfaces/car.interface';
import { v4 as uuidv4 } from 'uuid';
import { UpdateCarDto, CreateCarDto } from './dto';
import { BadRequestException } from '@nestjs/common';

@Injectable()
export class CarsService {
  private cars: Car[] = [
    // { id: uuidv4(), brand: 'toyota', model: 'Corola' },
  ];

  findAll() {
    return this.cars;
  }

  findOneById(id: string) {
    const car = this.cars.find((car) => car.id === id);
    if (!car) {
      throw new NotFoundException(`este id=${id} no funciona  `);
    }
    return car;
  }

  create({ model, brand }: CreateCarDto) {
    const car: Car = {
      id: uuidv4(),
      brand,
      model,
    };
    this.cars.push(car);

    return car;
  }

  update(id: string, updateCarDto: UpdateCarDto) {
    let carDB = this.findOneById(id);
    if (updateCarDto.id && updateCarDto.id !== id) {
      throw new BadRequestException(`el id no es valido`);
    }
    this.cars = this.cars.map((car) => {
      if (car.id === id) {
        carDB = {
          ...carDB,
          ...updateCarDto,
          id,
        };
        return carDB;
      }
      return car;
    });
    return carDB;
  }
  delete(id: string) {
    const car = this.findOneById(id);
    this.cars = this.cars.filter((car) => car.id !== id);
  }
  fillCarsWithSeedData(cars: Car[]) {
    this.cars = cars;
  }
}
