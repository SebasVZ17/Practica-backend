const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const prisma = require('../db')

const login = async (req, res) => {
  try {
    const { email, password } = req.body

    // Buscar usuario en la base de datos
    const user = await prisma.user.findUnique({
      where: { email }
    })

    // Si no existe el usuario
    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' })
    }

    // Verificar la contraseña
    const validPassword = await bcrypt.compare(password, user.password)
    if (!validPassword) {
      return res.status(401).json({ error: 'Credenciales inválidas' })
    }

    // Generar el token JWT
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    )

    res.json({ token })

  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}

module.exports = { login }