import pkg from 'pg'
const { Pool } = pkg
import dotenv from 'dotenv'

dotenv.config()

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/distinctive_brands_hub',
})

pool.on('error', (err: Error) => {
  console.error('Unexpected error on idle client', err)
})

export default pool
