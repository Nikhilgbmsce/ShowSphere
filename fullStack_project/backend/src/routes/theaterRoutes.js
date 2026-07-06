const express = require('express');
const router = express.Router();
const theaterController = require('../controllers/theaterController');
const { requireAuth } = require('../middlewares/authMiddleware');

router.get('/', theaterController.getAllTheaters);
router.get('/:id', theaterController.getTheaterById);

router.post('/', requireAuth, theaterController.createTheater);
router.put('/:id', requireAuth, theaterController.updateTheater);
router.delete('/:id', requireAuth, theaterController.deleteTheater);

module.exports = router;
