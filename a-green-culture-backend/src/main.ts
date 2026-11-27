import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { HttpErrorFilter } from './common/http-error.filter';
async function bootstrap() {
 const app=await NestFactory.create(AppModule);
 app.use(helmet()); app.setGlobalPrefix('api/v1',{exclude:['','db-test']});
 app.useGlobalPipes(new ValidationPipe({whitelist:true,forbidNonWhitelisted:true,transform:true}));
 app.useGlobalFilters(new HttpErrorFilter());
 const port=Number(process.env.PORT||3001); await app.listen(port,'127.0.0.1');
 console.log(`A Green Culture running at http://localhost:${port}`);
}
bootstrap().catch(error=>{console.error(error);process.exit(1);});
