// back/src/controllers/usersController.ts
import { Request, Response } from "express";
import { createUser, getAllUsersService, getUserByIdService, loginUserService } from "../services/usersService";

export const getAllUsers = async (_req: Request, res: Response) => {
    try {
        const users = await getAllUsersService();
        res.status(200).json(users);
    } catch (error: unknown) {
        console.error("Error en getAllUsers:", error);
        if (error instanceof Error) {
            if (error.message === "No users found") {
                return res.status(404).json({ message: error.message });
            }
            return res.status(500).json({ message: error.message });
        }
        res.status(500).json({ message: "Error desconocido al obtener usuarios." });
    }
};

export const getUserById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = await getUserByIdService(Number(id));
        res.status(200).json(user);
    } catch (error: unknown) {
        console.error("Error en getUserById:", error);
        if (error instanceof Error) {
            if (error.message === "User not found") {
                return res.status(404).json({ message: error.message });
            }
            return res.status(500).json({ message: error.message });
        }
        res.status(500).json({ message: "Error desconocido al obtener usuario por ID." });
    }
};

export const register = async (req: Request, res: Response) => {
    try {
        const { name, username, email, birthdate, nDni, password, confirmPassword } = req.body;

        if (!name || !username || !email || !birthdate || !nDni || !password || !confirmPassword) {
            return res.status(400).json({ message: 'Todos los campos son requeridos para el registro.' });
        }
        if (password !== confirmPassword) {
            return res.status(400).json({ message: 'Las contraseñas no coinciden.' });
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
            return res.status(400).json({ message: 'Formato de email inválido.' });
        }
        if (!/^\d{7,8}$/.test(String(nDni))) { 
            return res.status(400).json({ message: 'El DNI debe tener 7 u 8 dígitos numéricos.' });
        }
        if (password.length < 6 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
            return res.status(400).json({ message: 'La contraseña debe tener al menos 6 caracteres, una mayúscula y un número.' });
        }

        const birthdateAsDate = new Date(birthdate);
        const nDniAsNumber = Number(nDni);

        const user = await createUser({
            name,
            username,
            email,
            birthdate: birthdateAsDate,
            nDni: nDniAsNumber,
            password
        });

        res.status(201).json({
            message: "Usuario registrado exitosamente!",
            user
        });
    } catch (error: unknown) {
        console.error("Error en register:", error);
        if (error instanceof Error) {
            if (error.message.includes("ya está registrado")) {
                return res.status(409).json({ message: error.message });
            }

            return res.status(400).json({ message: error.message }); 
        }
        res.status(500).json({ message: "Error desconocido al registrar usuario." });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: 'Nombre de usuario y contraseña son requeridos para el login.' });
        }

        const user = await loginUserService(username, password);

        res.status(200).json({
            login: true,
            user,
            message: "Inicio de sesión exitoso!"
        });
    } catch (error: unknown) {
        console.error("Error en login:", error);
        if (error instanceof Error) {
            if (error.message === "Credenciales inválidas" || error.message.includes("User not found")) { 
                return res.status(401).json({ message: "Credenciales inválidas." }); 
            }
            return res.status(500).json({ message: error.message });
        }
        res.status(500).json({ message: "Error desconocido al intentar iniciar sesión." });
    }
};

export const getUser = async (_req: Request, _res: Response) => {
    _res.status(501).send("GET /users/id no implementado aún.");
};
export const deleteUser = async (_req: Request, _res: Response) => {
    _res.status(501).send("DELETE /users no implementado aún.");
};
