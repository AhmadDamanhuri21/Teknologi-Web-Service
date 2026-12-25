import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from './prisma.service';

const prismaMock = {
  $connect: jest.fn().mockResolvedValue(undefined),
  $disconnect: jest.fn().mockResolvedValue(undefined),
};

jest.mock('@prisma/adapter-mariadb', () => ({
  PrismaMariaDb: jest.fn().mockImplementation(() => ({})),
}));

jest.mock('../generated/prisma/client', () => ({
  PrismaClient: class {
    $connect = prismaMock.$connect;
    $disconnect = prismaMock.$disconnect;
  },
}));

describe('PrismaService', () => {
  let service: PrismaService;

  beforeEach(async () => {
    process.env.DATABASE_URL =
      'mysql://test:test@localhost:3306/test_db';

    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [PrismaService],
    }).compile();

    service = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should connect to database on module initialization', async () => {
    await service.onModuleInit();
    expect(prismaMock.$connect).toHaveBeenCalled();
  });

  it('should disconnect from database on module destruction', async () => {
    await service.onModuleDestroy();
    expect(prismaMock.$disconnect).toHaveBeenCalled();
  });
});
