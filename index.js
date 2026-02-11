const App = require('./app/application');
const bodyParser = require('./app/bodyParser');
const fs = require('fs');
const path = require('path');

const app = new App();

app.use(bodyParser);

const machinesPath = path.join(__dirname, 'data/machines.json');
const workersPath = path.join(__dirname, 'data/workers.json');

const readJSON = (file) => JSON.parse(fs.readFileSync(file, 'utf-8'));
const writeJSON = (file, data) =>
    fs.writeFileSync(file, JSON.stringify(data, null, 2));

app.get('/machines', (req, res) => {
    res.json(readJSON(machinesPath));
});

app.get('/machines/:id', (req, res) => {
    const machines = readJSON(machinesPath);
    const machine = machines.find(m => m.id === Number(req.params.id));

    if (!machine) {
        return res.status(404).send('Machine not found');
    }

    res.json(machine);
});

app.post('/machines', (req, res) => {
    const machines = readJSON(machinesPath);

    const newMachine = {
        id: Date.now(),
        ...req.body
    };

    machines.push(newMachine);
    writeJSON(machinesPath, machines);

    res.status(201).json(newMachine);
});

app.put('/machines/:id', (req, res) => {
    let machines = readJSON(machinesPath);

    machines = machines.map(m =>
        m.id === Number(req.params.id) ? { id: m.id, ...req.body } :
        m
    );

    writeJSON(machinesPath, machines);
    res.send('Machine updated');
});

app.patch('/machines/:id', (req, res) => {
    const machines = readJSON(machinesPath);
    const machine = machines.find(m => m.id === Number(req.params.id));

    if (!machine) {
        return res.status(404).send('Machine not found');
    }

    Object.assign(machine, req.body);
    writeJSON(machinesPath, machines);

    res.json(machine);
});

app.delete('/machines/:id', (req, res) => {
    const machines = readJSON(machinesPath)
        .filter(m => m.id !== Number(req.params.id));

    writeJSON(machinesPath, machines);
    res.send('Machine deleted');
});

app.get('/workers', (req, res) => {
    res.json(readJSON(workersPath));
});

app.get('/workers/:id', (req, res) => {
    const workers = readJSON(workersPath);
    const worker = workers.find(w => w.id === Number(req.params.id));

    if (!worker) {
        return res.status(404).send('Worker not found');
    }

    res.json(worker);
});

app.post('/workers', (req, res) => {
    const workers = readJSON(workersPath);

    const newWorker = {
        id: Date.now(),
        ...req.body
    };

    workers.push(newWorker);
    writeJSON(workersPath, workers);

    res.status(201).json(newWorker);
});

app.put('/workers/:id', (req, res) => {
    let workers = readJSON(workersPath);

    workers = workers.map(w =>
        w.id === Number(req.params.id) ? { id: w.id, ...req.body } :
        w
    );

    writeJSON(workersPath, workers);
    res.send('Worker updated');
});

app.patch('/workers/:id', (req, res) => {
    const workers = readJSON(workersPath);
    const worker = workers.find(w => w.id === Number(req.params.id));

    if (!worker) {
        return res.status(404).send('Worker not found');
    }

    Object.assign(worker, req.body);
    writeJSON(workersPath, workers);

    res.json(worker);
});

app.delete('/workers/:id', (req, res) => {
    const workers = readJSON(workersPath)
        .filter(w => w.id !== Number(req.params.id));

    writeJSON(workersPath, workers);
    res.send('Worker deleted');
});


const PORT = 3000;

app.listen(PORT, () => {
    console.log(` Server started on port ${PORT}`);
});