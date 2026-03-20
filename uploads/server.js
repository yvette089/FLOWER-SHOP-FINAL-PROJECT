const express = require("express");
const fs = require("fs");
const multer = require("multer");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use("/uploads", express.static("uploads"));
app.use(express.static("public"));
app.use("/admin", express.static("admin"));

// File storage for images
const storage = multer.diskStorage({
    destination: "./uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});
const upload = multer({ storage });

// Load data
const getPosts = () => {
    return JSON.parse(fs.readFileSync("./data/posts.json"));
};

// Save data
const savePosts = (data) => {
    fs.writeFileSync("./data/posts.json", JSON.stringify(data, null, 2));
};

// LOGIN
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === "admin" && password === "1234") {
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

// GET POSTS
app.get("/posts", (req, res) => {
    res.json(getPosts());
});

// ADD POST
app.post("/posts", upload.single("image"), (req, res) => {
    const posts = getPosts();

    const newPost = {
        id: Date.now(),
        title: req.body.title || "Untitled",
        content: req.body.content || "",
        category: req.body.category || "flowers",
        price: Number(req.body.price) || 0,
        image: req.file ? `/uploads/${req.file.filename}` : ""
    };

    posts.push(newPost);
    savePosts(posts);

    res.json({ success: true });
});

// DELETE POST
app.delete("/posts/:id", (req, res) => {
    let posts = getPosts();
    posts = posts.filter(p => p.id != req.params.id);

    savePosts(posts);
    res.json({ success: true });
});

// EDIT POST
app.put("/posts/:id", (req, res) => {
    let posts = getPosts();

    posts = posts.map(p => {
        if (p.id == req.params.id) {
            return { ...p, ...req.body };
        }
        return p;
    });

    savePosts(posts);
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});