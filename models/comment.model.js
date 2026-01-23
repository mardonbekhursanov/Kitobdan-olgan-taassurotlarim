module.exports = (sequelize, Sequelize) => {
    return sequelize.define('comment', {
        id: {
            type: Sequelize.UUID,
            defaultValue: Sequelize.UUIDV4,
            primaryKey: true
        },
        content: {
            type: Sequelize.TEXT,
            allowNull: false
        },
        reflectionId: {   // qaysi reflectionga yozilgan
            type: Sequelize.UUID,
            allowNull: false
        },
        userId: {         // kim yozgan comment
            type: Sequelize.UUID,
            allowNull: false
        }
    });
};
