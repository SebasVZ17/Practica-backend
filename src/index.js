require('dotenv').config()
const express = require('express')
const app = express()

app.use(express.json())

// Rutas
const propertyRoutes = require('./routes/properties')
const authRoutes = require('./routes/auth')

app.use('/api/v1/properties', propertyRoutes)
app.use('/api/v1/auth', authRoutes)

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' })
})

// Manejo de errores globales
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Error interno del servidor' })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`)
})