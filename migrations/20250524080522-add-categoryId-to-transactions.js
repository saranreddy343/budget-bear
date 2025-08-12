"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("transactions", "categoryId", {
      type: Sequelize.INTEGER,
      references: {
        model: "categories",
        key: "id",
      },
      onDelete: "SET NULL",
      allowNull: false, // allow null if you want existing transactions without a category
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("transactions", "categoryId");
  },
};
