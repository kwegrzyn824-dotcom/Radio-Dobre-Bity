const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();
const PORT = 3000;

// Serwujemy folder publiczny
app.use(express.static('public'));

// Proxy dla streamu radia
app.use('/stream', createProxyMiddleware({
    target: 'https://radio-proxy.kwegrzyn824.workers.dev',
    changeOrigin: true,
    ws: true,
}));

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
