const express = require("express");
const Posts = require("./posts-model");

const router = express.Router();

// 1 - Tüm postlar
router.get("/", async (req, res) => {
  try {
    const posts = await Posts.find();
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ message: "Gönderiler alınamadı" });
  }
});

// 2 - Id'ye göre post
router.get("/:id", async (req, res) => {
  try {
    const post = await Posts.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Belirtilen ID'li gönderi bulunamadı" });
    }
    res.status(200).json(post);
  } catch (err) {
    res.status(500).json({ message: "Gönderi bilgisi alınamadı" });
  }
});

// 3 - Post oluştur
router.post("/", async (req, res) => {
  const { title, contents } = req.body;
  if (!title || !contents) {
    return res
      .status(400)
      .json({ message: "Lütfen gönderi için bir title ve contents sağlayın" });
  }
  try {
    const { id } = await Posts.insert({ title, contents });
    const newPost = await Posts.findById(id);
    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ message: "Veritabanına kaydedilirken bir hata oluştu" });
  }
});

// 4 - Post güncelle
router.put("/:id", async (req, res) => {
  const { title, contents } = req.body;
  try {
    const post = await Posts.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Belirtilen ID'li gönderi bulunamadı" });
    }
    if (!title || !contents) {
      return res
        .status(400)
        .json({ message: "Lütfen gönderi için title ve contents sağlayın" });
    }
    await Posts.update(req.params.id, { title, contents });
    const updatedPost = await Posts.findById(req.params.id);
    res.status(200).json(updatedPost);
  } catch (err) {
    res.status(500).json({ message: "Gönderi bilgileri güncellenemedi" });
  }
});

// 5 - Post sil
router.delete("/:id", async (req, res) => {
  try {
    const post = await Posts.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Belirtilen ID li gönderi bulunamadı" });
    }
    await Posts.remove(req.params.id);
    res.status(200).json(post);
  } catch (err) {
    res.status(500).json({ message: "Gönderi silinemedi" });
  }
});

// 6 - Postun yorumları
router.get("/:id/comments", async (req, res) => {
  try {
    const post = await Posts.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Girilen ID'li gönderi bulunamadı." });
    }
    const comments = await Posts.findPostComments(req.params.id);
    res.status(200).json(comments);
  } catch (err) {
    res.status(500).json({ message: "Yorumlar bilgisi getirilemedi" });
  }
});

module.exports = router;