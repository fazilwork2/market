import nodeemail from "nodemailer";
export const transporter = nodeemail.createTransport({
  service: "gmail",
  auth: {
    user: "fsadikov574@gmail.com",
    pass: "avls fybg rjkp dxoo"
  },
});

export async function sendVerifyMail(userEmail:string,otp:number) {
  try {
    let info = await transporter.sendMail({
      from: 'fsadikov574@gmail.com',
      to: userEmail,
      subject: `${otp}`,
      html: `thsi is your one time password ${otp}`,
    });

    console.log("Письмо отправлено: %s", info.messageId);
  } catch (error) {
    console.error("Ошибка при отправке:", error);
  }
}

export async function sendpasswordMail(userEmail:string,password:string) {
  try {
    let info = await transporter.sendMail({
      from: 'fsadikov574@gmail.com',
      to: userEmail,
      subject: `${password}`,
      html: `thsi is your password for this time plese chang after login ${password}`,
    });

    console.log("Письмо отправлено: %s", info.messageId);
  } catch (error) {
    console.error("Ошибка при отправке:", error);
  }
}