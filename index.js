const express = require('express');
const app = express();
const path = require('path');
const taiXiuRouter = require('./routes/taixiu');

app.use(express.static(path.join(__dirname, 'public')));
app.use('/taixiu', taiXiuRouter);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
