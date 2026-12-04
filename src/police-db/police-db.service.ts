import { Injectable } from '@nestjs/common';
import { CreatePoliceDbDto } from './dto/create-police-db.dto.js';
import { UpdatePoliceDbDto } from './dto/update-police-db.dto.js';

@Injectable()
export class PoliceDbService {
  create(createPoliceDbDto: CreatePoliceDbDto) {
    return 'This action adds a new policeDb';
  }

  findAll() {
    return `This action returns all policeDb`;
  }

  findOne(id: number) {
    return `This action returns a #${id} policeDb`;
  }

  update(id: number, updatePoliceDbDto: UpdatePoliceDbDto) {
    return `This action updates a #${id} policeDb`;
  }

  remove(id: number) {
    return `This action removes a #${id} policeDb`;
  }
}
