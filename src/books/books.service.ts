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

    async findOneBook(id: number): Promise<IBook | null> {
        const book = await this.bookRepository.findOne({
            where: {
                id: id
            }
        })

        if (!book) {
            throw new NotFoundException(`Book with ID ${id} not found`);
        }

        return book;
    }

}
