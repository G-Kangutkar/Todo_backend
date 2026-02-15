import supabase from "../config/supabase.config.js";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import { generateAccessToken } from "../utils/jwt.utils.js";

dotenv.config();

export const signup = async (req,res)=>{
    try {
        const {name,email,password,role} = req.body;

        if(!name||!email || !password ){
            return res.status(400).json({error:"name,emailand password is required field"})
        }

        const {data:existing,error:newError} = await supabase
        .from('user_profiles').select().eq('email',email)

        if(newError){
            return res.status(400).json({error:newError.message})
        }
        if(existing && existing.length > 0){
            return res.status(409).json({error:"Email is already existed"})
        }

        const hashedPass = await bcrypt.hash(password,10);
        const InputData = { name,email,password:hashedPass}
        if (role !== undefined){
            InputData.role = role;
        }
        const {data,error} =await supabase
        .from('user_profiles').insert([InputData]).select('name,email,role')

        if(error){
            return res.status(400).json({error:error.message})
        }

        res.status(200).json({
            message:"User registered successfully!",
            data
        })


    } catch (error) {
        res.status(500).json({error:error.message})
    }
}

export const login = async (req,res)=>{
    try {
        const {email , password} = req.body;
        if(!email || !password){
            return res.status(400).json({error:"email and password is required"})
        }

        const {data,error} = await supabase
        .from('user_profiles').select().eq('email',email).maybeSingle()

        if(error){
            return res.status(400).json({error:error.message})
        }

        if(!data ){
            return res.status(404).json({error:"User not found"})
        }


        const isMatch = await bcrypt.compare(password,data.password);
        if(!isMatch){
            return res.status(401).json({error:"Invalid credentials"})
        }
        // const token = jwt.sign(
        //     {id:data.id, email:data.email},process.env.JWT_SECRET,{expiresIn:"1h"}
        // )
        const accessToken = generateAccessToken(data);
        // const refreshToken = generateRefreshToken(data);

        res.status(200).json({
            message:"login successfully!",
            id:data.id,
            accessToken:accessToken,
            // refreshToken:refreshToken
        })

    } catch (error) {
        res.status(500).json({error:error.message})
    }
}

// export const refreshTokens = (req,res)=>{
//     try {
//         const {Token} =req.body;
//         if(!Token){
//             return res.status(400).json({
//                 status:false,
//                 error:"Refresh Token is missing"
//             })
//         }
//         const decoded = jwt.verify(Token,process.env.JWT_REFRESH_SECRET)
//         const newAccessToken = generateAccessToken({id:decoded.id,role:decoded.role})

//         res.status(200).json({accessToken:newAccessToken})
//     } catch (error) {
//         res.status(500).json({error:error.message})
//     }
// }