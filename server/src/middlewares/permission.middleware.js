const checkPermission = (permission) => {

    return (req, res, next) => {

        if(req.currentUser.role === "owner" || req.currentUser.role === "admin") {
            return next();
        }
        if (req.currentUser.permissions.some(permission =>
            req.currentUser.permissions.includes(permission)
        )) {
            return next();
        }
        
        return res.status(403).json({ Message : "You dont have permission to access this feature"});
    }
}

module.exports = checkPermission;