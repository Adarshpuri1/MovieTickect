
import User from "../model/userModel.js";

export  function Usercomp(req,resp){
    const user=User()
    resp.render('user',{user:user})
    return;
    
}