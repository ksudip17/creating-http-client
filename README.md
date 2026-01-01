# HTTP Client-Server Communication in Node.js

A simple demonstration of HTTP client-server communication using Node.js's built-in `http` module.

## 📁 Project Structure

```
Creating-http-client/
├── server.js      # HTTP server that listens on port 80
├── client.js      # HTTP client that sends POST requests
└── package.json   # Project configuration
```

## 🚀 How It Works

### Server (`server.js`)
- Creates an HTTP server listening on **port 80**
- Accepts connections from any network interface (`0.0.0.0`)
- Logs incoming request method, URL, and data
- Responds with: `"Hello from HTTP Server"`

### Client (`client.js`)
- Creates an HTTP POST request to `localhost:80`
- Sends data: `"Hi i am client"`
- Receives and logs the server's response

## 🔧 Setup & Run

1. **Start the server:**
   ```bash
   node server.js
   ```
   Output: `Server is listening on port 80`

2. **Run the client** (in a new terminal):
   ```bash
   node client.js
   ```

## 📊 Expected Output

**Server Terminal:**
```
Server is listening on port 80
got the request
POST
/
Hi i am client
```

**Client Terminal:**
```
Hello from HTTP Server
```

## 🎯 Key Concepts

- **TCP/IP Connection**: Client establishes a socket connection to the server
- **HTTP Protocol**: Request/response pattern over TCP
- **Streams**: Both client and server use event-driven streams for data handling
- **Port 80**: Default HTTP port (may require sudo on some systems)

## 📝 Note

If you encounter permission issues on port 80, you can:
- Run with `sudo node server.js` (not recommended)
- Change the port to 3000 or 8080 in both files

## 👤 Author

Sudip Khatiwada

## 📄 License

ISC
