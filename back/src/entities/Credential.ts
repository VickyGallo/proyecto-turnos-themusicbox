// back/src/entities/Credential.ts
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./User"; 

@Entity({
    name: "credentials",
})
export class Credential {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        length: 100,
        unique: true,
    })
    username: string;

    @Column()
    password: string;

    @OneToOne(() => User, user => user.credentials)
    @JoinColumn()
    user: User;
}
