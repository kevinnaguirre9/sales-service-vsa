const router = require('express').Router();
const container = require('../../../providers/app-service-provider');

router.post('/start-selling', container.resolve('startSellingProductController').handle);
// router.post('/get-list', container.resolve('StartSellingProductController').handle);
// router.post('/flash-sale', container.resolve('StartSellingProductController').handle);
// router.post('/increase-price', container.resolve('StartSellingProductController').handle);
// router.post('/decrease-price', container.resolve('StartSellingProductController').handle);
// router.post('/mark-as-not-for-sale', container.resolve('StartSellingProductController').handle);
// router.post('/mark-as-for-sale', container.resolve('StartSellingProductController').handle);

module.exports = router;