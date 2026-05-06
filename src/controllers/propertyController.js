const prisma = require('../db')

const getAll = async (req, res) => {
  try {
    const { location, minPrice, maxPrice, page = 1, limit = 10 } = req.query

    const where = {}

    if (location) {
      where.location = { contains: location, mode: 'insensitive' }
    }

    if (minPrice || maxPrice) {
      where.price = {}
      if (minPrice) where.price.gte = parseFloat(minPrice)
      if (maxPrice) where.price.lte = parseFloat(maxPrice)
    }

    const total = await prisma.property.count({ where })

    const properties = await prisma.property.findMany({
      where,
      skip: (parseInt(page) - 1) * parseInt(limit),
      take: parseInt(limit)
    })

    res.json({
      data: properties,
      total,
      page: parseInt(page),
      limit: parseInt(limit)
    })

  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}

const getById = async (req, res) => {
  try {
    const { id } = req.params
    const property = await prisma.property.findUnique({
      where: { id: parseInt(id) }
    })

    if (!property) {
      return res.status(404).json({ error: 'Propiedad no encontrada' })
    }

    res.json(property)

  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}

const create = async (req, res) => {
  try {
    const { title, price, location, available } = req.body

    const property = await prisma.property.create({
      data: { title, price, location, available }
    })

    res.status(201).json(property)

  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}

const update = async (req, res) => {
  try {
    const { id } = req.params
    const { title, price, location, available } = req.body

    const property = await prisma.property.update({
      where: { id: parseInt(id) },
      data: { title, price, location, available }
    })

    res.json(property)

  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Propiedad no encontrada' })
    }
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}

const remove = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.property.delete({
      where: { id: parseInt(id) }
    })

    res.json({ message: 'Propiedad eliminada correctamente' })

  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Propiedad no encontrada' })
    }
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}

const getStats = async (req, res) => {
  try {
    const total = await prisma.property.count()
    const available = await prisma.property.count({ where: { available: true } })
    const avgPrice = await prisma.property.aggregate({ _avg: { price: true } })

    res.json({
      total,
      available,
      unavailable: total - available,
      averagePrice: Math.round(avgPrice._avg.price || 0)
    })
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}

module.exports = { getAll, getById, create, update, remove, getStats }