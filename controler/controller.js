const path  = require('path')
const {readFileSync , writeFileSync} = require('fs')
const { verifaccount_mail } = require('../utility/Mail')




const showhomem = (req , res ) =>{
    res.render("student")

    
}






const createnewstudent = (req, res ) =>{     
    res.render("./student/createstudent")
  }

  
 const  addalldata = async(req ,res ) =>{

    student = JSON.parse(readFileSync(path.join(__dirname,'../db/student.json')));
    const token=Date.now()+Math.floor(Math.random()*10000000)
    const lastid = 1;
    if(student.lenght> 0 ){
        lastid = student[student.lenght -1 ].id+1 ;
    }
    const {name, contact, versity ,semister , email } = req.body;
    student.push({
        id:lastid,
        name : name,
        contact : contact,
        versity : versity,
        semister : semister,
        email : email,
        photo : req.file ? req.file.filename : "avatar.png",
        isveryfyed:false,
        token : token

    })


   await verifaccount_mail(email , "Verify Accound" , {
        name, contact, token
    })

    writeFileSync(path.join(__dirname, "../db/student.json"),JSON.stringify(student));
    res.redirect("/createnew")


  
 }


 const  updatestudent= (req , res ) =>{
    res.render("./student/updatestudent")
 }

 const addstudent = (req, res) => {
    student = JSON.parse(readFileSync(path.join(__dirname,'../db/student.json')));

     const  verifid = student.filter(data => data.isveryfyed == true)

    res.render("student",{
        student: verifid

    })
  };


 const unverifieded = (req , res ) => {
       
    const student = JSON.parse(readFileSync(path.join(__dirname, '../db/student.json')));
       

    const unverified = student.filter(data => data.isveryfyed ==false)

    res.render('student/unverified', 
        { 
            student: unverified 

        });
    }



const verrifyid =(req ,res ) =>{
    //catch token  
    const token = req.params.token

    const student = JSON.parse(readFileSync(path.join(__dirname, '../db/student.json')));
       
    student[student.findIndex(data => data.token == token )] ={
        ...student[student.findIndex(data => data.token == token )],
        isveryfyed :true,
        token : ""
    }

    writeFileSync(path.join(__dirname, "../db/student.json"),JSON.stringify(student));

    res.redirect("/addstudent")
}

module.exports = { showhomem , addstudent , createnewstudent ,addalldata ,updatestudent, unverifieded ,verrifyid}