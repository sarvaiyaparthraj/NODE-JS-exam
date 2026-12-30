
import express from "express";
import dotenv from "dotenv";

import HttpError from "./middleware/HttpError.js";
import connectDB from "./config/db.js";

import EmployeeRouter from "./routes/Employee.router.js";
import AdminRouter from "./routes/admin.router.js";
import AttendanceRouter from "./routes/attendance.router.js";

dotenv.config({ path: "./.env" });

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Hello from server"
    });
});

app.use("/Employee", EmployeeRouter);
app.use("/admin", AdminRouter);
app.use("/Attendance", AttendanceRouter);

app.use((req, res, next) => {
    next(new HttpError("Requested route not found", 404));
});

app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || "Internal server error"
    });
});

const PORT = process.env.PORT || 5000;

const server = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Server Error:", error.message);
        process.exit(1);
    }
};

server();
