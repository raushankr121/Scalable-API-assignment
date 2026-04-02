const express = require('express');
// ADD 'login' inside the curly braces here:
const { register, login } = require('../controllers/authController'); 
const router = express.Router();

router.post('/register', register);
router.post('/login', login);

module.exports = router;