class Layer {
    constructor(method, path, handler) {
        this.method = method;
        this.handler = handler;
        this.keys = [];

        const parts = path.split('/').map(p => {
            if (p.startsWith(':')) {
                this.keys.push(p.slice(1));
                return '([^/]+)';
            }
            return p;
        });

        this.regex = new RegExp(`^${parts.join('/')}$`);
    }

    match(req) {
        if (req.method !== this.method) return false;

        const match = req.url.split('?')[0].match(this.regex);
        if (!match) return false;

        this.params = {};
        this.keys.forEach((key, index) => {
            this.params[key] = match[index + 1];
        });

        return true;
    }
}

module.exports = Layer;