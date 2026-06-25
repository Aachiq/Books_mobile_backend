import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { BooksModule } from './books/books.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookEntity } from './books/book.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }), 
    BooksModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'M.ysql@12345',
      database: 'books_db',
      entities: [BookEntity],
      // Notice autoLoadEntities: true, so you don't need to manually list entities.
      synchronize: true,
    }),

  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
