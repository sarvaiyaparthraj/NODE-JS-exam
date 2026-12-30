
import HttpError from "../middleware/HttpError.js";
import Employee from "../model/Employee.model.js";


const add = async (req, res, next) => {
    try {
        const { Name, Email, Password, Role, Address } = req.body;

        const newEmployee = new Employee({
            Name,
            Email,
            Password,
            Role,
            Address,
        });

        await newEmployee.save();

        res.status(201).json({
            success: true,
            message: "New Employee added successfully",
            newEmployee,
        });

    } catch (error) {
        next(new HttpError(error.message, 500));
    }
};


const login = async (req, res, next) => {
    try {
        const { Email, Password } = req.body;

        const employees = await Employee.findByCredential(Email, Password);

        if (!employees) {
            return next(new HttpError("Employee not found", 404));
        }

        const token = await employees.generateAuthToken();

        res.status(200).json({
            success: true,
            message: "Employee login successfully",
            employees,
            token,
        });

    } catch (error) {
        next(new HttpError(error.message, 500));
    }
};


const getAll = async (req, res, next) => {
    try {
        const Employees = await Employee.find({});

        if (Employees.length === 0) {
            return next(new HttpError("Employee not found", 404));
        }

        res.status(200).json({
            success: true,
            message: "All Employees found successfully",
            Total: Employees.length,
            Employees,
        });

    } catch (error) {
        next(new HttpError(error.message, 500));
    }
};


const authLogin = async (req, res, next) => {
    try {
        const Employee = req.Employee;

        if (!Employee) {
            return next(new HttpError("Employee not found", 404));
        }

        res.status(200).json({
            success: true,
            message: "Auth login successfully",
            Employee,
        });

    } catch (error) {
        next(new HttpError(error.message, 500));
    }
};


const logout = async (req, res, next) => {
    try {
        const Employee = req.Employee;

        Employee.tokens = Employee.tokens.filter(
            (t) => t.token !== req.token
        );

        await Employee.save();

        res.status(200).json({
            success: true,
            message: "Employee logout successfully",
        });

    } catch (error) {
        next(new HttpError(error.message, 500));
    }
};

const logoutall = async (req, res, next) => {
    try {
        req.Employee.tokens = [];

        await req.Employee.save();

        res.status(200).json({
            success: true,
            message: "Employee logout from all devices successfully",
        });

    } catch (error) {
        next(new HttpError(error.message, 500));
    }
};


const Delete = async (req, res, next) => {
    try {
        const targetedUser = req.params.id || req.Employee._id;

        const employees = await Employee.findById(targetedUser);

        if (!employees) {
            return next(new HttpError("Employee not found", 404));
        }

        await employees.deleteOne();

        res.status(200).json({
            success: true,
            message: "Employee deleted successfully",
        });

    } catch (error) {
        next(new HttpError(error.message, 500));
    }
};


const update = async (req, res, next) => {
    try {
        const targetedUser = req.params.id || req.Employee._id;

        const employees = await Employee.findById(targetedUser);

        if (!employees) {
            return next(new HttpError("Employee not found", 404));
        }

        const updates = Object.keys(req.body);

        const allowedFiled = ["Name", "Address"];

        const isValidUpdate = updates.every((field) =>
            allowedFiled.includes(field)
        );

        if (!isValidUpdate || updates.length === 0) {
            return next(
                new HttpError("Only Name and Address can be updated", 400)
            );
        }

        updates.forEach((field) => {
            employees[field] = req.body[field];
        });

        await employees.save();

        res.status(200).json({
            success: true,
            message: "Employee updated successfully",
            employees,
        });

    } catch (error) {
        next(new HttpError(error.message, 500));
    }
};


export default {
    add,
    login,
    getAll,
    authLogin,
    logout,
    logoutall,
    Delete,
    update,
};
