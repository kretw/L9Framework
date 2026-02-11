module.exports = (res) => {
    res.status = (code) => {
        res.statusCode = code;
        return res;
    };

    res.send = (data) => {
        if (typeof data === 'object') {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(data));
        } else {
            res.end(data);
        }
    };

    res.json = (obj) => {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(obj));
    };
};