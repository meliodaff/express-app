import express from 'express'

const PORT = 3000;
const app = express();

app.get("/" , (req, res) => {
    res.json({success: true, message: "Hello world from port 3000"})
})

app.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`server running at port ${PORT}`)
})