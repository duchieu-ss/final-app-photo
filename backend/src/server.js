import multer from "multer";
import path from "path";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import session from "express-session";
import bcrypt from "bcryptjs";

import User from "./models/User.js";
import Photo from "./models/Photo.js";

dotenv.config({
  path: "../.env",
});

const app = express();

// ================= MIDDLEWARE =================
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

// ================= STATIC =================
app.use(
  "/uploads",
  express.static("uploads")
);

// ================= SESSION =================
app.use(
  session({
    secret: "photoappsecret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
    },
  })
);

// ================= MULTER =================
const storage = multer.diskStorage({
  destination: (
    req,
    file,
    cb
  ) => {
    cb(null, "uploads/");
  },

  filename: (
    req,
    file,
    cb
  ) => {
    const uniqueName =
      Date.now() +
      path.extname(
        file.originalname
      );

    cb(null, uniqueName);
  },
});

const upload =
  multer({ storage });

// ================= CONNECT MONGO =================
mongoose
  .connect(
    process.env.MONGO_URI
  )
  .then(() => {
    console.log(
      "✅ MongoDB Connected"
    );
  })
  .catch((err) => {
    console.log(err);
  });

// ================= AUTH =================
const requireLogin = (
  req,
  res,
  next
) => {
  if (!req.session.user) {
    return res
      .status(401)
      .send("Unauthorized");
  }

  next();
};

// ================= REGISTER =================
app.post("/user", async (
  req,
  res
) => {
  try {
    const {
      first_name,
      last_name,
      location,
      description,
      occupation,
      login_name,
      password,
    } = req.body;

    if (
      !first_name ||
      !last_name ||
      !login_name ||
      !password
    ) {
      return res
        .status(400)
        .send(
          "Thiếu thông tin"
        );
    }

    const existingUser =
      await User.findOne({
        login_name,
      });

    if (existingUser) {
      return res
        .status(400)
        .send(
          "User đã tồn tại"
        );
    }

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    const newUser =
      new User({
        first_name,
        last_name,
        location,
        description,
        occupation,
        login_name,
        password:
          hashedPassword,
      });

    await newUser.save();

    res.status(200).json({
      _id: newUser._id,
      first_name:
        newUser.first_name,
      login_name:
        newUser.login_name,
    });
  } catch (err) {
    console.log(err);

    res
      .status(500)
      .send("Server error");
  }
});

// ================= LOGIN =================
app.post(
  "/admin/login",
  async (req, res) => {
    try {
      const {
        login_name,
        password,
      } = req.body;

      if (
        !login_name ||
        !password
      ) {
        return res
          .status(400)
          .send(
            "Thiếu thông tin đăng nhập"
          );
      }

      const user =
        await User.findOne({
          login_name,
        });

      if (!user) {
        return res
          .status(400)
          .send(
            "Sai tài khoản"
          );
      }

      const isMatch =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!isMatch) {
        return res
          .status(400)
          .send(
            "Sai mật khẩu"
          );
      }

      req.session.user = {
        _id: user._id,
        first_name:
          user.first_name,
        login_name:
          user.login_name,
      };

      res.status(200).json({
        _id: user._id,
        first_name:
          user.first_name,
        login_name:
          user.login_name,
      });
    } catch (err) {
      console.log(err);

      res
        .status(500)
        .send("Server error");
    }
  }
);

// ================= CURRENT USER =================
app.get(
  "/admin/current",
  requireLogin,
  async (req, res) => {
    try {
      const user =
        await User.findById(
          req.session.user._id
        ).select(
          "-password"
        );

      res.status(200).json(
        user
      );
    } catch (err) {
      console.log(err);

      res
        .status(500)
        .send("Server error");
    }
  }
);

// ================= UPDATE USER =================
app.put(
  "/user/update",
  requireLogin,
  async (req, res) => {
    try {
      const userId =
        req.session.user._id;

      const {
        first_name,
        last_name,
        location,
        description,
        occupation,
        login_name,
        password,
      } = req.body;

      const user =
        await User.findById(
          userId
        );

      if (!user) {
        return res
          .status(404)
          .send(
            "Không tìm thấy user"
          );
      }

      // CHECK LOGIN NAME
      if (
        login_name &&
        login_name !==
          user.login_name
      ) {
        const existingUser =
          await User.findOne({
            login_name,
          });

        if (existingUser) {
          return res
            .status(400)
            .send(
              "Tên đăng nhập đã tồn tại"
            );
        }

        user.login_name =
          login_name;
      }

      // UPDATE INFO
      if (first_name)
        user.first_name =
          first_name;

      if (last_name)
        user.last_name =
          last_name;

      if (location)
        user.location =
          location;

      if (description)
        user.description =
          description;

      if (occupation)
        user.occupation =
          occupation;

      // UPDATE PASSWORD
      if (
        password &&
        password.trim() !== ""
      ) {
        const hashedPassword =
          await bcrypt.hash(
            password,
            10
          );

        user.password =
          hashedPassword;
      }

      await user.save();

      // UPDATE SESSION
      req.session.user = {
        _id: user._id,
        first_name:
          user.first_name,
        login_name:
          user.login_name,
      };

      res.status(200).json({
        message:
          "Cập nhật thành công",
        user,
      });
    } catch (err) {
      console.log(err);

      res
        .status(500)
        .send("Server error");
    }
  }
);

// ================= LOGOUT =================
app.post(
  "/admin/logout",
  (req, res) => {
    req.session.destroy(() => {
      res
        .status(200)
        .send(
          "Logout success"
        );
    });
  }
);

// ================= GET ALL USERS =================
app.get(
  "/users",
  requireLogin,
  async (req, res) => {
    try {
      const users =
        await User.find({})
          .select(
            "_id first_name last_name location description occupation"
          )
          .sort({
            first_name: 1,
          });

      res.status(200).json(
        users
      );
    } catch (err) {
      console.log(err);

      res.status(500).json({
        message:
          "Lỗi lấy users",
      });
    }
  }
);

// ================= GET FEED =================
app.get(
  "/photos/feed",
  requireLogin,
  async (req, res) => {
    try {
      const photos =
        await Photo.find()

          .populate(
            "user_id",
            "first_name last_name"
          )

          .populate(
            "comments.user_id",
            "first_name last_name"
          )

          .sort({
            date_time: -1,
          });

      res.status(200).json(
        photos
      );
    } catch (err) {
      console.log(err);

      res.status(500).json({
        message:
          err.message,
      });
    }
  }
);

// ================= FAVORITE =================
app.get(
  "/photos/favorite",
  requireLogin,
  async (req, res) => {
    try {
      const userId =
        req.session.user._id;

      const photos =
        await Photo.find({
          likes: userId,
        })

          .populate(
            "user_id",
            "first_name last_name"
          )

          .populate(
            "comments.user_id",
            "first_name last_name"
          )

          .sort({
            date_time: -1,
          });

      res.status(200).json(
        photos
      );
    } catch (err) {
      console.log(err);

      res.status(500).json({
        message:
          err.message,
      });
    }
  }
);

// ================= LIKE =================
app.post(
  "/photos/like/:photoId",
  requireLogin,
  async (req, res) => {
    try {
      const userId =
        req.session.user._id;

      const { photoId } =
        req.params;

      const photo =
        await Photo.findById(
          photoId
        );

      if (!photo) {
        return res
          .status(404)
          .json({
            message:
              "Không tìm thấy ảnh",
          });
      }

      if (!photo.likes) {
        photo.likes = [];
      }

      const alreadyLiked =
        photo.likes.some(
          (id) =>
            id.toString() ===
            userId.toString()
        );

      if (alreadyLiked) {
        photo.likes =
          photo.likes.filter(
            (id) =>
              id.toString() !==
              userId.toString()
          );
      } else {
        photo.likes.push(
          userId
        );
      }

      await photo.save();

      res.status(200).json({
        success: true,
        liked:
          !alreadyLiked,
        totalLikes:
          photo.likes.length,
      });
    } catch (err) {
      console.log(err);

      res.status(500).json({
        message:
          err.message,
      });
    }
  }
);

// ================= GET PHOTOS OF USER =================
app.get(
  "/photosOfUser/:id",
  requireLogin,
  async (req, res) => {
    try {
      const { id } =
        req.params;

      const photos =
        await Photo.find({
          user_id: id,
        })

          .populate(
            "comments.user_id",
            "first_name last_name"
          )

          .sort({
            date_time: -1,
          });

      res.status(200).json(
        photos
      );
    } catch (err) {
      console.log(err);

      res
        .status(500)
        .send("Server error");
    }
  }
);

// ================= ADD COMMENT =================
app.post(
  "/commentsOfPhoto/:photo_id",
  requireLogin,
  async (req, res) => {
    try {
      const { comment } =
        req.body;

      const { photo_id } =
        req.params;

      if (
        !comment ||
        comment.trim() === ""
      ) {
        return res
          .status(400)
          .send(
            "Comment rỗng"
          );
      }

      const photo =
        await Photo.findById(
          photo_id
        );

      if (!photo) {
        return res
          .status(404)
          .send(
            "Không tìm thấy ảnh"
          );
      }

      const newComment = {
        comment,
        user_id:
          req.session.user._id,
        date_time:
          new Date(),
      };

      photo.comments.push(
        newComment
      );

      await photo.save();

      await photo.populate(
        "comments.user_id",
        "first_name last_name"
      );

      res.status(200).json(
        photo.comments[
          photo.comments.length -
            1
        ]
      );
    } catch (err) {
      console.log(err);

      res
        .status(500)
        .send("Server error");
    }
  }
);

// ================= UPLOAD PHOTO =================
app.post(
  "/photos/new",
  requireLogin,
  upload.single("photo"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res
          .status(400)
          .send(
            "Không có file"
          );
      }

      const newPhoto =
        new Photo({
          file_name:
            req.file.filename,

          date_time:
            new Date(),

          user_id:
            req.session.user
              ._id,

          comments: [],

          likes: [],
        });

      await newPhoto.save();

      res.status(200).json(
        newPhoto
      );
    } catch (err) {
      console.log(err);

      res
        .status(500)
        .send("Server error");
    }
  }
);

// ================= TEST =================
app.get("/test", (
  req,
  res
) => {
  res.send("API Working");
});

// ================= HOME =================
app.get("/", (
  req,
  res
) => {
  res.send(
    "Photo Sharing API Running..."
  );
});

// ================= START =================
const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `🚀 Server running on port ${PORT}`
  );
});