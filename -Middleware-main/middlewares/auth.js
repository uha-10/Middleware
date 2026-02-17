const auth = (req, res, next) => {
    const token = req.headers["authorization"];

    if(!token){
        return res.status(401).json({
            message:"Unauthorized"
        });
    }
    

    if(token === "secret123"){
        next();
    }else{
        res.status(403).json({
            message: "Forbidden"
        });
    }
};

module.exports = auth;