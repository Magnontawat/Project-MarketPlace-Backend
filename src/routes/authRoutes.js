const router      = require('express').Router();
const auth        = require('../controllers/authController');
const authenticate = require('../middleware/authMiddleware');

router.post('/login',  auth.login);
router.post('/logout', authenticate, auth.logout);
router.get('/me',      authenticate, auth.me);

module.exports = router;
