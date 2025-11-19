const NewUser = require('../models/userModel');
const express = require('express')
const router = express.Router()

 router.get("/getall" ,async (req, res) => {
  try {
    const users = await NewUser.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users", error: err.message });
  }
});


router.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await NewUser.findByIdAndDelete(id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting user", error: err.message });
  }
});

 router.put("/update/:id",async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;
    const user = await NewUser.findByIdAndUpdate(id, { role }, { new: true });
    res.status(200).json({ message: "User role updated", user });
  } catch (err) {
    res.status(500).json({ message: "Error updating user role", error: err.message });
  }
 });

module.exports = router;