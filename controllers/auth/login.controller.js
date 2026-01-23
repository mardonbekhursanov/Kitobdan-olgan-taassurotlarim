const db = require('../../models');
const { hashPassword, checkPassword } = require('../../service/password');
const User = db.User


const getLoginPage = async (req, res) => {
    try {
        res.render('auth/login', {title: "Login"})
    } catch (error) {
        console.log(error);
    }
}

const login = async (req, res) => {
    try {
        const { phone, password } = req.body;

        const existUser = await User.findOne({where: {phone}})
        if(!existUser || await !checkPassword(password, existUser.password)){
            return res.render('auth/login', {error: "Parol yoki Telefon raqam xato!"})
        }
        req.session.user = {
            id: existUser.id,
            phone: existUser.phone,
            name: existUser.name,
            lastname: existUser.lastname
        }
        req.session.isAuth = true

        req.session.save(err=>{
            if(err) throw err;
            res.redirect('/')
        })

    } catch (error) {
        console.log(error);
    }
}
const logout = async (req, res) => {
    try {
        req.session.destroy(err=>{
            if(err) throw err;
            res.redirect('/auth/login')
        })
    } catch (error) {
        console.log(error);
    }
}
module.exports = {
    getLoginPage,
    login,
    logout
}