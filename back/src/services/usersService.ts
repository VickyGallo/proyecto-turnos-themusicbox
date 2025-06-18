import { AppDataSource, userRepository } from "../config/data-source";
import { IUserRegisterDTO, IUserResponseDTO } from "../dto/IUserDTO";
import { User } from "../entities/User";
import IUser from "../interfaces/IUser";
import { createCredential, validateCredential } from "./credentialService";

const usersDB: IUser[] = [{
    id: 1,
    name: "Juan Pérez",
    email: "juan.perez@email.com",
    birthdate: new Date("1990-05-15"),
    nDni: 12345678,
    credentialsId: 1,
},
{
    id: 2,
    name: "Ana Gómez",
    email: "ana.gomez@email.com",
    birthdate: new Date("1985-10-22"),
    nDni: 87654321,
    credentialsId: 2,
}];

let userId = 3;

export const getAllUsersService = async (): Promise<IUserResponseDTO[]> => {
  const users: User[] = await userRepository.find({
    relations: {
      appointments: true,
    }
  });
  return users.map((user) => ({
    id: user.id,
    name: user.name,
    birthdate: user.birthdate,
    email: user.email,
    nDni: user.nDni,
    appointments: user.appointments,
  }));
};

export const getUserByIdService = async (id: number): Promise<IUserResponseDTO> => {
  const foundUser: User | null = await userRepository.findOne({
    where: {
      id,
    },
    relations: {
      appointments: true,
    }
  });

  if (!foundUser) throw new Error("User not found");

  return {
    id: foundUser.id,
    name: foundUser.name,
    birthdate: foundUser.birthdate,
    email: foundUser.email,
    nDni: foundUser.nDni,
    appointments: foundUser.appointments,
  };
};

export const createUser = async (userDTO: IUserRegisterDTO): Promise<IUserResponseDTO> => {
const resultUser: User = await AppDataSource.transaction(async (entityManager) => {
const newCredential = await createCredential(entityManager, userDTO.username, userDTO.password);

const newUser: User = entityManager.create(User, {
    name: userDTO.name,
    email: userDTO.email,
    birthdate: userDTO.birthdate,
    nDni: userDTO.nDni,
    credentials: newCredential,
});

const results = await entityManager.save(User, newUser);
return results;
}) 

return {
  id: resultUser.id,
  name: resultUser.name,
  birthdate: resultUser.birthdate,
  email: resultUser.email,
  nDni: resultUser.nDni,
  appointments: resultUser.appointments
};
};

export const loginUserService = async (username: string, password: string) => {
  const credentialsId: number = await validateCredential(username, password);

  const foundUser: User | null = await userRepository.findOne({
where: {
  credentials: {
    id: credentialsId,
  },
},
relations: {
      appointments: true,
    }
  });

  if (!foundUser) {
    throw new Error("User not Found");
  }

  return {
    id: foundUser.id,
  name: foundUser.name,
  birthdate: foundUser.birthdate,
  email: foundUser.email,
  nDni: foundUser.nDni,
  appointments: foundUser.appointments
  };
}
