const http = require('http');
const Router = require('./router');

class Application {
    constructor() {
        this.router = new Router();
        this.middlewares = [];
    }

    use(middleware) {
        this.middlewares.push(middleware);
    }

    listen(port, callback) {
        const server = http.createServer((req, res) => {
            require('./response')(res);
            require('./request')(req);

            let index = 0;

            const next = () => {
                if (index < this.middlewares.length) {
                    this.middlewares[index++](req, res, next);
                } else {
                    this.router.handle(req, res);
                }
            };

            next();
        });

        server.listen(port, callback);
    }

    get(path, handler) { this.router.register('GET', path, handler); }
    post(path, handler) { this.router.register('POST', path, handler); }
    put(path, handler) { this.router.register('PUT', path, handler); }
    patch(path, handler) { this.router.register('PATCH', path, handler); }
    delete(path, handler) { this.router.register('DELETE', path, handler); }
}

module.exports = Application;