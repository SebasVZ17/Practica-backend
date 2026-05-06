require('dotenv').config()
const bcrypt = require('bcryptjs')
const prisma = require('./src/db')

async function main() {
  const hashedPassword = await bcrypt.hash('123456', 10)

  await prisma.user.upsert({
    where: { email: 'admin@test.com' },
    update: {},
    create: { email: 'admin@test.com', password: hashedPassword }
  })

  const properties = [
    { title: 'Apartamento en El Poblado', price: 350000000, location: 'El Poblado', available: true },
    { title: 'Casa en Laureles', price: 520000000, location: 'Laureles', available: true },
    { title: 'Apartamento en Envigado', price: 280000000, location: 'Envigado', available: false },
    { title: 'Local comercial en El Centro', price: 180000000, location: 'El Centro', available: true },
    { title: 'Casa campestre en Rionegro', price: 850000000, location: 'Rionegro', available: true },
    { title: 'Apartamento en Bello', price: 150000000, location: 'Bello', available: false },
    { title: 'Penthouse en El Poblado', price: 1200000000, location: 'El Poblado', available: true },
    { title: 'Casa en Sabaneta', price: 430000000, location: 'Sabaneta', available: true },
    { title: 'Apartamento en Itagui', price: 210000000, location: 'Itagui', available: false },
    { title: 'Oficina en El Poblado', price: 320000000, location: 'El Poblado', available: true },
  ]

  await prisma.property.createMany({ data: properties, skipDuplicates: true })

  console.log('Usuario y propiedades creados correctamente')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
