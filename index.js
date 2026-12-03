const jsonserver=require('json-server')

const server=jsonserver.create()

server.use(jsonserver.defaults())
// Returns middlewares used by JSON Server
// middlewares - json parsing, securities

const route=jsonserver.router('db.json')
server.use(route)

server.listen(3000,()=>{
    console.log('server is running in port',3000)
})

