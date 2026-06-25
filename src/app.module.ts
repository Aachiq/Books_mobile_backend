import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { BooksModule } from './books/books.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookEntity } from './books/book.entity';
import { UsersModule } from './users/users.module';
import { UserEntity } from './users/user.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }), 
    TypeOrmModule.forRoot({
      type: 'mysql',

      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'M.ysql@12345',
      database: 'books_db',

      entities: [BookEntity, UserEntity],
      
      // Notice autoLoadEntities: true, so you don't need to manually list entities.
      synchronize: true,
    }),
    BooksModule,
    UsersModule,

  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
