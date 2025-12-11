const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
    {
        id: uuidv4(),
        username: "apnacollege",
        content: "I love studying varialbe topics"
    },
    {
        id: uuidv4(),
        username: "virat",
        content: "I love playing cricket"
    },
    {
        id: uuidv4(),
        username: "rohitsharma",
        content: "I am the winner of 5 IPL trophies"
    },
];

app.get("/posts", (req, res) =>{
    res.render("index.ejs", {posts});
})

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
})

app.get("/posts/:id", (req, res) => {
    let {id} = req.params;
    console.log(id);
    let post = posts.find((p) => id === p.id);
    if (!post) {
        return res.send("Post not found 😢");
    }
    res.render("show.ejs", { post })
})

app.post("/posts", (req, res) => {
    let {username, content} = req.body;
    let id = uuidv4();
    posts.push({id, username, content});
    res.redirect("/posts");
})

app.patch("/posts/:id", (req, res) => {
    let {id} = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    if (!post) {
        return res.send("Post not found 😢");
    }
    post.content = newContent;
    res.redirect("/posts");
})

app.get("/posts/:id/edit", ( req, res ) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    if (!post) {
        return res.send("Post not found 😢");
    }
    res.render("edit.ejs", { post });
})

app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => id !== p.id);
    if (!post) {
        return res.send("Post not found 😢");
    }
    res.redirect("/posts");
})

app.listen(port, () => {
    console.log(`The port is running at ${port}`);
});