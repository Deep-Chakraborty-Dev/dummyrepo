import { log } from 'console'
import http from 'http'

const server = http.createServer((req,res)=>{
    if(req.url === '/')
        res.end('this is home page')
    else if(req.url === '/about')
        res.end('about page')
    else
        res.end(`
              <h1>oops! no page available</h1> 
                 <a href='/'>home page</a>`)
})

server.listen(4000)