import * as UserRepo from "../repositories/user.repo.js";

export const getUser = async (filter, options = {}) => {
    try {
        return await UserRepo.findUser(filter, options);
    } catch (err) {
        console.log(err);
        throw new Error("Error! ", { cause: err });
    }
};

export const getUsers = async (filter, options = {}) => {
    try {
        if (!options.page) options.page = 1;
        if (!options.limit) options.limit = 5;
        return await UserRepo.findUsers(filter, options);
    } catch (err) {
        console.log(err);
        throw new Error("Error! ", { cause: err });
    }
};
