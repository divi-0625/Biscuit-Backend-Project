const express = require('express');
const router = express.Router();
const productcontroller = require('../controller/productcontroller');

router.post('/add', productcontroller.createUser);


module.exports = router;