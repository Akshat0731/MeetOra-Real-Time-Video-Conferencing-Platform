import express from "express";
import {createServer} from "node:http";
import mongoose from "mongoose";
import cors from "cors";
import {connectToSocket} from "./controllers/socketManager.js";
import userRoutes from "./routes/usersRoute.js";
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/meetora');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const port = process.env.PORT || 8000;
const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.use(cors());
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({extended:true,limit:"40kb"}));
app.use("/api/v1/users",userRoutes);

app.set("port",port)
server.listen(app.get("port"),()=>{
    // console.log(`listening on port:${port}`);
});

// app.get("/home",(req,res)=>{
//     res.send("HELLO")
// });

main().catch(err => console.log(err));