
import Attendance from "../model/attendance.model.js";
import HttpError from "../middleware/HttpError.js";

const markAttendance = async (req, res, next) => {
    try {
        const { employeeName, status } = req.body;

        if (!employeeName || !status) {
            return res.status(400).json({
                success: false,
                message: "Employee name and status are required",
            });
        }

        if (!["Present", "Absent"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Status must be Present or Absent",
            });
        }

        if (!req.Employee) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized. Please login first.",
            });
        }

        const attendance = new Attendance({
            employeeName,
            status,
            markedBy: req.Employee._id,
        });

        await attendance.save();

        await attendance.populate([
            {
                path: "employeeName",
                select: "Name Email Role Address",
            },
            {
                path: "markedBy",
                select: "Name Email Role Address",
            },
        ]);

        return res.status(201).json({
            success: true,
            message: "Attendance marked successfully",
            attendance,
        });

    } catch (error) {
        return next(new HttpError(error.message, 500));
    }
};

const TodayAttendance = async (req, res, next) => {
    try {
        const start = new Date();
        start.setHours(0, 0, 0, 0);

        const end = new Date();
        end.setHours(23, 59, 59, 999);

        const attendance = await Attendance.find({
            date: {
                $gte: start,
                $lte: end,
            },
        })
            .populate("employeeName", "Name Email Role Address")
            .populate("markedBy", "Name Email Role Address");

        return res.status(200).json({
            success: true,
            message: "Today's attendance fetched successfully",
            total: attendance.length,
            attendance,
        });

    } catch (error) {
        return next(new HttpError(error.message, 500));
    }
};

export default {
    markAttendance,
    TodayAttendance,
};
