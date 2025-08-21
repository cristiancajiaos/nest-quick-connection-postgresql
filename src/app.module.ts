import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'nest_foo',
      password: 'nest_foo',
      database: 'nest_foo',
      entities: []
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
