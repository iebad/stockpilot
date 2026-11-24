const ownerMiddleware = async (req, res, next) => {
        if(req.user.role !== "owner") {
            return res.status(403).json({ Error : "You Are Not Authorized"});
        }

        next();
}

module.exports = ownerMiddleware;