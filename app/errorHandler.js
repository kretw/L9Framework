module.exports = (err, req, res, next) => {
    console.error(err);
    res.statusCode = 500;
    res.end('Internal Server Error');
};