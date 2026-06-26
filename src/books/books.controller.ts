import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { IBook } from './books.types';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {

    constructor(private readonly booksService: BooksService){}

    @Get()
    getAllBooks(): Promise<IBook[]> {
        return this.booksService.findAllBooks();
    }
    
    // don't check here ( | null) -> go to service
    @Get(':id')
    getBookById(@Param('id', ParseIntPipe) id: number): Promise<IBook> {
        return this.booksService.findBookById2(id)
    }

}
