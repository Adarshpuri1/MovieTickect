function Form(req,resp){
    resp.write(`
        <html>
        <body>
    <input type="text" placeholder="Enter Your Name"/>
    <input type="password" placeholder="Enter Your password"/>
    <button>Submit</button>
</body>
        </html>
        `)
}
module.exports=Form;//export