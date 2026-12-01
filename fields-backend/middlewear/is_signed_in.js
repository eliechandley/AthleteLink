import jwt from "jsonwebtoken";

export const isSignedIn = (req, res, next) => {
    const authHeader = req.headers["authorization"]
    if (!authHeader) return res.status(401).json({message: "User must sign in to access this feature!"})
    const token = authHeader.split(" ")[1]
    jwt.verify(
        token,
        process.env.JWT_SECRET,
        (err, decodedToken) => {
            if (err) return res.status(403).json({message: "Security token could not be authenticated. Please try signing out and signing back in to resolve this issue."})
            const userId = decodedToken._id
            req.userInfo = userId
            next()
        }
    )
};