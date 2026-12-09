// const dns = require("node:dns");

// dns.setServers(["8.8.8.8", "8.8.4.4"]);

const http = require('http');
const { Server } = require("socket.io");

const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db.js');
const cookieParser = require("cookie-parser");
const app = require('./app.js');
const User = require("./src/models/user.model.js");
dotenv.config();

const PORT = process.env.PORT || 3000;

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
    cors : {
        origin : [
            "http://localhost:5173",
            "https://stockpilot-inv.vercel.app"
        ],
        methods : ["GET", "POST"],
        credentials : true
    }
});

app.set("io", io);

io.engine.use(cookieParser());

io.use(async (socket, next) => {
    try {
        const token = socket.request.cookies?.token;

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.userId).select("role ownerId")

        if(!user) {
            return next(new Error("Unauthorized"));
        }

        const ownerId = user.role === "staff" ? user.ownerId : user._id

        socket.data.ownerId = ownerId.toString();

        next();

    } catch (error) {
        next(new Error("Unauthorized"));
    }
})

io.on("connection", (socket) => {
    socket.join(`owner:${socket.data.ownerId}`)


    console.log("User Connected", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected", socket.id);
    })
})

const server = async () => {
        try {
            await connectDB();

            httpServer.listen(PORT, () => {
                console.log(`Server running on port ${PORT}`);
            })
        } catch (error) {
            console.error(`Error: ${error.message}`);
            process.exit(1);
        }
}

server();