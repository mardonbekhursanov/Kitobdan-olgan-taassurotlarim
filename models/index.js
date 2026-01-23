const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: "postgres",
    logging: false
});

const db = {};
db.sequelize = sequelize;
db.Sequelize = Sequelize;

// Models
db.User = require('./user.model')(sequelize, Sequelize);
db.Session = require('./session.model')(sequelize, Sequelize);
db.Reflection = require("./reflect.model")(sequelize, Sequelize);
db.Comment = require("./comment.model")(sequelize, Sequelize); // Comment model qo'shildi

// Associations
db.User.hasMany(db.Reflection, { foreignKey: "userId", onDelete: "CASCADE" });
db.Reflection.belongsTo(db.User, { foreignKey: "userId" });

db.User.hasMany(db.Comment, { foreignKey: "userId", onDelete: "CASCADE" });
db.Comment.belongsTo(db.User, { foreignKey: "userId" });

db.Reflection.hasMany(db.Comment, { foreignKey: "reflectionId", onDelete: "CASCADE" });
db.Comment.belongsTo(db.Reflection, { foreignKey: "reflectionId" });

module.exports = db;