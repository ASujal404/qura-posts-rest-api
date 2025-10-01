const express = require('express');
const app = express();
const port = 1000;
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const methodOverride = require('method-override');

app.use(methodOverride('_method'));


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, "public")));


let posts = [
    {
        id:uuidv4(),
        username: "Adam ",
        content: "keep learning",
    },
    {
        
        id:uuidv4(),
        username: "Stev",
        content: "Think Smart ",
    },
    {
         id:uuidv4(),
         username: "Jhon",
        content: "Trust on God Plans",
    }
]
    
app.get("/posts",(req,res) => {
    res.render("index.ejs", { posts });
});

app.get("/posts/new", (req,res) =>{
    res.render("new.ejs");
});


app.post("/posts", (req,res) =>{
    let {username , content } = req.body; 
    let id = uuidv4();  
    posts.push({ id, username, content });
   res.redirect("/posts");
});

app.get("/posts/:id", (req,res) =>{
    let {id}= req.params;
    let post = posts.find((p) => id === p.id);
    if (!post) {
        return res.status(404).send("Post not found");
    }
    console.log(post);
    res.render("show.ejs", { post });
});

app.patch("/posts/:id",(req,res) =>{
    let { id } = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    if (!post) {
        return res.status(404).send("Post not found");
    }
    post.content = newContent;
    console.log(post);
    res.redirect("/posts");
});

app.get("/posts/:id/edit",(req,res) =>{
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    if (!post) {
        return res.status(404).send("Post not found");
    }
    res.render("edit.ejs", { post });
});

app.delete("/posts/:id",(req,res) =>{
     let { id } = req.params;
     let initialLength = posts.length;
     posts = posts.filter((p) => id !== p.id);
     if (posts.length === initialLength) {
         return res.status(404).send("Post not found");
     }
     res.redirect("/posts");
});

app.listen(port, () => {
    console.log("Server is started at port 1000");
});