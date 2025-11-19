# odin-node-static-server

This project demostrates how to build a basic static server in Node.js without Express or external frameworks.
Its main purpose is to practice and understand how to use three core Node.js modules.

## Built-In Modules Used
- **http**
- **fs**
- **path**

## How it Works
- Server created with `http.createServer()`
- Uses `path` to resolve requested URLs
- Uses `fs.readFile()` to serve files

## How to Run
npm start

open:
- http://localhost:5050