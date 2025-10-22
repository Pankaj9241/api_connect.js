const mysql=require("mysql2");
const db=mysql.createConnection({
    host:"localhost",
    database:"student",
    password:"",
    user:"root"
})
db.connect((error)=>{
    if(error){
        console.log("create databse error"+error);
    }
    else{
        console.log("databse connected");
    }

})
module.exports=db;