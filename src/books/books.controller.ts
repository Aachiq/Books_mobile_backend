import { Controller, Get, Param } from '@nestjs/common';
import { IBook } from './books.types';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {

    constructor(private readonly booksService: BooksService){}

    @Get()
    getAllBooks(): Promise<IBook[]> {
        return this.booksService.findAllBooks();
    }
    
}
