const { Op } = require("sequelize");
const db = require("../../models");
const Reflections = db.Reflection;
const Comment = db.Comment;
const User = db.User;

const addReflectionPage = async (req, res) => {
  try {
    res.render("reflections/add-reflection", {
      title: "Yangi taassurot",
      isAuth: req.session.isAuth,
      user: req.session.user
    });
  } catch (error) {
    console.log(error);
  }
};

const addReflection = async (req, res) => {
  try {
    const { title, author, type, reflection, rating } = req.body;
    await Reflections.create({
      book_title: title,
      book_author: author,
      book_type: type,
      reflect: reflection,
      star: rating,
      userId: req.session.user.id,
    });
    res.redirect("/reflection/my");
  } catch (error) {
    console.log(error);
  }
};

const getMyReflections = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const myReflections = await Reflections.findAll({
      where: { userId }, // faqat shu userning reflectionlari
      order: [["createdAt", "DESC"]], // oxirgi qo‘shilgan birinchi chiqadi
      raw: true,
    });
    res.render("reflections/my-reflections", {
      reflections: myReflections,
      isAuth: req.session.isAuth,
      user: req.session.user
    });
  } catch (error) {
    console.log(error);
  }
};

const getReflectionById = async (req, res) => {
  try {
    const reflection = await Reflections.findOne({
      where: { id: req.params.id },
      plain: true,
      nest: true,
      include: [
        { model: User, attributes: ["id", "name", "lastname"] },
        {
          model: Comment,
          include: [{ model: User, attributes: ["id", "name", "lastname"] }],
        },
      ],
      order: [[Comment, "createdAt", "ASC"]], // optional: commentlarni vaqt bo‘yicha tartiblash
    });
    if (!reflection) {
      return res.status(404).render("404", { title: "Reflection topilmadi" });
    }
    const allReflaction = await reflection.toJSON();
    res.render("reflections/one-reflection", {
      title: reflection.book_title,
      reflection: allReflaction,
      isAuth: req.session.isAuth, // bu hozir array bo‘lib keladi
      comments: await allReflaction.comments,
      user: req.session.user
    });
  } catch (error) {
    console.log(error);
  }
};

const addCommentToReflaction = async (req, res) => {
  try {
    const { comment } = req.body;
    await Comment.create({
      content: comment,
      userId: req.session.user.id,
      reflectionId: req.params.id,
    });
    res.redirect(`/reflection/${req.params.id}`);
  } catch (error) {
    console.log(error);
  }
};

const getMoreReflactions = async (req, res) => {
  try {
    const reflactions = await Reflections.findAll({
      where: {
        userId: {
          [Op.ne]: req.session.user.id,
        },
      },
      raw: true,
      nest: true,
      include: [{ model: User, attributes: ["id", "name", "lastname"] }],
      order: [["createdAt", "DESC"]],
    });
    
    res.render("reflections/all-reflactions", {
        title: "Barcha Taassurotlar",
        reflactions,
        isAuth: req.session.isAuth,
        user: req.session.user
    });
  } catch (error) {
    console.log(error);
  }
};


const getUpdateReflactionPage = async (req, res) => {
  try {

    const reflection = await Reflections.findOne({where: {id: req.params.id}, raw: true})
    if(reflection.userId != req.session.user.id){
      return res.redirect('/reflection/my')
    }
    res.render('reflections/edit-reflection', {
      title: "Edit Reflection", 
      reflection, 
      isAuth: req.session.isAuth,
      user: req.session.user
    })
  } catch (error) {
    console.log(error);
  }
}
const updateReflection = async (req, res) => {
  try {
    const {title, author, content} = req.body
    const reflection = await Reflections.findOne({where: {id: req.params.id}})
    if(reflection.userId != req.session.user.id){
      return res.redirect('/reflection/my')
    }
    await Reflections.update({
      book_author: author,
      book_title: title,
      reflect: content
    },
    {
      where: {id: req.params.id}
    }
  )
    res.redirect('/reflection/my')
  } catch (error) {
    console.log(error);
  }
}

const deleteReflect = async (req, res) => {
  try {
    const reflection = await Reflections.findOne({where: {id: req.params.id}})
    if(!reflection){
      return res.redirect('reflection/my')
    }
    await Reflections.destroy({
      where: {id: reflection.id}
    })
    res.redirect('/reflection/my')
  } catch (error) {
    console.log(error);
  }
}
module.exports = {
  addReflectionPage,
  addReflection,
  getMyReflections,
  getReflectionById,
  addCommentToReflaction,
  getMoreReflactions,
  getUpdateReflactionPage,
  updateReflection,
  deleteReflect
};
