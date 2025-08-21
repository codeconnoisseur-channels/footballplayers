"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("footballplayers", {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.UUID,
        default: Sequelize.UUID,
      },
      playerName: {
        type: Sequelize.STRING,
      },
      playerAge: {
        type: Sequelize.INTEGER,
      },
      playerCountry: {
        type: Sequelize.STRING,
      },
      playerClub: {
        type: Sequelize.STRING,
      },
      playerWage: {
        type: Sequelize.INTEGER,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("footballplayers");
  },
};
