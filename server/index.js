import dotenv from 'dotenv'
import app from './src/app.js'

dotenv.config()

const port = process.env.PORT || 5000

app.listen(port, '127.0.0.1', () => {
  console.log(`StreamVault API listening on http://localhost:${port}`)
})
