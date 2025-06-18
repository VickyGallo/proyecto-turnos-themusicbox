import { credentialRepository } from "../config/data-source";
import { Credential } from "../entities/Credential";
import ICredential from "../interfaces/ICredential";
import bcrypt from "bcryptjs"
import { EntityManager } from "typeorm";

const credentialsDB: ICredential[] = [
  { id: 1, username: 'usuario1', password: 'pass123' },
  { id: 2, username: 'usuario2', password: 'clave456' },
  { id: 3, username: 'usuario3', password: 'secreto789' }
];

let credentialId = 4;

export const createCredential = async (entityManager: EntityManager, username: string, password: string): Promise<Credential> => {
  const hashPassword = await bcrypt.hash(password, 10);

    const newCredential: Credential = entityManager.create(Credential, {
          username,
          password: hashPassword,
    });    
    const results: Credential = await entityManager.save(Credential, newCredential);    
        
    return results;
    };

export const validateCredential = async (username: string, password: string): Promise<number> => {
    const foundCredential: Credential | null = await credentialRepository.findOne({
      where: {
        username,
      },
    })
if (!foundCredential) throw new Error("No existe el Username ingresado");

const isPasswordValId = await bcrypt.compare(password, foundCredential.password);

if (!isPasswordValId) throw new Error("Contraseña incorrecta");

return foundCredential.id;
};
    
