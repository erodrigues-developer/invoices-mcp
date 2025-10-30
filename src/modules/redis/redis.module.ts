import { Module } from '@nestjs/common';
import { RedisModule as IoredisModule } from '@nestjs-modules/ioredis';
import RedisService from './services/redis.service';

@Module({
  providers: [RedisService],
  imports: [
    IoredisModule.forRoot({
      type: 'single',
      url: `${process.env.REDIS_SCHEMA ?? 'redis'}://${process.env.REDIS_HOST ?? '172.24.0.18'}:${process.env.REDIS_PORT ?? 6379}`,
    }),
  ],
  exports: [IoredisModule, RedisService],
})
export class RedisModule {}
