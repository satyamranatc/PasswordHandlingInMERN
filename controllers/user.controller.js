import userModel from "../models/user.model.js";
import bcrypt from "bcrypt"
export async function registerUser(req,res)
{
    console.log("Hello")
    let {fullName,avatar,email,password} = req.body;

    password = await bcrypt.hash(password,10);

    await userModel.create({fullName,avatar,email,password});

    return res.json({msg:"User Created sucessfully!"})

}

export async function loginUser(req,res)
{

    let data = req.body;
    console.log(data)

    let user = await userModel.find({email: data.email});
    if(!user)
    {
        return res.json({msg:"Invalid Email!"})
    }
    
    else if(bcrypt.compareSync(data.password,user[0].password))
    {   
        return res.json({msg:"Invalid Password!"})
    }
    return res.json(user);
}