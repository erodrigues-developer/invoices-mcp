import { GetObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Readable } from 'stream';

@Injectable()
export class S3Service {
  constructor(private readonly configService: ConfigService,
    private readonly s3Client: S3Client,
  ) {
    const accessKeyEnabled = this.configService.get<boolean>(
      'aws.accessKeyEnabled',
    );
    const s3ClientParams = {
      region: this.configService.get<string>('aws.s3.region'),
      ...(accessKeyEnabled && {
        credentials: {
          accessKeyId: this.configService.get<string>('aws.s3.accessKey'),
          secretAccessKey: this.configService.get<string>(
            'aws.s3.secretAccessKey',
          ),
        },
      }),
    };
    this.s3Client = new S3Client(s3ClientParams);
  }

  async readBinaryFile(file: string, bucket: string) {
    const params = {
      Bucket: bucket,
      Key: file,
    };

    const command = new GetObjectCommand(params);
    const { Body } = await this.s3Client.send(command);

    if (Body instanceof Readable) {
      const chunks = [];
      for await (const chunk of Body) {
        chunks.push(chunk);
      }
      return Buffer.concat(chunks);
    } else {
      throw new Error('Expected a stream but did not receive one.');
    }
  }
}
