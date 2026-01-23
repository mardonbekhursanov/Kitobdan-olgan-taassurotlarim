const { Op } = require("sequelize");
const db = require("../../models");
const Reflections = db.Reflection;
const Comment = db.Comment;
const User = db.User;


const getMyProfile = async (req, res) => {
    try {
        const reflections = await Reflections.findAll({
            where: {
                userId: req.session.user.id
            },
            raw: true
        })
        res.render("profile/profile", {
            title: req.session.user.name, 
            isAuth: req.session.isAuth, 
            user: req.session.user,
            reflections
        })
    } catch (error) {
        console.log(error);
    }
}


const deleteAccount = async (req, res) => {
    try {
        await User.destroy({where: {id: req.session.user.id}})
        req.session.destroy(err=>{
            if(err) throw err;
            res.redirect('/auth/login')
        })
    } catch (error) {
        console.log(error);
    }
}

const getEditProfile = async (req, res) => {
    try {
        res.render('profile/update-account', 
            {
                title: "Update Account",
                user: req.session.user
            }
        )
    } catch (error) {
        console.log(error);
    }
}
const editProfile = async (req, res) => {
    try {
        const { name, lastname, phone } = req.body;

        const newUser = await User.update({
            name,
            lastname,
            phone
        },
        {
            where: {id: req.session.user.id},
            returning: true,
            raw: true
        })
    
        req.session.user = {
            id: newUser[1][0].id,
            name: newUser[1][0].name,
            lastname: newUser[1][0].lastname,
            phone: newUser[1][0].phone
        }
        req.session.save(err=>{
            if(err) throw err;
            res.redirect('/profile/my')
        })
        
    } catch (error) {
        console.log(error);
    }
}
module.exports = {
    getMyProfile,
    deleteAccount,
    getEditProfile,
    editProfile
}