import { RequestHandler } from "express";
import { passwordHelpers } from "../../utils/passwordHelpers";
import { pool } from "../../config/db";
import { authService } from "./auth.service";


const register: RequestHandler = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const result = await authService.register(req.body)

    

    res.send({
      message: "User Register Successfully",
      data: result,
    });
  } catch (error) {
    res.send({
      message: error instanceof Error ? error.message : "something went wrong",
      data: error,
    });
  }
};

const login: RequestHandler = async(req, res, next)=>{
  try {

    const {email, password} = req.body
    const {user,token} = await authService.login(email,password)

    res.send({
      message: "User logged in Successfully",
      data: {user,token}
    })
    
  } catch (error) {
    res.send({
      message: error instanceof Error ? error.message : "something went wrong",
      data: error,
    });
  }
}

export const authController = { register, login };
