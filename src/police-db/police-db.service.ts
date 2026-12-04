import { Injectable } from '@nestjs/common';
import { CreatePoliceDbDto } from './dto/create-police-db.dto.js';
import { UpdatePoliceDbDto } from './dto/update-police-db.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoliceDbService {
   constructor(private readonly db: PrismaService) {}
  create(createPoliceDbDto: CreatePoliceDbDto) {
return this.db.gyorshajto.create({ data : createPoliceDbDto })
  }

  findAll() {
   return  this.db.gyorshajto.findMany();
  }

  findOne(id: number) {
return this.db.gyorshajto.findUniqueOrThrow({ where: { id } })
  }
  findActive() {
    return this.db.gyorshajto.findMany({ where: { active: true } });
  }

  update(id: number, updatePoliceDbDto: UpdatePoliceDbDto) {
   return this.db.gyorshajto.update({
      data: updatePoliceDbDto,
      where: { id }
    });
  }

  remove(id: number) {
     return this.db.gyorshajto.delete({ where: { id } })
  }
}
