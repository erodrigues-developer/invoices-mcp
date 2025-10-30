import { Module } from '@nestjs/common';
import { SqsService } from './services/sqs.service';

@Module({
  providers: [SqsService],
  exports: [SqsService],
})
export class SqsModule {}
