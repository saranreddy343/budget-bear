"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("transactions", "bankId", {
      type: Sequelize.INTEGER,
      references: {
        model: "banks",
        key: "id",
      },
      onDelete: "SET NULL",
      allowNull: false, // allow null to prevent errors on existing rows
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("transactions", "bankId");
  },
};
