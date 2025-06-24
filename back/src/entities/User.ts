// back/src/entities/User.ts
import { Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Credential } from "./Credential";
import { Appointment } from "./Appointments";

@Entity ({
    name: "users"
})
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({
        unique: true, 
    })
    username: string; 

    @Column({
        unique: true,
    })
    email: string;

    @Column({ type: "date" })
    birthdate: Date;

    @Column({
        unique: true,
    })
    nDni: number;

    @OneToOne(() => Credential, credential => credential.user) 
    @JoinColumn()
    credentials: Credential;

    @OneToMany(() => Appointment, (appointment) => appointment.user)
    appointments: Appointment[];
}
