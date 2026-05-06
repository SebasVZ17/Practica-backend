const express = require('express')
const router = express.Router()
const propertyController = require('../controllers/propertyController')
const authMiddleware = require('../middlewares/auth')
const { validateBody, validateParams, validateQuery } = require('../middlewares/validate')

// Rutas públicas
router.get('/stats', propertyController.getStats)
router.get('/', validateQuery, propertyController.getAll)
router.get('/:id', validateParams, propertyController.getById)

// Rutas protegidas
router.post('/', authMiddleware, validateBody, propertyController.create)
router.put('/:id', authMiddleware, validateParams, validateBody, propertyController.update)
router.delete('/:id', authMiddleware, validateParams, propertyController.remove)

module.exports = router