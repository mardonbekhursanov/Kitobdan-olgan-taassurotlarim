const { getLoginPage, login, logout } = require("../controllers/auth/login.controller")
const { getRegisterPage, register } = require("../controllers/auth/register.controller")
const { guest, protect } = require("../middlewares/protection")

const route = require("express").Router()


route.get('/register', guest, getRegisterPage)
route.post('/register', guest, register)

route.get('/login', guest, getLoginPage)
route.post("/login", guest, login)

route.get("/logout", protect, logout)
module.exports = route