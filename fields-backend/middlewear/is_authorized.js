export const isAuthorized = (req, res, next) =>{
    const signedUser = req.userInfo
    const {userId} = req.params

    if(signedUser == userId){
        next()
    }else{
        return res.status(403).json({message: "This action is restricted only to the original user!"})
        
    }
}