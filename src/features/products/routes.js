const router = require('express').Router();
const container = require('../../../providers/app-service-provider');

router.post('/start-selling', async (req, res) => {

    const controller = container.resolve('startSellingProductController');

    await controller.handle(req, res);
});
// router.post('/get-list', container.resolve('StartSellingProductController').handle);
// router.post('/flash-sale', container.resolve('StartSellingProductController').handle);
// router.post('/increase-price', container.resolve('StartSellingProductController').handle);
// router.post('/decrease-price', container.resolve('StartSellingProductController').handle);
// router.post('/mark-as-not-for-sale', container.resolve('StartSellingProductController').handle);
// router.post('/mark-as-for-sale', container.resolve('StartSellingProductController').handle);

module.exports = router;