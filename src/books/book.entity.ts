import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('books')
export class BookEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    title!: string;
    
    @Column()
    description!: string;
    
    @Column()
    image!: string;
}