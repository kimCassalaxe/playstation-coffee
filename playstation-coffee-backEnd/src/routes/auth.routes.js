const router = require('express').Router();
const {register,login,list} = require('../controllers/auth.controller');


//routa para fazer cadastro do usuario
router.post('/register',register);
router.get('/',list);

//routa para fazer ligin
router.post('/login',login);

module.exports = router;