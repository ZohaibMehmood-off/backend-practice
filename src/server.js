require("dotenv").config();

const app = require("./app");
const connectDB = require("./db");

async function startServer() {
    try {
        await connectDB();

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    } catch (error) {
        console.log("Startup error:", error.message);
    }
}

startServer();