const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

let db;

async function start()
{
await client.connect();
db = client.db("college");
app.listen(3000);
}

start();

app.post("/save", async(req,res)=>
{
await db.collection("students").insertOne(req.body);
res.send("Saved");
});

app.get("/show", async(req,res)=>
{
let data = await db.collection("students").find().toArray();
res.json(data);
});