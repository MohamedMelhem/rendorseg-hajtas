import { Test, TestingModule } from '@nestjs/testing';
import { PoliceDbController } from './police-db.controller.js';
import { PoliceDbService } from './police-db.service.js';

describe('PoliceDbController', () => {
  let controller: PoliceDbController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PoliceDbController],
      providers: [PoliceDbService],
    }).compile();

    controller = module.get<PoliceDbController>(PoliceDbController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
