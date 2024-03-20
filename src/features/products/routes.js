const router = require('express').Router();
const container = require('../../../providers/app-service-provider');


router.post('/', container.resolve('StartSellingProductController').handle);