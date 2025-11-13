const http = require('http')
const fs = require('fs')
const hostname = '127.0.0.1' // localhost
const port = 3000

const server = http.createServer((req, res) => {
    res.statusCode = 200
    res.setHeader('Content-Type', 'text/plain')
    res.setHeader('Access-Control-Allow-Origin', '*')
    
    const method = req.method
    const url = req.url

    const now = new Date()

    // POST endpoints
    if (url == '/log_error' && method === 'POST') {
        fs.appendFileSync('db/errors.txt', `Error occurred at: ${now}\n`)
        console.log(`Logged error at ${now}`)
        res.write(`Logged error at ${now}\n`)
    } else if (url == '/log_warning' && method === 'POST') {
        fs.appendFileSync('db/warnings.txt', `Warning occurred at: ${now}\n`)
        console.log(`Logged warning at ${now}`)
        res.write(`Logged warning at ${now}\n`)
    }

    // Retrieval endpoints
    else if (url == '/errors' && method === 'GET') {
        let currentErrors = fs.readFileSync("db/errors.txt")
        res.write(currentErrors)
    } else if (url == '/warnings' && method === 'GET') {
        let currentWarnings = fs.readFileSync("db/warnings.txt")
        res.write(currentWarnings)
    } else if (url == '/all' && method === 'GET') {
        let currentErrors = fs.readFileSync("db/errors.txt")
        let currentWarnings = fs.readFileSync("db/warnings.txt")
        res.write(currentErrors)
        res.write(currentWarnings)
    } else {
        // 404 - not found
        res.statusCode = 404
    }

    res.end()
})

server.listen(port, hostname, () => { // listening on port 3000
    console.log(`Server running at http://${hostname}:${port}.`)
})