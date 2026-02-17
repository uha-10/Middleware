const express = require("express");
const logger = require("./middlewares/logger");
const auth = require("./middlewares/auth");

const app = express();

app.use(express.json());
app.use(logger);

app.get("/public", (req, res)=>{
    res.json({
        message: "This is Public Route"
    });
});

app.get("/private", auth,  (req, res)=>{
    res.json({
        message: "This is a Private route"
    })
});

app.listen(5000, ()=>{
    console.log("Servere running successfully");
})