import { Router } from "express";
// import { createUser, getUser, deleteUser} from "../controllers/usersControllers"; 
import usersRouter from "./usersRouter";
import appoitmentsRouter from "./appointmentsRouter";

const router: Router = Router();

router.use("/users", usersRouter);
router.use("/appointments", appoitmentsRouter);

// router.get("/users");


// router.delete("/users");

export default router;