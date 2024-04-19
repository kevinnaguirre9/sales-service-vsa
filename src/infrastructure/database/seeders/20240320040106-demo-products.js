'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    await queryInterface.bulkInsert('products', [
      {
        product_id: 'e4eaaaf2-d142-11e1-b3e4-080027620cdd',
        price: 100.00,
        for_sale: true
      },
      {
        product_id: 'e4eaaaf2-d142-11e1-b3e4-080027620cde',
        price: 200.00,
        for_sale: true
      },
      {
        product_id: 'e4eaaaf2-d142-11e1-b3e4-080027620cdf',
        price: 300.00,
        for_sale: true
      },
      {
        product_id: 'e4eaaaf2-d142-11e1-b3e4-080027620ce0',
        price: 400.00,
        for_sale: true
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete('products', null, {});
  }
};
