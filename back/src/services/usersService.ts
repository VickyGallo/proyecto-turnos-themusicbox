// back/src/services/usersService.ts
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import { Credential } from "../entities/Credential";
import { IUserRegisterDTO, IUserResponseDTO } from "../dto/IUserDTO";
import { createCredential, validateCredential } from "./credentialService"; 

export const userRepository = AppDataSource.getRepository(User);
export const credentialRepository = AppDataSource.getRepository(Credential);

export const createUser = async (userData: IUserRegisterDTO): Promise<IUserResponseDTO> => {
    const existingUserByEmail = await userRepository.findOne({ where: { email: userData.email } });
    if (existingUserByEmail) {
        throw new Error("El email ya está registrado.");
    }
    const existingUserByUsername = await userRepository.findOne({ where: { username: userData.username } });
    if (existingUserByUsername) {
        throw new Error("El nombre de usuario ya está registrado.");
    }
    const existingUserByDni = await userRepository.findOne({ where: { nDni: userData.nDni } });
    if (existingUserByDni) {
        throw new Error("El DNI ya está registrado.");
    }

    return await AppDataSource.transaction(async entityManager => {
        const newUser = entityManager.create(User, {
            name: userData.name,
            username: userData.username, 
            email: userData.email,
            birthdate: userData.birthdate,
            nDni: userData.nDni,
        });

        const savedUser = await entityManager.save(User, newUser);

        const newCredential = await createCredential(entityManager, userData.username, userData.password); // Asumo que createCredential espera username y password
        newCredential.user = savedUser; 
        await entityManager.save(Credential, newCredential);

        return {
            id: savedUser.id,
            name: savedUser.name,
            username: savedUser.username, 
            email: savedUser.email,
            birthdate: savedUser.birthdate,
            nDni: savedUser.nDni,
            appointments: [] 
        };
    });
};

export const getAllUsersService = async (): Promise<IUserResponseDTO[]> => {
    const users = await userRepository.find({ relations: ['appointments', 'credentials'] }); 
    if (!users || users.length === 0) {
        throw new Error("No users found");
    }
    return users.map(user => ({
        id: user.id,
        name: user.name,
        username: user.username, 
        email: user.email,
        birthdate: user.birthdate,
        nDni: user.nDni,
        appointments: user.appointments || [],
    }));
};

export const getUserByIdService = async (id: number): Promise<IUserResponseDTO> => {
    const user = await userRepository.findOne({ where: { id }, relations: ['appointments', 'credentials'] }); 
    if (!user) {
        throw new Error("User not found");
    }
    return {
        id: user.id,
        name: user.name,
        username: user.username, 
        email: user.email,
        birthdate: user.birthdate,
        nDni: user.nDni,
        appointments: user.appointments || [],
    };
};

export const loginUserService = async (usernameOrEmail: string, passwordAttempt: string): Promise<IUserResponseDTO> => {
    const credentialsId: number = await validateCredential(usernameOrEmail, passwordAttempt);

    const foundUser = await userRepository.findOne({
        where: {
            credentials: { id: credentialsId }
        },
        relations: ['appointments', 'credentials']
    });

    if (!foundUser) {
        throw new Error("User not found associated with provided credentials."); 
    }

    return {
        id: foundUser.id,
        name: foundUser.name,
        username: foundUser.username, 
        email: foundUser.email,
        birthdate: foundUser.birthdate,
        nDni: foundUser.nDni,
        appointments: foundUser.appointments || []
    };
};
