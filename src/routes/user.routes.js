import {Router} from "express";

import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";

const router = Router();


// GET USERS

router.get("/", getUsers);


// CREATE USER

router.post("/", createUser);


// UPDATE USER

router.put("/:id", updateUser);


// DELETE USER

router.delete("/:id", deleteUser);


export default router;