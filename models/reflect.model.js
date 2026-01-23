module.exports = (sequelize, Sequelize) => {
    return sequelize.define('reflection', {
        id: {
            type: Sequelize.UUID,
            defaultValue: Sequelize.UUIDV4,
            primaryKey: true
        },
        book_title: {
            type: Sequelize.STRING,
            allowNull: false
        },
        book_author: {
            type: Sequelize.STRING,
            allowNull: false
        },
        book_type: {
            type: Sequelize.STRING,
            allowNull: false
        },
        reflect: {
            type: Sequelize.TEXT,
            allowNull: false
        },
        star: {
            type: Sequelize.STRING,
            allowNull: false
        }
    })
}