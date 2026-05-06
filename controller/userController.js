const Task = require('../models/Task');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

//@desc   Get all users (admin only)
//@route  GET /api/users
//@access Private (Admin)
const getUsers = async (req, res) => {
    try {
        const users = await User.find({}).select("-password");

        // Add task counts for each user
        const usersWithTaskCount = await Promise.all(
            users.map(async (user) => {
                const pendingTasksCount = await Task.countDocuments({
                    assignedTo: user._id, 
                    status: 'Pending'
                });
                const inProgressTasksCount = await Task.countDocuments({
                     assignedTo: user._id, 
                     status: 'In Progress' });
                const completedTasksCount = await Task.countDocuments({
                    assignedTo: user._id, 
                    status: 'Completed' });

                return {
                    ...user.toObject(),
                    pendingTasksCount,
                    inProgressTasksCount,
                    completedTasksCount,
                };
            }));

        res.json(usersWithTaskCount);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

//@desc   Get user by ID (admin only)
//@route  GET /api/users/:id
//@access Private (Admin)
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

//@desc   Delete user (admin only)
//@route  DELETE /api/users/:id
//@access Private (Admin)
const deleteUser = async (req, res) => {
    try {
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

module.exports = {
    getUsers,
    getUserById,
    deleteUser,
};