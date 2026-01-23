const db = require('../../models');
const { hashPassword } = require('../../service/password');
const User = db.User
const getRegisterPage = async (req, res) => {
    try {
        res.render('auth/register', {title: "Ro‘yxatdan o‘tish"})
    } catch (error) {
        console.log(error);
    }
}
const register = async (req, res) => {
    try {
        const {phone, name, lastname, password} = req.body
        const existUser = await User.findOne({where: {phone}})
        if(existUser){
            return res.render('auth/register', {error: "Bunday foydalanuvchi oldin mavjud edi"})
        }
        const user = await User.create({
            name, 
            lastname,
            phone,
            password: await hashPassword(password, 10)
        })
        res.redirect('/auth/login')
    } catch (error) {
        console.log(error);
    }
}
module.exports = {
    getRegisterPage,
    register
}