const { z } = require('zod')

const loginSchema = z.object({
  email: z.string({ required_error: 'El email es requerido', invalid_type_error: 'El email es requerido' }).email('Email inválido'),
  password: z.string({ required_error: 'La contraseña es requerida', invalid_type_error: 'La contraseña es requerida' }).min(1, 'La contraseña es requerida')
})

const validateLogin = (req, res, next) => {
  try {
    loginSchema.parse(req.body || {})
    next()
  } catch (error) {
    const mensajes = {
      email: 'El email es requerido',
      password: 'La contraseña es requerida'
    }
    const detalles = error.issues.map(e => mensajes[e.path[0]] || e.message)
    res.status(400).json({ error: 'Datos inválidos', detalles })
  }
}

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
      detalles: error.issues.map(e => e.message)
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

module.exports = { validateLogin, validateBody, validateParams, validateQuery }