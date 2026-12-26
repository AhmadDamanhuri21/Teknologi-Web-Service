
import { Test, TestingModule } from '@nestjs/testing';
import { of } from 'rxjs';

import { DestinasiController } from './destinasi.controller';

describe('DestinasiController', () => {
  let controller: DestinasiController;

  const destinasiClientMock = {
    send: jest.fn().mockReturnValue(of({})),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [DestinasiController],
      providers: [
        {
          provide: 'DESTINASI_SERVICE',
          useValue: destinasiClientMock,
        },
      ],
    }).compile();

    controller = module.get<DestinasiController>(DestinasiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
