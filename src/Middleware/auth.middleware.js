import jwt from 'jsonwebtoken';

const verifyToken = (req, res, next) => {
    let token;
    let authHeader = req.headers.authorization || req.headers.Authorization;
    if(authHeader && authHeader.startsWith("Bearer")){
        token =  authHeader.split(" ")[1];
    }

    if(!token){
        return res.status(401).json({
            msg:"Unauthorized",
            status:401,
            success:false
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch(error){
        return res.status(401).json({
            msg:"Invalid Token",
            status:401,
            success:false
        })
    }

}

export default verifyToken;