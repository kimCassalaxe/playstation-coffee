const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const {create,list} = require('../controllers/establishment.controller');

router.use(auth)
//routa para criar estabelecimento
router.post('/',create);
//routa para fazer ligin
router.get('/',list);

module.exports = router;