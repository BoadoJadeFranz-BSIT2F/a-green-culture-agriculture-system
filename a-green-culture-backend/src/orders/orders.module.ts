import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { OrderDetailsController } from './order-details.controller';
@Module({providers:[OrdersService],controllers:[OrdersController,OrderDetailsController],exports:[OrdersService]})
export class OrdersModule {}
