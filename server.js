import http from 'node:http'

const server = http.createServer((req, res) => {
    console.log("got the request");
    console.log(req.method);
    console.log(req.url)
    req.on("data", (chunk) => {
        console.log(chunk.toString());
    })
    res.end("Hello from HTTP Server");
});

server.listen(80, "0.0.0.0", () => {
    console.log("Server is listening on port 80");
});