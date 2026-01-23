const { getMyProfile, deleteAccount, getEditProfile, editProfile } = require("../controllers/profile/profile.controller")
const { protect } = require("../middlewares/protection")

const route = require("express").Router()


route.get('/my', protect, getMyProfile)
route.get('/edit', protect, getEditProfile)
route.post('/edit', protect, editProfile)
route.post("/delete", protect, deleteAccount)
module.exports = route