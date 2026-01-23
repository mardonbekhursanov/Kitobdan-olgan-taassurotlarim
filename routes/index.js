const { Reflection, User } = require("../models")

const routes = require("express").Router()


// Home page get
routes.get('/', async (req, res, next) => {
    const reflactions = await Reflection.findAll({
        include: [
        { model: User, attributes: ["id", "name", "lastname"] }
      ],
      order: [["createdAt", "DESC"]],
       raw: true,
       limit: 3
    })
    res.render("home", {title: "Book Reflections", isAuth: req.session.isAuth, reflactions, user: req.session.user})
})

routes.use('/auth/', require("./auth.route"))
routes.use('/reflection/', require("./reflections.route"))
routes.use('/profile/', require("./profile.route"))
module.exports = routes