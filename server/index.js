const http = require('http')
const path = require('path')
const fs = require('fs')

const PORT = 5050

//  Create a local server to receive data from
const server = http.createServer((req, res) => {
    console.log(`Received request: ${req.url}`)

    //  Handle CSS request when loading html files
    const cssPath = ''
    if (req.url === '/style.css') {
        const cssPath = path.join(__dirname, '../client/style.css')

        fs.readFile(cssPath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'content-type': 'text/plain'})
                res.end('Error loading CSS')
                return
            }
            res.writeHead(200, { 'content-type': 'text/css' })
            res.end(data)
        })

        return
    }

    //  Handle HTML routes
    let filePath = '' 
    
    if (req.url === '/') {
        filePath = path.join(__dirname, '../client/index.html')
    } 
    else if (req.url === '/about') {
        filePath = path.join(__dirname, '../client/about.html')
    } else if (req.url === '/contact') {
        filePath = path.join(__dirname, '../client/contact-me.html')
    } else {
        filePath = path.join(__dirname, '../client/404.html')
    }

    //  Read the html file at specified filePath
    fs.readFile(filePath, (err, data) => {
        //  Return error message to client, if problem occurs
        if (err) {
            res.writeHead(500, { 'content-type': 'text/plain' })
            res.end(`Internal Server Error`) 
            return 
        }
        //  Successful case
        res.writeHead(200, { 'content-type': 'text/html' })
        res.end(data)
    })
})

//  Start server
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})