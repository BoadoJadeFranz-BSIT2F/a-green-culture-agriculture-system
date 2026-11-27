import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { AccessGuard } from './common/access.guard';
import { AppController } from './app.controller';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { FarmsModule } from './farms/farms.module';
import { ProductsModule } from './products/products.module';
import { InventoriesModule } from './inventories/inventories.module';
import { OrdersModule } from './orders/orders.module';
import { PaymentsModule } from './payments/payments.module';
import { DeliveriesModule } from './deliveries/deliveries.module';
import { YieldRecordsModule } from './yield-records/yield-records.module';
import { User } from './users/user.entity';
import { DemoPaymentPreference } from './users/demo-payment-preference.entity';
import { Farm } from './farms/farm.entity';
import { Product } from './products/product.entity';
import { Inventory } from './inventories/inventory.entity';
import { Order } from './orders/order.entity';
import { OrderDetail } from './order-details/order-detail.entity';
import { Payment } from './payments/payment.entity';
import { Delivery } from './deliveries/delivery.entity';
import { YieldRecord } from './yield-records/yield-record.entity';

@Module({
 imports:[ConfigModule.forRoot({isGlobal:true}),
 TypeOrmModule.forRootAsync({inject:[ConfigService],useFactory:(config: ConfigService)=>({type:'mysql',host:config.get('DB_HOST','127.0.0.1'),port:Number(config.get('DB_PORT',3306)),username:config.get('DB_USERNAME','root'),password:config.get('DB_PASSWORD',''),database:config.get('DB_DATABASE','a_green_culture_db'),entities:[User,DemoPaymentPreference,Farm,Product,Inventory,Order,OrderDetail,Payment,Delivery,YieldRecord],synchronize:false,logging:false,timezone:'Z'})}),
 JwtModule.registerAsync({global:true,inject:[ConfigService],useFactory:(config: ConfigService)=>{const secret=config.get<string>('JWT_SECRET'); if(!secret||secret.length<32) throw new Error('JWT_SECRET must be at least 32 characters'); return {secret,signOptions:{expiresIn:'1h',algorithm:'HS256'}};}}),
 ThrottlerModule.forRoot([{ttl:60000,limit:120}]),AuthModule,UsersModule,FarmsModule,ProductsModule,InventoriesModule,OrdersModule,PaymentsModule,DeliveriesModule,YieldRecordsModule],
 controllers:[AppController],providers:[{provide:APP_GUARD,useClass:ThrottlerGuard},{provide:APP_GUARD,useClass:AccessGuard}]
})
export class AppModule {}
