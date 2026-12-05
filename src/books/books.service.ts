import { Injectable, NotFoundException } from '@nestjs/common';
import { IBook } from './books.types';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookEntity } from './book.entity';

@Injectable()
export class BooksService {

    constructor(@InjectRepository(BookEntity) private readonly bookRepository: Repository<BookEntity>) {}

    findAllBooks(): Promise<IBook[]> {
        return this.bookRepository.find()
    }
    
    async findAllBooks2(): Promise<IBook[]> {
      // code with handling result -> usniss logic inside service not controller
      const books = await this.bookRepository.find();

      if (books.length === 0) {
        throw new NotFoundException('No books found');
      }

      return books;
    }
    
    // findById without expetion ---> we need specify null type in return
    async findBookById(id: number): Promise<BookEntity | null> {

        const book = await this.bookRepository.findOne({
            where: { id },
        });

        return book;
    }

    // findById with expetion ---> no need specify null type in return
    async findBookById2(id: number): Promise<IBook> {
        const book = await this.bookRepository.findOne({
            where: { id: id }
        })
        
        // here handle not book using exeption to avoid null type
        if (!book) {
            throw new NotFoundException(`Book with ID ${id} not found`);
        }
        
        return book;
    }
}
