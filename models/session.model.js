module.exports = (sequelize, Sequelize) => {
  return sequelize.define("session", {
    sid: {
      type: Sequelize.STRING,
      primaryKey: true,
      allowNull: false
    },
    sess: {
      type: Sequelize.JSON,  // sessiya ma'lumotlarini JSON formatda saqlaymiz
      allowNull: false
    },
    expire: {
      type: Sequelize.DATE,  // sessiya qachon tugashini belgilaydi
      allowNull: false
    }
  }, {
    tableName: "session",    // jadval nomini aniq belgiladik
    timestamps: false        // createdAt/updatedAt kerak emas
  });
};
