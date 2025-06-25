// back/src/services/credentialService.ts
import { credentialRepository } from "../config/data-source";
import { Credential } from "../entities/Credential";
import bcrypt from "bcryptjs";
import { EntityManager, ILike } from "typeorm";

export const createCredential = async (entityManager: EntityManager, username: string, password: string): Promise<Credential> => {
    const usernameToStore = username.toLowerCase();
    const hashPassword = await bcrypt.hash(password, 10);

    const newCredential: Credential = entityManager.create(Credential, {
        username: usernameToStore, 
        password: hashPassword,
    });         
    const results: Credential = await entityManager.save(Credential, newCredential);      
        
    return results;
};

export const validateCredential = async (username: string, passwordAttempt: string): Promise<number> => {
    const usernameToLookup = username.toLowerCase(); 

    const foundCredential: Credential | null = await credentialRepository.findOne({
        where: {
            username: ILike(usernameToLookup),
        },
    });

    if (!foundCredential) {
        throw new Error("No existe el nombre de usuario ingresado.");
    }

    const isPasswordValid = await bcrypt.compare(passwordAttempt, foundCredential.password);

    if (!isPasswordValid) {
        throw new Error("Contraseña incorrecta.");
    }

    return foundCredential.id;
};
