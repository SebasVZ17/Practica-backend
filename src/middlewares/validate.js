const { z } = require('zod')

const propertySchema = z.object({
  title: z.string({ required_error: 'El título es requerido' }),
  price: z.number({ required_error: 'El precio es requerido' }),
  location: z.string({ required_error: 'La ubicación es requerida' }),
  available: z.boolean({ required_error: 'El campo available es requerido' })
})

const validateBody = (req, res, next) => {
  try {
    propertySchema.parse(req.body)
    next()
  } catch (error) {
    res.status(400).json({
      error: 'Datos inválidos',
      detalles: error.errors.map(e => e.message)
    })
  }
}

const validateParams = (req, res, next) => {
  const id = parseInt(req.params.id)
  if (isNaN(id)) {
    return res.status(400).json({ error: 'El id debe ser un número válido' })
  }
  next()
}

const validateQuery = (req, res, next) => {
  const { minPrice, maxPrice, page, limit } = req.query

  if (minPrice && isNaN(parseFloat(minPrice))) {
    return res.status(400).json({ error: 'minPrice debe ser un número' })
  }
  if (maxPrice && isNaN(parseFloat(maxPrice))) {
    return res.status(400).json({ error: 'maxPrice debe ser un número' })
  }
  if (page && isNaN(parseInt(page))) {
    return res.status(400).json({ error: 'page debe ser un número' })
  }
  if (limit && isNaN(parseInt(limit))) {
    return res.status(400).json({ error: 'limit debe ser un número' })
  }

  next()
}

module.exports = { validateBody, validateParams, validateQuery }