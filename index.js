const http = require('http');
const express = require('express');
const app = express();
const {Server} = require("socket.io");
const httpServer = http.createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

io.on("connection",(socket)=>{
    console.log("a user connected");
    console.log(socket.id);

    socket.on("send_message",(data)=>{
        console.log("message received",data);
        io.emit("receive_message",data);
    })

    socket.on("disconnect",()=>{
        console.log("a user disconnected");
    })

  
})

app.get("/",(req,res)=>{
    res.send("hello world");
})

httpServer.listen(3000, () => {
    console.log('Server is running on port 3000');
});