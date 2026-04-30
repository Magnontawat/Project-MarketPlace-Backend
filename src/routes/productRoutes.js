const router  = require('express').Router();
const product = require('../controllers/productController');

// NOTE: specific named routes MUST come before /:id to avoid conflicts
router.get('/new-arrivals', product.getNewArrivals);
router.get('/suggested',    product.getSuggested);
router.get('/',             product.getAllProducts);
router.get('/:id',          product.getProductById);

module.exports = router;
