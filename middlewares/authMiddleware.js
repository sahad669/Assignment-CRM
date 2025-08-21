import jwt from "jsonwebtoken";

export const userloged = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "You are not logged in" });
  }

  try {
    const verified = jwt.verify(token, "secret");
    req.user = verified;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token", error: error.message });
  }
};

export const checkAdmin = (req,res,next)=>{
  if(req.user?.role !=='admin'){
   return res.json({message:"admins only can add new user"})
  }
  next()

}

export const checkStaff = (req,res,next)=>{
   if(req.user?.role!=='staff'){
    return res.json({message:"admins only can add new user"})
   }
   next()
}
