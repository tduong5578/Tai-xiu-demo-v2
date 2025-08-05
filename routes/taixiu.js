const express = require('express');
const router = express.Router();

router.get('/roll', (req, res) => {
    const dice1 = Math.floor(Math.random() * 6) + 1;
    const dice2 = Math.floor(Math.random() * 6) + 1;
    const dice3 = Math.floor(Math.random() * 6) + 1;
    const total = dice1 + dice2 + dice3;

    let result = 'xỉu';
    if (dice1 === dice2 && dice2 === dice3) {
        result = 'tam hoa';
    } else if (total >= 11 && total <= 17) {
        result = 'tài';
    }

    res.json({ dice: [dice1, dice2, dice3], total, result });
});

module.exports = router;
