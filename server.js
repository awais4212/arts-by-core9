
const http = require('http');
const next = require('next');

const port = process.env.PORT || 3000;

const app = next({
  dev: false,
  dir: __dirname,
});

const handle = app.getRequestHandler();

app.prepare()
  .then(() => {
    const server = http.createServer((req, res) => {
      handle(req, res);
    });

    server.listen(port, '0.0.0.0', () => {
      console.log(`Arts by Core 9 is running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start Next.js application:', err);
    process.exit(1);
  });
