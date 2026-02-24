const http = require('http')

const server = http.createServer((req, res)=>{
  if(req.url === '/' && req.method === "GET"){
    res.writeHead(200, {'Content-Type': 'text/plain'})
    res.end('Welcome to the home page')
  }
  else if(req.url === '/about' && req.method === "GET"){
    res.writeHead(200, {'Content-Type': 'text/plain'})
    res.end('About page')
  } else {
    res.writeHead(404, {'Content-Type': 'text/plain'})
    res.end('page not found!')
  }
})

server.listen(3000, ()=>{
  console.log("server running on port 3000")
})

