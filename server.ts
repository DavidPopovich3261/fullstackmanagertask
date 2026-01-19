import express from "express"
import { promises as fs} from "node:fs"

const app = express()

app.use(express.urlencoded({ extended: true }))

app.post('/add-task',async (req,res)=>{
console.log(req.body);
let db:any = await fs.readFile("db.json","utf8")
db = await JSON.parse(db)
db.task.push(req.body.task)
await fs.writeFile("db.json",JSON.stringify(db))
})


app.listen(3000,()=>{
    console.log("server run...");
})