const protect = async (req, res, next) => {
    try {
        if(!req.session.isAuth){
            return res.redirect('/auth/login')
        }
        next()
    } catch (error) {
        console.log(error);
    }
}
const guest = async (req, res, next) => {
    try {
        if(req.session.isAuth){
            return res.redirect('/reflection/my')
        }
        next()
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    protect,
    guest
}