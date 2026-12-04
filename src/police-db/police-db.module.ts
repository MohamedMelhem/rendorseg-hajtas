import { Module } from '@nestjs/common';
import { PoliceDbService } from './police-db.service.js';
import { PoliceDbController } from './police-db.controller.js';

@Module({
  controllers: [PoliceDbController],
  providers: [PoliceDbService],
})
export class PoliceDbModule {}
