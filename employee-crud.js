const express = require('express');
const app = express();

app.use(express.json());

let employees = [
    { id: 1, name: "Rahul", salary: 25000 },
    { id: 2, name: "Amit", salary: 30000 }
];

// GET - Display employees
app.get('/employees', (req, res) => {
    res.json(employees);
});

// POST - Add employee
app.post('/employees', (req, res) => {
    employees.push(req.body);
    res.send("Employee added");
});

// PUT - Update employee
app.put('/employees/:id', (req, res) => {
    let emp = employees.find(e => e.id == req.params.id);
    if (emp) {
        Object.assign(emp, req.body);
        res.send("Employee updated");
    } else res.send("Employee not found");
});

// DELETE - Remove employee
app.delete('/employees/:id', (req, res) => {
    employees = employees.filter(e => e.id != req.params.id);
    res.send("Employee deleted");
});

app.listen(3000, () => console.log("Server running on port 3000"));
