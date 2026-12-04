import { Module } from '@nestjs/common';
import { PoliceDbService } from './police-db.service.js';
import { PoliceDbController } from './police-db.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports : [PrismaModule],
  controllers: [PoliceDbController],
  providers: [PoliceDbService],
})
export class PoliceDbModule {}
