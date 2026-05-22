import {User} from "../models/user.model.js";


// GET USERS

export const getUsersService =
  async () => {

    return await User.find();

};


// CREATE USER

export const createUserService =
  async (data) => {

    return await User.create(data);

};



// UPDATE USER

export const updateUserService =
  async (id, data) => {

    return await User.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
      }
    );

};



// DELETE USER

export const deleteUserService =
  async (id) => {

    return await User.findByIdAndDelete(id);

};