export const validateSignup = (req, res, next) => {
  const { email, password ,confirmpassword } = req.body;

  const passRegex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  if (!email || !password || !confirmpassword) {
    return res.status(400).send({ message: "All fields required" });
  }

  const emailRegex = /^\S+@\S+\.\S+$/;

  if (!emailRegex.test(email)) {
    return res.status(400).send({ message: "Invalid email" });
  }

  if (!passRegex.test(password)) {
    return res.status(400).send({
      message:
        "Password must contain uppercase, number, special character & min 8 chars",
    });
  }
  if (password !== confirmpassword) {
    return res.status(400).send({message : "Passwords do not match"});
  }
  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send({ message: "All fields required" });
  }

  next();
};

export const validateForgotPassword = (req, res, next) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).send({ message: "Email is required" });
  }

  if (!email.includes("@")) {
    return res.status(400).send({ message: "Invalid email" });
  }

  next();
};

export const validateVerifyOtp = (req, res, next) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).send({ message: "Email and OTP are required" });
  }

  if (!email.includes("@")) {
    return res.status(400).send({ message: "Invalid email" });
  }

  if (otp.length !== 6 || isNaN(otp)) {
    return res.status(400).send({ message: "OTP must be 6 digits" });
  }

  next();
};

export const validateResetPassword = (req, res, next) => {
  const { email, newPassword } = req.body;

  const passRegex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  if (!email || !newPassword) {
    return res.status(400).send({ message: "All fields required" });
  }

  if (!email.includes("@")) {
    return res.status(400).send({ message: "Invalid email" });
  }

  if (!passRegex.test(newPassword)) {
    return res.status(400).send({
      message:
        "Password must contain uppercase, number, special character & min 8 chars",
    });
  }

  next();
};