// back/src/entities/Appointments.ts
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, JoinColumn } from "typeorm";
import { User } from "./User";

export enum AppointmentStatus {
    ACTIVE = "ACTIVO", 
    CANCELLED = "CANCELADO" 
}

@Entity({
    name: "appointments", 
})
export class Appointment {
    @PrimaryGeneratedColumn()
    id: number;
    
    @Column({ type: "date" }) 
    date: Date; 

    @Column()
    time: string;

    @Column({ length: 255, nullable: true }) 
    description: string;

    @Column({
        type: "enum",
        enum: AppointmentStatus,
        default: AppointmentStatus.ACTIVE,
    })
    status: AppointmentStatus;

    @ManyToOne(() => User, (user) => user.appointments)
    @JoinColumn({ name: 'userId' }) 
    user: User; 
}
