const jwt = require("jsonwebtoken");

const authMiddleware = async (req, res, next) => {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({ Error : "Unauthorized. Please Login" });
    }

    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decode;

        next();
        
    } catch (error) {
        return res.status(401).json({ Message : "Unauthorized. Invalid or Expired token" });
    }
}

module.exports = authMiddleware;