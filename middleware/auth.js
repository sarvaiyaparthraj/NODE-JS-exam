
import jwt from "jsonwebtoken";
import HttpError from "./HttpError.js";
import Employee from "../model/Employee.model.js";

const auth = async (req, res, next) => {
    try {
        const authHeader = req.header("Authorization");

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return next(new HttpError("Bearer token is required", 401));
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const employee = await Employee.findOne({
            _id: decoded._id,
            "tokens.token": token,
        });

        if (!employee) {
            return next(new HttpError("Authentication failed", 401));
        }

        req.Employee = employee;
        req.token = token;

        next();

    } catch (error) {
        return next(new HttpError("Please authenticate", 401));
    }
};

export default auth;
