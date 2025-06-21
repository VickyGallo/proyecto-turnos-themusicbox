    // back/src/controllers/usersController.ts
    import { Request, Response } from "express";
    import { createUser, getAllUsersService, getUserByIdService, loginUserService } from "../services/usersService";
    import { IUserResponseDTO } from "../dto/IUserDTO";

    export const getAllUsers = async (_req: Request, res: Response) => {
        try {
            const users: IUserResponseDTO[] = await getAllUsersService();
            res.status(200).json(users); // No 'return' aquí, la función termina después de enviar la respuesta
        } catch (error: unknown) {
            console.error("Error en getAllUsers:", error);
            if (error instanceof Error && error.message === "User not found") {
                res.status(404).json({ message: error.message }); // No 'return' aquí
            } else {
                res.status(500).json({
                    message: error instanceof Error ? error.message : "Error desconocido al obtener usuarios.",
                });
            }
        }
    };

    export const getUserById = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const user: IUserResponseDTO = await getUserByIdService(Number(id));
            res.status(200).json(user); // No 'return' aquí
        } catch (error: unknown) {
            console.error("Error en getUserById:", error);
            if (error instanceof Error && error.message === "User not found") {
                res.status(404).json({ message: error.message }); // No 'return' aquí
            } else {
                res.status(500).json({
                    message: error instanceof Error ? error.message : "Error desconocido al obtener usuario por ID.",
                });
            }
        }
    };

    export const register = async (req: Request, res: Response) => {
        try {
            // Extrae TODOS los campos requeridos por IUserRegisterDTO
            const { name, username, email, birthdate, nDni, password } = req.body;

            // Validación básica de todos los campos
            if (!name || !username || !email || !birthdate || !nDni || !password) {
                res.status(400).json({ message: 'Todos los campos (nombre, nombre de usuario, email, fecha de nacimiento, DNI y contraseña) son requeridos para el registro.' });
                return; // Importante: retornar aquí para salir temprano y no enviar más de una respuesta
            }

            // Convertir birthdate a Date si llega como string ISO (el input type="date" lo envía así)
            // Asegúrate de que createUser o tu modelo TypeORM manejen la conversión.
            const userToCreate = {
                name,
                username,
                email,
                birthdate: new Date(birthdate), // Convertir a Date
                nDni: Number(nDni),             // Asegurar que sea número
                password
            };

            const user: IUserResponseDTO = await createUser(userToCreate);

            res.status(201).json({
                message: "Usuario registrado exitosamente!", // Mensaje de éxito
                user // Datos del usuario registrado
            }); // No 'return' aquí
        } catch (error: unknown) {
            console.error("Error en register:", error);
            res.status(500).json({
                message: error instanceof Error ? error.message : "Error desconocido al registrar usuario.",
            }); // No 'return' aquí
        }
    };

    export const login = async (req: Request, res: Response) => {
        try {
            // El frontend ahora envía 'username' en lugar de 'email' para el login
            const { username, password } = req.body;

            if (!username || !password) {
                res.status(400).json({ message: 'Nombre de usuario y contraseña son requeridos para el login.' });
                return; // Importante: retornar aquí para salir temprano
            }

            // Pasa el username (no email) al servicio de login
            const user: IUserResponseDTO = await loginUserService(username, password);

            res.status(200).json({
                login: true,
                user,
                message: "Inicio de sesión exitoso!" // Mensaje de éxito
            }); // No 'return' aquí
        } catch (error: unknown) {
            console.error("Error en login:", error);
            if (error instanceof Error && error.message === "Credenciales inválidas") {
                res.status(401).json({ message: error.message }); // No 'return' aquí
            } else {
                res.status(500).json({
                    message: error instanceof Error ? error.message : "Error desconocido al intentar iniciar sesión.",
                });
            }
        }
    };

    // Asegúrate de que estas funciones también tienen los parámetros Request y Response
    // Incluso si no los usas aún, TypeScript de Express los espera.
    export const getUser = async (_req: Request, _res: Response) => {
        _res.status(501).send("GET /users/id no implementado aún."); // Implementación placeholder
    };
    export const deleteUser = async (_req: Request, _res: Response) => {
        _res.status(501).send("DELETE /users no implementado aún."); // Implementación placeholder
    };
    