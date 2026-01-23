const { addReflectionPage, addReflection, getMyReflections, getReflectionById, addCommentToReflaction, getMoreReflactions, getUpdateReflactionPage, updateReflection, deleteReflect } = require("../controllers/reflections/reflections")
const { protect } = require("../middlewares/protection")

const route = require("express").Router()



route.get("/add", protect, addReflectionPage)
route.post('/add', protect, addReflection)

route.get('/my', protect, getMyReflections)
route.post("/:id/comment", protect, addCommentToReflaction)
route.get("/edit/:id", protect, getUpdateReflactionPage)
route.post('/edit/:id', protect, updateReflection)
route.post('/delete/:id', protect, deleteReflect)
route.get("/:id", protect, getReflectionById)
route.get("/", protect, getMoreReflactions)
module.exports = route