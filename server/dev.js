import 'dotenv/config'
import app from '../api/index.js'

const port = Number(process.env.API_PORT) || 5000
app.listen(port, () => console.log(`API listening on http://localhost:${port}`))
