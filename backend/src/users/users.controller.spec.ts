import { ForbiddenException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PassportModule } from '@nestjs/passport';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

describe('UsersController', () => {
  let controller: UsersController;
  const service = { update: jest.fn(), remove: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [PassportModule.register({ defaultStrategy: 'jwt' })],
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: service }],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('só altera ou apaga a própria conta', () => {
    const req = { user: { id: 'ana' } };

    expect(() => controller.update(req, 'bruno', {})).toThrow(ForbiddenException);
    expect(() => controller.remove(req, 'bruno')).toThrow(ForbiddenException);
    expect(service.update).not.toHaveBeenCalled();
    expect(service.remove).not.toHaveBeenCalled();

    controller.remove(req, 'ana');
    expect(service.remove).toHaveBeenCalledWith('ana');
  });
});
