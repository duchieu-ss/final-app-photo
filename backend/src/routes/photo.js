import express from "express";
import Photo from "../models/Photo.js";

const router = express.Router();

// ================= GET FEED =================
router.get(
  "/feed",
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

      res
        .status(200)
        .json(photos);
    } catch (err) {
      console.log(err);

      res.status(500).json({
        message: err.message,
      });
    }
  }
);

// ================= LIKE / UNLIKE =================
router.post(
  "/like/:photoId",
  async (req, res) => {
    try {
      if (!req.session.user) {
        return res
          .status(401)
          .json({
            message:
              "Chưa đăng nhập",
          });
      }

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

      // nếu chưa có likes
      if (!photo.likes) {
        photo.likes = [];
      }

      const alreadyLiked =
        photo.likes.some(
          (id) =>
            id.toString() ===
            userId.toString()
        );

      // UNLIKE
      if (alreadyLiked) {
        photo.likes =
          photo.likes.filter(
            (id) =>
              id.toString() !==
              userId.toString()
          );
      }

      // LIKE
      else {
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
        message: err.message,
      });
    }
  }
);

// ================= GET FAVORITE PHOTOS =================
router.get(
  "/favorite",
  async (req, res) => {
    try {
      if (!req.session.user) {
        return res
          .status(401)
          .json({
            message:
              "Chưa đăng nhập",
          });
      }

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

      res
        .status(200)
        .json(photos);
    } catch (err) {
      console.log(err);

      res.status(500).json({
        message: err.message,
      });
    }
  }
);

export default router;