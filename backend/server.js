import express from 'express';
import cors from 'cors';
import list from './list.json' with { type: 'json' };
import fs from 'fs';
const CorsOptions = {
    origin: 'http://localhost:5173',
    optionsSuccessStatus: 200
};
const app = express();
app.use(express.json());
app.use(cors(CorsOptions));
app.use(express.static('client'));
app.listen(8090, () => {
    console.log('Server is running on port 8090');
});
app.get('/', (req, res) => {
    res.json({ message: 'Hello, Woeerleed!' });
});
app.get('/list', (req, res) => {
    res.json(list);
});
app.post("/add", (req, res) => {
    list.push(req.body);
    fs.writeFile('./list.json', JSON.stringify(list), (err) => {
        if (err) {
            console.error(err);
            res.status(500).json({ message: 'Failed to save data' });
        }
        else {
            res.json({ message: 'Data saved successfully' });
        }
    });
});
app.delete("/delete/:id", (req, res) => {
    const id = parseInt(req.params.id, 10);
    const index = list.findIndex(item => item.id === id);
    if (index !== -1) {
        list.splice(index, 1);
        fs.writeFile('./list.json', JSON.stringify(list), (err) => {
            if (err) {
                console.error(err);
                res.status(500).json({ message: 'Failed to delete data' });
            }
            else {
                res.json({ message: 'Data deleted successfully' });
            }
        });
    }
    else {
        res.status(404).json({ message: 'Item not found' });
    }
});
//# sourceMappingURL=server.js.map