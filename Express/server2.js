import express from 'express'
import { First } from './export/first1.js'
import path from 'path'
import { error } from 'console'

import { Usercomp } from './component/usercomponent.js'

const app=express()
app.use(express.static(path.resolve('css')))
// app.use((req,resp,next)=>{
//     if(!req.query.age || req.query.age<18){
//         resp.send("Page is not found try after sometime")
//     }
//     else{
//         next()
//     }
// })

app.use(express.urlencoded({extended:false}))
app.set('view engine','ejs')
app.get('/home',(req,resp)=>{
    resp.sendFile(path.resolve('html','home.html'))
})
app.get('/import',(req,resp)=>{
    resp.send(First())
})
app.get('/login',(req,resp)=>{
    resp.sendFile(path.resolve('html','login.html'))
})
app.post('/submit',(req,resp)=>{
    console.log(req.body);
    resp.sendFile(path.resolve('html','submit.html'))
    resp.send(
        `
        <h2>Name :${req.body.name}</h2>
        <h2>Email:${req.body.email}</h2>
        <h2>Password:${req.body.password}</h2>
        `
    )
})

app.get('/menu',(req,resp)=>{
    resp.render('menu',{
        name:'Adarsh',
        age:20,
        contact:"7856029189"
    })
})
app.get('/show',Usercomp)
app.use((error,req,resp,next)=>{
    resp.status(error.status||500).sendFile(path.resolve('html','404.html'))
})
app.use((req,resp)=>{
    resp.status(404).sendFile(path.resolve('html','404.html'))
})
app.listen(3000,()=>{
    console.log("Server running at http://localhost:3000")
})