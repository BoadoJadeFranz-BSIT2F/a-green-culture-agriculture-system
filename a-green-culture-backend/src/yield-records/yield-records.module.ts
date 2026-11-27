import { Module } from '@nestjs/common';
import { YieldRecordsService } from './yield-records.service';
import { YieldRecordsController } from './yield-records.controller';
@Module({providers:[YieldRecordsService],controllers:[YieldRecordsController],exports:[YieldRecordsService]})
export class YieldRecordsModule {}
