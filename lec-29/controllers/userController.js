const userSchema = require("../models/user")
//install krne k baad edhr import krleya bcrypt library ko
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const event = require("../events/eventEmitters")

//___________________________________________________________________________________
//for new user - SIGN UP

const signup = async (req, res) => {
    event.emit("apicount")  //ab ye uss apicount vale fxn ko trigger krega...signup vaala api run krungi toh aaega api count 1 in console
    console.log("Hello")
    let { name, email, course, password, age } = req.body  //destructure kiya

   

    //hash bna ne k leye salt generate krna hota h 
    //2 logo ni same password rkh deya oth unka hash toh same ho ajega to avoid this we use a fxn called genSalt
    //salt: unique string/value add krta h password mi then hash create kreta

    let salt = await bcrypt.genSalt(10)
    let hashedPassword = await bcrypt.hash(password, salt)

    //ab user mi 1 cheej add krenge vo hoga hashedPassword ...password:hashedPassword ...cant replace password with hasehed password kyoki database mi field ka naam hi password h toh vo toh chnage nhi hi kiya ja skta
    let user = await userSchema.create({ name, email, course, password: hashedPassword, age })  // age:age ess type se nhi likh rhye fields ko becoz left and righ side dono same hn
    //jaise phele collection this students naam vaali ab vo collection h userSchema

    //JWT
    let token = jwt.sign(   // 3 arguments  denge abh  ...phla payload ki email k basis pr token create ho jaaey...(email jo user se aarhyi h )
        {
            email: user.email
        },
        //2nd argument h : secret key
        // "thisissecretkey" //this is secret info so eshr nhi likha chodh skte esko so go to .env
        process.env.SECRET_KEY,

        //now 3rd argumewnt is validity of token...hamesha thodi chlta rhega token ....1 ghnte tk valiud rhega phir nya token generate krana hogA
        {
            expiresIn: "1h"
        }

    )
    res.cookie("token", token)
    // ham automatically set kr rhye hn frontend mi cookies k andr "token" naam se (kis naam se store ho rha) ..or jo ye dusra token h vo uss variable ka naam jif=ghr hamne actual token bnaya hua
    //thunderclient pr jaak..method POST..body mi 1 user ki info daal dena..kyoki token suer create hone p hi generate hota h ....send krne k baad check krna response k vha jaak cookies mi ki token aarkha hoga
    //token mi 1st full stop tk: header (token k baare mi info stored)
    //2nd full stope tk : payload(jo ing=fo aapne di to make the token)
    //3rd fullstop tk: signature(secretkey)...signature ka role based access glt na ho ki baccha teacher bn k na aajaye

    res.status(201).json({
        "message": "User Created Successfully",  //DATA VALIDATION ho rha h edhr 
        data: user  //message bhj dena frontent "user" pr
    })

}


//____________________________________________________________________________________________________
//for already existing user
const login = async (req, res) => {
    let { email, password } = req.body
    if (!email || !password) {
        return res.status(401).send("Invalid Credentials")
    }
    let user = await userSchema.findOne({ email }) 

    //compare jo password aarha h kya vo hamare ja hashed paswword h usk equal h ...use BCRYPT.COMPARE
    let isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch){
        return res.status(403).send("unauthorized")
    }

    //edhr b copy krdo uss token ko
    //ab nya url bn vaenge or uye dekhenge ki agr ye valid user h toh access do otherwise deny krdo login k neche hi bnaya hua h dummy nam se 
    let token = jwt.sign(   
        {
            email: user.email
        },
      
        process.env.SECRET_KEY,

        {
            expiresIn: "1h"
        }

    )
    res.cookie("token", token)
    res.status(200).json({
        "message": "login successfully",
        data: user  //login successful hone k baad stored data store krdeya

    })
}

//make the url here ..it will be a dummy url
const dummy = async(req,res)=>{
    let token = req.cookies.token //frontend se token aarha h ab usko token naam k variable mi store kra rhye hn
    if(!token){
        res.status(401).send("Unauthorized")
    }

    //abh token ko verify krane k leye
   let data = jwt.verify(token,process.env.SECRET_KEY)    // 1 argument: token and dusra secret key
   console.log(data)
   res.status(200).send("Access granted")
}

//then userRoutes mi jaak url bna denge...phir jo token hame mila tha uppr vale signup ko send krk toh uss token ko copy kiya h usko header mi jaak Cookies       token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6IkJhZG1vc2hpaUBlbWFpbC5jb20iLCJpYXQiOjE3OTQ5OTE2NzksImV4cCI6MTc5NDk5NTI3OX0.AxoHobPRtIMj5oF0ZGZ3l8GZ7TmqeGsQQe2ym6HVwtI
//http:localhost:3000/user/verify

//but it show undefined becoz server cant read the token toh usk leye we install a library cookie-parser ...index.js mi jaak require krn lena insatll krn ek bad



module.exports = { signup, login, dummy };