// back/src/controllers/usersController.ts
import { Request, Response } from "express";
import { createUser, getAllUsersService, getUserByIdService, loginUserService } from "../services/usersService";
import { IUserResponseDTO } from "../dto/IUserDTO";

export const getAllUsers = async (_req: Request, res: Response) => {
    try {
        const users: IUserResponseDTO[] = await getAllUsersService();
        res.status(200).json(users); 
    } catch (error: unknown) {
        console.error("Error en getAllUsers:", error);
        if (error instanceof Error && error.message === "User not found") {
            res.status(404).json({ message: error.message });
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
        res.status(200).json(user);
    } catch (error: unknown) {
        console.error("Error en getUserById:", error);
        if (error instanceof Error && error.message === "User not found") {
            res.status(404).json({ message: error.message });
        } else {
            res.status(500).json({
                message: error instanceof Error ? error.message : "Error desconocido al obtener usuario por ID.",
            });
        }
    }
};

export const register = async (req: Request, res: Response) => {
    try {
        const { name, username, email, birthdate, nDni, password } = req.body;

        console.log('*** REGISTER CONTROLLER - RECEIVED BODY ***', req.body);

        if (!name || !username || !email || !birthdate || !nDni || !password) {
            res.status(400).json({ message: 'Todos los campos (nombre, nombre de usuario, email, fecha de nacimiento, DNI y contraseña) son requeridos para el registro.' });
            return;
        }

        const userToCreate = {
            name,
            username,
            email,
            birthdate: new Date(birthdate), 
            nDni: Number(nDni),             
            password
        };

        const user: IUserResponseDTO = await createUser(userToCreate);

        res.status(201).json({
            message: "Usuario registrado exitosamente!", 
            user 
        });
    } catch (error: unknown) {
        console.error("Error en register:", error);
        if (error instanceof Error && (
            error.message.includes("El email ya está registrado") ||
            error.message.includes("El nombre de usuario ya está registrado") ||
            error.message.includes("El DNI ya está registrado")
        )) {
            res.status(409).json({ message: error.message });
        } else {
            res.status(500).json({
                message: error instanceof Error ? error.message : "Error desconocido al registrar usuario.",
            });
        }
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            res.status(400).json({ message: 'Nombre de usuario y contraseña son requeridos para el login.' });
            return;
        }

        const user: IUserResponseDTO = await loginUserService(username, password);

        res.status(200).json({
            login: true,
            user,
            message: "Inicio de sesión exitoso!"
        });
    } catch (error: unknown) {
        console.error("Error en login:", error);
        if (error instanceof Error && (
            error.message === "No existe el Username ingresado" || 
            error.message === "Contraseña incorrecta" ||
            error.message === "User not found associated with provided credentials." 
        )) {
            res.status(401).json({ message: error.message }); 
        } else {
            res.status(500).json({
                message: error instanceof Error ? error.message : "Error desconocido al intentar iniciar sesión.",
            });
        }
    }
};

export const getUser = async (_req: Request, _res: Response) => {
    _res.status(501).send("GET /users/id no implementado aún."); 
};
export const deleteUser = async (_req: Request, _res: Response) => {
    _res.status(501).send("DELETE /users no implementado aún."); 
};
