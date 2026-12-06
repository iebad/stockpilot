// const dns = require("node:dns");

// dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db.js');
const app = require('./app.js');
dotenv.config();

const PORT = process.env.PORT || 3000;

const server = async () => {
        try {
            await connectDB();

            app.listen(PORT, () => {
                console.log(`Server running on port ${PORT}`);
            })
        } catch (error) {
            console.error(`Error: ${error.message}`);
            process.exit(1);
        }
}

server();