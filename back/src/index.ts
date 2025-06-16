import server from "./server";
import dotenv from 'dotenv';
import { AppDataSource } from "./config/data-source";
import { prototype } from "events";
import "reflect-metadata";
// import { PORT } from "./config/envs";

dotenv.config();

const PORT = process.env.PORT || 3000;

AppDataSource.initialize().then(() => {
  console.info("DB Conection established")
  server.listen(PORT, () => {
  console.info(`Server listening on http://localhost:${PORT}`);
});
}).catch((error: unknown) => console.log(error));














// const mensaje: string = "¡Bienvenido a The Music Box!";
// const capacidadMaximaSala: number = 5;
// const salaDisponible: boolean = true;
// const equiposEnSala: string[] = ["bateria", "amplificador", "microfono"];

// console.log("--- Prueba de Variables ---");
// console.log(mensaje);
// console.log(`Capacidad máxima: ${capacidadMaximaSala}`);
// console.log(`Sala disponible: ${salaDisponible}`);
// console.log(`Equipos: ${equiposEnSala.join(", ")}`);



// const salaAcustica: SalaEnsayo = {
//   id: 1,
//   nombre: "Sala Acústica",
//   capacidad: 3,
//   precioPorHora: 15000,
//   disponible: true,
//   equipamiento: ["microfono", "parlante", "guitarra acustica"]
// };

// const miPrimerTurno: Turno = {
//   id: 101,
//   usuarioId: 1,
//   salaId: 1,
//   fecha: "20-06-2025",
//   horaInicio: "19:00",
//   duracionHoras: 2,
//   estado: "Pendiente"
// };

// console.log(salaAcustica);
// console.log(miPrimerTurno);

// // Clases
// class Usuario {
//   id: number;
//   nombre: string;
//   email: string;
//   private contrasenaHash: string;

//   constructor(id: number, nombre: string, email: string, contrasena: string) {
//     this.id = id;
//     this.nombre = nombre;
//     this.email = email;
//     this.contrasenaHash = this.generarHashContrasena(contrasena); 
//   }

//   // info pública
//   saludar(): string {
//     return `Hola, soy ${this.nombre} y mi email es ${this.email}.`;
//   }

//   // info privada
//   private generarHashContrasena(contrasena: string): string {
//     return `hash_${contrasena}_seguro`;
//   }

//   getContrasenaDisplay(): string {
//     return this.contrasenaHash.substring(0, 10) + '...';
//   }
// }

// const nuevoUsuario = new Usuario(2, "Nico Ruiz", "nicoruiz@mail.com", "Nicoruiz123");

// console.log(nuevoUsuario.saludar());
// console.log(`Hash de contraseña (parcial): ${nuevoUsuario.getContrasenaDisplay()}`);

// function calcularCostoTotalTurno(turno: Turno, precioPorHoraSala: number): number {
//   if (turno.estado === 'Cancelado') {
//     return 0; 
//   }
//   return turno.duracionHoras * precioPorHoraSala;
// }

// const obtenerEstadoTurno = (turno: Turno): string => {
//   return `El turno del ${turno.fecha} en la sala ${turno.salaId} está ${turno.estado}.`;
// };

// const costo = calcularCostoTotalTurno(miPrimerTurno, salaAcustica.precioPorHora);
// console.log(`Costo del turno: $${costo}`);
// console.log(obtenerEstadoTurno(miPrimerTurno));

// function procesarDato(dato: string | number) {
//   if (typeof dato === 'string') {
//     console.log(`Dato es un string: ${dato.toUpperCase()}`);
//   } else {
//     console.log(`Dato es un número: ${dato * 2}`);
//   }
// }

// procesarDato("hola MusicBox");
// procesarDato(123);

// enum DiaSemana {
//   Domingo = 0,
//   Lunes = 1,
//   Martes = 2,
//   Miercoles = 3,
//   Jueves = 4,
//   Viernes = 5,
//   Sabado = 6,
  
// }

// console.log(`El Sábado es el día: ${DiaSemana.Sabado}`);
// console.log(`El Lunes es el día: ${DiaSemana[1]}`);


// function esHorarioValido(fecha: string, hora: string): boolean {
//   const dateObj = new Date(fecha);
//   const dia = dateObj.getDay(); 
//   const horaNum = parseInt(hora.split(':')[0]); 

//   if (dia === DiaSemana.Domingo) {
//     console.log("-> Domingo: No se permite reservar.");
//     return false; 
//   } else if (dia >= DiaSemana.Lunes && dia <= DiaSemana.Viernes) {
//     // Lunes a Viernes: 13:00 a 22:00 hs
//     const isValid = horaNum >= 13 && horaNum <= 22;
//     console.log(`-> Lunes-Viernes: ${isValid ? "Válido" : "Inválido"}.`);
//     return isValid;
//   } else if (dia === DiaSemana.Sabado) {
//     // Sábados: 9:00 a 13:00 hs
//     const isValid = horaNum >= 9 && horaNum <= 13;
//     console.log(`-> Sábado: ${isValid ? "Válido" : "Inválido"}.`);
//     return isValid;
//   }
// }

// console.log(`2025-06-16 15:00 (Lunes): ${esHorarioValido("2025-06-16", "15:00")}`); // Esperado: true
// console.log(`2025-06-15 10:00 (Domingo): ${esHorarioValido("2025-06-15", "10:00")}`); // Esperado: false
// console.log(`2025-06-14 10:00 (Sábado): ${esHorarioValido("2025-06-14", "10:00")}`); // Esperado: true
// console.log(`2025-06-14 15:00 (Sábado): ${esHorarioValido("2025-06-14", "15:00")}`); // Esperado: false
// console.log(`2025-06-17 23:00 (Martes): ${esHorarioValido("2025-06-17", "23:00")}`); // Esperado: false (fuera de horario)
// console.log(`2025-06-18 13:00 (Miércoles): ${esHorarioValido("2025-06-18", "13:00")}`); // Esperado: true (hora de inicio)