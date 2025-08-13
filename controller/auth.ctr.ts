import bcrypt from "bcrypt";
import { NextFunction, Request, Response } from "express";
import { users } from "../model/user.model";
import { acces_token_gen, refresh_token_gen } from "../utils/token_.get";
import { sendpasswordMail, sendVerifyMail } from "../utils/otp.sent";
import { customError } from "../error/custom.error";

export const registration = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { firstName, lastName, email, Password } = req.body;
    const checkUser = await users.findOne({ where: { email } });

    if (checkUser) {
        throw customError.badrequest(400,"user already exsist")    
}
    const salt = Number(process.env.PASSWORD_HASH);

    const hashedPassword = await bcrypt.hash(Password, salt);

    const random_num = +Array.from(
      { length: 6 },
      () => Math.floor(Math.random() * 9) + 1
    ).join("");
    const otpTime = Date.now() + 120000;
    await users.create({
      firstName,
      lastName,
      email,
      hashedPassword,
      otpsaved: random_num,
      otpTimer: otpTime,
    });

    await sendVerifyMail(email, random_num);

    res.status(200).json({
      message: "all good registreded, plese veryfy by your email",
    });
  } catch (error: any) {
    next(error)
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, Password } = req.body;
    const checkUser = await users.findOne({ where: { email } });

    if (!checkUser) {
throw customError.badrequest(400,"user not exsist")    }

    const password_check = await bcrypt.compare(
      Password,
      checkUser.hashedPassword
    );

    if (!password_check) {
throw customError.badrequest(400,"password is wrong")    }

    const payload: object = {
      email: email,
      id: checkUser.id,
      role: checkUser.role,
      isVerfied:checkUser.isVerfied
    };

    const acces_token: string | void = acces_token_gen(payload);
    const ref_acces_token: string | void = refresh_token_gen(payload);

    res.cookie("accesToken", acces_token, {
      httpOnly: true,
      maxAge: 15 * 1000 * 60,
    });
    res.cookie("refreshToken", ref_acces_token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    res.status(200).json({
      message: "good logining",
      acces_token,
    });
  } catch (error: any) {
    next(error)
  }
};

export const deleateAccount = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, Password } = req.body;
    const checkUser = await users.findOne({ where: { email } });

    if (!checkUser) {
throw customError.badrequest(400,"user is not exsist")    }

    const password_check = await bcrypt.compare(
      Password,
      checkUser.hashedPassword
    );

    if (!checkUser.isVerfied) {
throw customError.badrequest(400," you are not verif")    }

    if (!password_check) {
throw customError.badrequest(400,"password is wrong")    }

    users.destroy({ where: { email } });

    res.status(200).json({
      message: "good deleted",
    });
  } catch (error: any) {
    next(error)
  }
};

export const UppdateAccount = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { firstName, lastName, email, Password } = req.body;
    const checkUser = await users.findOne({ where: { email } });

    if (!checkUser) {
throw customError.badrequest(400,"user is not  exsist")    }

    const password_check = await bcrypt.compare(
      Password,
      checkUser.hashedPassword
    );
    

    if (!password_check) {
throw customError.badrequest(400,"password is wrong")    }

    await users.update({ firstName, lastName, email }, { where: { email } });

    res.status(200).json({
      message: "good uppdated",
    });
  } catch (error: any) {
    next(error)
  }
};

export const verify = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, otp } = req.body;
    const checkUser = await users.findOne({ where: { email } });

    if (!checkUser) {
throw customError.badrequest(400,"user is not  exsist")    }
    
    if (otp !== checkUser.dataValues.otpsaved) {
throw customError.badrequest(400,"otp is wrong")    }

    const now: number = Date.now();

    if (new Date(checkUser.otpTimer).getTime() < now) {
throw customError.badrequest(400,"otp is expired")    }

    await users.update({ isVerfied: true }, { where: { email } });

    res.status(200).json({
      message: "good uppdated",
    });
  } catch (error: any) {
    next(error)
  }
};


export const forgatePassword = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const email = (req.user as { email?: string })?.email;
    const checkUser = await users.findOne({ where: { email } });

    if (!checkUser || !email) {
throw customError.badrequest(400,"user is not  exsist")    }
    
    const random_num = Array.from(
      { length: 6 },
      () => Math.floor(Math.random() * 9) + 1
    ).join("").toString();

    sendpasswordMail(email, random_num)

    const salt = Number(process.env.PASSWORD_HASH);
    const hashedPassword = await bcrypt.hash(random_num, salt)

    await users.update({hashedPassword},{where:{email}})

    await users.update({ isVerfied: true }, { where: { email } });

    res.status(200).json({
      message: "password sended",
    });
  } catch (error: any) {
    next(error)
  }
};

export const changePassword = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const email = (req.user as { email?: string })?.email;
    const {newPassword} = req.body
    const checkUser = await users.findOne({ where: { email } });

    if (!checkUser || !email) {
throw customError.badrequest(400,"user is not exsist")    }
    
    const salt = Number(process.env.PASSWORD_HASH);

    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await users.update({hashedPassword},{where:{email}})

    res.status(200).json({
      message: "pasword is chenget",
    });
  } catch (error: any) {
    next(error)
  }
};

