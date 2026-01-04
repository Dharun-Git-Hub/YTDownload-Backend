import path from "path";
import fs from "fs";
import * as Helpers from "../helpers/controller.helper.js";
import { downloadVideo } from "../repositories/user.repo.js";
import * as UserServices from "../services/user.service.js";

export const findUser = async (req, res) => {
    try {
        console.log("Body: ", req.body);
        const { filter = {}, options = {} } = req.body;
        const user = await UserServices.getUser(filter, options);
        if (!user) return Helpers.handleSuccess(res, 400, "User Not Found!");
        return Helpers.handleSuccess(res, 200, "User Found!", user);
    } catch (err) {
        return Helpers.handleCatch(res, err);
    }
};

export const findUsers = async (req, res) => {
    try {
        const { filter = {}, options = {} } = req.body;
        const users = await UserServices.getUsers(filter, {
            lean: true,
            ...options,
        });
        if (!users) return Helpers.handleError(res, 400);
        return Helpers.handleSuccess(res, 200, "User Found!", users);
    } catch (err) {
        return Helpers.handleCatch(res, err);
    }
};

export const downloadYT = async (req, res) => {
    try {
        // const downloadDir = `./downloads/${Date.now()}-${Math.random()
        //     .toString(36)
        //     .slice(2)}`;
        const filePath = await downloadVideo(req.body.url);
        const fileName = path.basename(filePath);

        // Respond with the URL the frontend can use
        res.json({
            videoUrl: `http://172.25.173.223:3000/videos/${encodeURIComponent(
                fileName
            )}`,
        });
        // setTimeout(() => {
        //     fs.unlink(filePath, (err) => {
        //         if (err) console.error("Error deleting video:", err);
        //         else console.log("Temporary video deleted:", fileName);
        //     });
        // }, 2 * 60 * 1000); // 2 minutes
    } catch (err) {
        return Helpers.handleCatch(res, err);
    }
};
