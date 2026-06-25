import { Controller, Get, Param } from '@nestjs/common';

interface IBook {
    id: number;
    title: string;
    description: string;
    image: string;
}

@Controller('books')
export class BooksController {

    public books: IBook[] = [
        {
            id: 1,
            title: "Atomic Habits",
            description: "Build good habits and break bad ones.",
            image: "https://picsum.photos/200/300?random=1",
        },
        {
            id: 2,
            title: "The Alchemist",
            description: "A journey of self-discovery.",
            image: "https://picsum.photos/200/300?random=2",
        },
        {
            id: 3,
            title: "Deep Work",
            description: "Rules for focused success.",
            image: "https://picsum.photos/200/300?random=5",
        },
        {
            id: 4,
            title: "Rich Dad Poor Dad",
            description: "What the rich teach their kids about money.",
            image: "https://picsum.photos/200/300?random=5",
        },
        {
            id: 5,
            title: "Clean Code",
            description: "A handbook of agile software craftsmanship.",
            image: "https://picsum.photos/200/300?random=4",
        },
        {
            id: 6,
            title: "Rich Dad Poor Dad",
            description: "What the rich teach their kids about money.",
            image: "https://picsum.photos/200/300?random=5",
        },
    ];

    @Get()
    getAllBooks(): IBook[] {
        return this.books;
    }

    @Get('/:id')
    getOneBooks(@Param('id') id: number): IBook | undefined {
        return this.books.find(b => b.id === Number(id));
    }
}
