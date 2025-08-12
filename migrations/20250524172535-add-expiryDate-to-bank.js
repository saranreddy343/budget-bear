"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.addColumn("banks", "expiryDate", {
      type: Sequelize.STRING,
      allowNull: true, // Set to false if you want it required
      defaultValue: null, // Optional
    });
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.removeColumn("banks", "expiryDate");
  },
};
