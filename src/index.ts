import express from 'express'
const port = 3000
import usersRouter from './routes/users.routes'
import databaseService from './services/database.services'
const app = express()
databaseService.connect().catch(console.dir)
app.use(express.json()) //1 cai middleware de parse json body
app.use('/users', usersRouter)
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
