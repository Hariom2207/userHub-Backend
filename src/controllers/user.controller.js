import {
  getUsersService,
  createUserService,
  updateUserService,
  deleteUserService,
} from "../services/user.service.js";

// GET USERS

export const getUsers = async (
  req,
  res
) => {

  try {

    const users =
      await getUsersService();

    res.status(200).json(users);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// CREATE USER

export const createUser = async (
  req,
  res
) => {

  try {

    const user =
      await createUserService(
        req.body
      );

    res.status(201).json(user);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// UPDATE USER

export const updateUser = async (
  req,
  res
) => {

  try {

    const updatedUser =
      await updateUserService(
        req.params.id,
        req.body
      );

    res.status(200).json(updatedUser);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// DELETE USER

export const deleteUser = async (
  req,
  res
) => {

  try {

    await deleteUserService(
      req.params.id
    );

    res.status(200).json({
      message: "User Deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};