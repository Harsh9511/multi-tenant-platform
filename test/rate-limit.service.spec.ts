import { Test } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { RateLimitService } from '../src/rate-limit/rate-limit.service';

describe('RateLimitService', () => {
  let service: RateLimitService;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        RateLimitService,
        {
          provide: ConfigService,
          useValue: {
            get: (key: string) => {
              if (key === 'REDIS_HOST') return 'localhost';
              if (key === 'REDIS_PORT') return '6379';
              return null;
            },
          },
        },
      ],
    }).compile();

    service = moduleRef.get(RateLimitService);
  });

  // Basic test that allows requests inside limit.
  it('should allow requests within limit', async () => {
    const result = await service.consume('test-key-1', 5, 60);
    expect(result.allowed).toBe(true);
  });
});
