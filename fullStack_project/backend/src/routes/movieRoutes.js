const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');
const { requireAuth } = require('../middlewares/authMiddleware');

// Public routes
router.get('/', movieController.getAllMovies);
router.get('/:id', movieController.getMovieById);

// Protected routes (Create/Update/Delete) - assuming any auth user can do this for now, 
// usually you'd need an admin check middleware.
router.post('/', requireAuth, movieController.createMovie);
router.put('/:id', requireAuth, movieController.updateMovie);
router.delete('/:id', requireAuth, movieController.deleteMovie);

module.exports = router;
