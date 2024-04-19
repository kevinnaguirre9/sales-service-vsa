const router = require('express').Router();
const { handleRequest } = require('../../infrastructure/http/handle-request');

router.post('/start-selling', handleRequest('startSellingProductController'));

// router.post('/get-list', handleRequest('getProductsListController'));
// router.post('/flash-sale', handleRequest('startProductFlashSaleController'));
// router.post('/increase-price', handleRequest('increaseProductPriceController'));
// router.post('/decrease-price', handleRequest('decreaseProductPriceController'));
// router.post('/mark-as-not-for-sale', handleRequest('markProductAsNotForSaleController'));

module.exports = router;