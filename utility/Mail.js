const nodemailer = require("nodemailer");
const dotenv =require("dotenv").config();




const verifaccount_mail = async(to , sub ,data ={})  =>{

const transport = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port : process.env.EMAIL_PORT,
    auth: {
        user :process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }

})


await transport.sendMail({
    from:  `"Accound Verify" <${process.env.EMAIL_HOST}>`,
    to: to ,
    subject: sub,
    html: ` <!DOCTYPE html>
 <html lang="en">
 <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
<style>

    *{
        margin: 0;
        padding: 0;
        font-family: serif;
    }
    ul, li {
        text-align: left;
        padding-top: 10px;
        list-style-type: none ;
        display: flex;
    }

    .update{
        border-radius: 5px;
        margin: 5px;
        width: 30px;
        height: 30px;

    }
    li a {
        padding-top:10px;
        height: 30px;
        width: 30px;
        border-radius: 5px;
        margin: 5px;
        width: 30px;
        height: 30px;
    }

      .main-wraper{
        height:100hv;
        width: 100%;
        background-color: gray;
        padding-top: 100px;
        padding-bottom: 100px;
        border-radius: 10px;
        overflow: hidden;
        text-align: center;
    }

body{
    height: 700px;
    width: 700px;
    text-align: center;
    justify-content: center;
    align-items: center;
    margin-left: 150px;

}.massege-body{
    text-align: center;
}
    
    .wraper{
        background: #ffff;
        height: 300px;
        width: 500px;
        margin: 200px auto;
    }
img{
    object-fit: cover;
    height: 100%;
    width: 100%;
}
.imgaes{
    height: 50px;
    width: 200px;
    padding-left: 10px;
    padding-top: 20px;
}

</style>
 </head>
 <body>  
    <div class="main-wraper">
        <div class="wraper">
            <div class="header">
                <div class="imgaes">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7bhEPscvF04kYc6DFv_ZWNNK93T9iczAQ6Q&s" alt="">
                </div>
            </div>
            <hr>
           <div class="massege-body">
            <div style="padding-top: 20px; font-size: 30px;  color: blue;"> Dear ${data.name}</div>
            <p>You are wellcome Now have to verify your account please click here </p>
            <a href="http://localhost:4040/verify/${data.token}" style="text-decoration: none; border-radius: 5px; font-size: 30px ; color: black; margin-top: 30px; background: red;">Verify Now</a>
           </div>
           <div class="footer">
            <h1 style="margin-top:10px; color: green; font-size: 15px;">Your Account Cell No : ${data.contact}</h1>
            <div class="scocial">
                <ul>
                    <li><a href="#"><img class="update" src="https://static.vecteezy.com/system/resources/previews/018/930/698/non_2x/facebook-logo-facebook-icon-transparent-free-png.png" alt=""></a></li>
                    <li><a href="#"><img class="update" src="https://static.vecteezy.com/system/resources/previews/042/127/182/non_2x/app-style-red-youtube-logo-with-white-thick-border-and-shadow-free-png.png" alt=""></a></li>
                    <li><a href="#"><img class="update" src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/2044px-WhatsApp.svg.png" alt=""></a></li>
                    <li><a href="#"><img  class="update" src="https://icon2.cleanpng.com/20240119/ta/transparent-x-logo-logo-brand-identity-company-organization-black-background-white-x-logo-for-1710915881389.webp" alt=""></a></li>
                    
                </ul>
            </div>
           </div>
        </div>
    </div>


 </body>
 </html>`


});


}




 
module.exports= {verifaccount_mail}


