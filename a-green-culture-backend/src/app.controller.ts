import { Controller, Get } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Public } from './common/security';
@Controller()
export class AppController {
  constructor(private readonly db: DataSource) {}
  @Public() @Get() home() { return {message:'A Green Culture Backend is Running!'}; }
  @Public() @Get('db-test') async test() { const [result]=await this.db.query('SELECT VERSION() AS version, DATABASE() AS db'); return {success:true,...result}; }
}
