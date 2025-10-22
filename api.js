const express = require("express");
const app = express();
const db = require("./db");
app.use(express.json());

app.get("/student", (req, res) => {
    db.query("SELECT * FROM students", (error, result) => {
        if (error) {
            res.status(500).json({
                "message": "get data success",
            })
        }
        else {
            res.status(200).json(result);
        }
    });

})
app.post("/student", (req, res) => {
    const { name, age, address } = req.body;
    db.query("INSERT INTO students(name, age, address) VALUES(?, ?, ?)",
        [name, age, address], (error, result) => {
            if (error) {
                res.status(500).json({
                    "message": "server internal error" + error
                })
            }
            else {
                res.status(201).json({
                    "message": "post data success",
                    id: result.insertId, name: name, age: age, address: address
                })
            }

        })

})
app.get("/totalstudent", (req, res) => {
    const mysql = "SELECT COUNT(id) FROM students";
    db.query(mysql, (error, result) => {
        if (error) {
            res.status(500).json({
                "message": "server internal error", "data": {}
            })
        }
        else {
            res.status(200).json({
                "message": "get data success", "data": result
            })
        }
    })
})
app.get("/top3/:age", (req, res) => {
    const { age } = req.params;
    const mysql = "SELECT * FROM students WHERE age = ? LIMIT 3";
    db.query(mysql, [age], (error, result) => {
        if (result.length === 0) {
            res.status(404).json({
                "message": "data no found",
            })

        }
        if (error) {
            res.status(500).json({
                "message": "server data error", "data": {}
            })

        }
        else{
            res.status(200).json({
                "message":"get data success","data":result
            })
        }
    })

})

app.listen(9000, () => {
    console.log("pankaj kumar");
})
