const express = require("express");
const app = express();
const PORT = 3000;
app.use(express.json())
let tasks = []

app.get("/tasks", (req, res) => {
        res.json(tasks)
})
app.get("/", (req, res) => {
    res.send("todo backend is work!")
})

app.post("/tasks", (req, res) => {
    tasks.push(req.body)

    res.json({
        status:"ok",
        tasks: tasks
    })
})    

app.patch("/tasks/:id", (req, res) => {
    const id = Number(req.params.id)
    const task = tasks.find((task)=> task.id === id)
    if (!task) {
        return res.status(404).json({error: "Задача не найдена"})
    }
    console.log(req.body.text);

    if (req.body.text !== undefined) {
        task.text = req.body.text
    }
    if (req.body.completed !== underfiend) {
        task.completed = req.body.completed
    }

    res.json({
        status: "ok",
        message: "задача обновлена успешно",
        task
    })

})
app.listen(PORT, () => {
    console.log("server running on http://localhost:" + PORT)
})



