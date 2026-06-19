const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const {generate,validate, list} = require('../controllers/voucher.controller');

router.use(auth);
router.post('/generate',generate);
router.get('/validate/:code',validate);
router.get('/list',list);

module.exports = router;