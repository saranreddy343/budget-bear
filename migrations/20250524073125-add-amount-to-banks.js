"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.addColumn("banks", "amount", {
      type: Sequelize.DECIMAL,
      allowNull: true, // Set to false if you want it required
      defaultValue: 0.0, // Optional
    });
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.removeColumn("banks", "amount");
  },
};
