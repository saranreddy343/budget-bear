"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    // Remove the userId column from categories table
    await queryInterface.removeColumn("categories", "userId");
  },

  async down(queryInterface, Sequelize) {
    // Add the userId column back in case of rollback
    await queryInterface.addColumn("categories", "userId", {
      type: Sequelize.INTEGER,
      references: {
        model: "Users",
        key: "id",
      },
      onDelete: "CASCADE",
      allowNull: false,
    });
  },
};
