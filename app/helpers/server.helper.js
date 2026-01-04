import { sampleUsers } from "../../seed.js"
import userModel from "../models/user.model.js"

export const insertDummyUsers = async () => {
    try{
        const users = await userModel.countDocuments()
        if(users === 0)
            await userModel.insertMany(sampleUsers)
    }
    catch(err){
        console.log(err)
        throw new err
    }
}