const Layer = require('./layer');

class Router {
    constructor() {
        this.stack = [];
    }

    register(method, path, handler) {
        this.stack.push(new Layer(method, path, handler));
    }

    handle(req, res) {
        for (const layer of this.stack) {
            if (layer.match(req)) {
                req.params = layer.params;
                return layer.handler(req, res);
            }
        }

        res.status(404).send('Not Found');
    }
}

module.exports = Router;