```js
import express from "express";
import User from "../models/User.js";

const router = express.Router();

// GET ALL USERS
router.get("/users", async (req, res) => {
  try {
    const users = await User.find({}).select(
      "_id first_name last_name location avatar"
    );

    res.status(200).json(users);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Lỗi lấy users",
    });
  }
});

export default router;
```
