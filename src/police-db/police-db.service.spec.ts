import { Test, TestingModule } from '@nestjs/testing';
import { PoliceDbService } from './police-db.service.js';

describe('PoliceDbService', () => {
  let service: PoliceDbService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PoliceDbService],
    }).compile();

    service = module.get<PoliceDbService>(PoliceDbService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
