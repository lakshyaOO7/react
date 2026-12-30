const express = require('express');
const app = express();

app.use(express.json());

let employees = [
    { id: 1, name: "Lakshya", salary: 25000 },
    { id: 2, name: "Ansh", salary: 30000 }
];

app.get('/employees', (req, res) => {
    res.json(employees);
});

app.post('/employees', (req, res) => {
    employees.push(req.body);
    res.send("Employee added");
});

app.put('/employees/:id', (req, res) => {
    let emp = employees.find(e => e.id == req.params.id);
    if (emp) {
        Object.assign(emp, req.body);
        res.send("Employee updated");
    } else res.send("Employee not found");
});

app.delete('/employees/:id', (req, res) => {
    employees = employees.filter(e => e.id != req.params.id);
    res.send("Employee deleted");
});

app.listen(3000, () => console.log("Server running on port 3000"));
