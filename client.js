import http from 'http';

const clientRequest = http.request({
    method: "POST",
    hostname: "localhost",  
    port: 80,               
    path: "/"               
});

clientRequest.write("Hi i am client");

clientRequest.on("response", (response) => {
    response.on("data", (chunk) => {
        console.log(chunk.toString());
    })
})

clientRequest.end();


