import { Request, Response } from "express";
import { createUser, getAllUsersService, getUserByIdService, loginUserService } from "../services/usersService";
import { IUserResponseDTO } from "../dto/IUserDTO";
import { error } from "console";

export const getAllUsers = async (_req: Request, res: Response) => {
try {
const users: IUserResponseDTO[] = await getAllUsersService();
res.status(200).json(users);
} catch (error:unknown) {
    if (error instanceof Error && error.message == "User not found")
    res.status(500).json({
        message: error instanceof Error ? error.message : "Unknown Error",
    })
};
    // res.status(200).send("Obtener el listado de todos los Usuarios");
    };


export const getUserById = async (req: Request, res: Response) => {
    try {
const {id} = req.params;
        const user: IUserResponseDTO = await getUserByIdService(Number(id)); 
res.status(200).json(user);
} catch (error:unknown) {
    if (error instanceof Error && error.message == "User not found") {
       res.status(404).json({
        message: error.message,
    });  
    }   
};
   res.status(500).json({
        message: error instanceof Error ? error.message : "Unknow Error",
    }); 
    // res.status(200).send("Obtener detalle de un Usuario especifico");
    };


export const register = async (req: Request, res: Response) => {
    try {
    const user: IUserResponseDTO = await createUser(req.body); 
    res.status(200).json(user);
} catch (error:unknown) {
    res.status(500).json({
        message: error instanceof Error ? error.message : "Unknown Error",
    })
};
    // res.status(200).send("Registro de nuevo Usuario");
    };


export const login = async (req: Request, res: Response) => {
     try {
        const { username, password } = req.body
   const user: IUserResponseDTO = await loginUserService(username, password); 
   res.status(200).json({
    login: true,
    user,
})
} catch (error:unknown) {
    res.status(500).json({
        message: error instanceof Error ? error.message : "Unknown Error",
    })
};
    // res.status(201).send("Login de usuario a la aplicacion");
    };

export const getUser = async () => {}

export const deleteUser = async () => {}
