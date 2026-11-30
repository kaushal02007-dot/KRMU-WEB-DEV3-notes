## ENVIRONMENT VARIABLES
environment variables are external values(key-value pairs) used to configure an application without changing its source code

they store info such as: database URLs, api keys, jwt secrets, port nos, application mode(development/production)

eg: cont PORT = 3000
    CONST DB_URL = "..."

//access them using
process.env.PORT
process..env.DB_URL

## WHY CONFIGURATTION MANAGEMENT IS IMPORTANT
without configuration management ...every time a value changes, developers must modify the source code

--> with configuration management we can directly modify the values in the .env file then the appliaction reads these values dynamically, making it easier to maintain, secure and deploy

## BENEFITS OF CONFIGURATION MANAGEMENT
1. keeps configuration separate from business logic
2. sensitive data is not hardcoded 
3. EASIER DEPLOYMENT: some codebase can run in multiple environment
4. configuration changes do not require code chnages
5. SCALABILITY : large application become easier to manage  

## dotenv
dotenv is a node.js package that loads environment variable from .env file into the process.env object, making configuration values available to an application at runtime

IT HELPS DEVELPORS:
1. separate configuration from code
2. manage different environment
3. keep sensitive information out of source files

// to install: npm install dotenv
//import it into index.js : require("dotenv).config()

## process.env
it is node.js object contains all the environment variables available to the current running process
console.log(process.env.PORT)

## AUTHENTICATION 
***authentication answer the question : WHO YOU ARE????
authentication is the process of confirming the identity of the user, device or system by validating the porvided credentials before granting the access to a network or its resources

1. it prevents unauthorized access to the system
2. it ensures secure interaction within a network environment
3. it maintains security, reliability, and trust with in the system
4. protect sensitive information

WITHOUT AUTHENTICATION:
1. anyone could access user account
2. personal data would be exposed
3. financial transactions could be manipulated
4. applications would be insecure

FLOW :        user
                |
            provide credentials
                |
            server verifies credentials
                |
            identity confirmed
                |
            access granted
// credentials provided : usrename:   ...    , password: ...

//server checks : 1. does this user exist? 2. is this password correct?   if yess --> authentication successful

***** TYPES OF AUTHNETICATION
1. password-based authentication: most common authentication method 
--> eg: username + password
--> advantage: easy to implement, familiar to use
--> disadvantage: weak password, password theft

2. OTP-BASED authentication: otp = one time password
eg: enter mobile no.
    receive OTP
    verify OTP

commonly used in: banking, upi applications, E- commerce


3. BIOMETRIC authentication: identity verified using biological traits
--> eg: faceid, fingerprint
--> advantage: convenient, difficult to duplicate

4. MULTI-FACTOR authentication(MFA): uses mulitple authentication factors
eg: password + otp

--> flow: 1 usename
2 password
3 otp verification
4 access granted
--> advantage: higher security, protection against stolen password

## AUTHERIZATION:
***authorization answers: what are u allowed to do???

it is the process of deciding what an authenticated user is allowed to do

--> john entered user name nad password and get authenticat4d but now
auhtorization decides that john can view profile, create transaction, update own data
cannot delete all the users, cannot access admin dashboard

        user login
           |
        authentication
            |
        identity verified
            |
        authorization check
            |
 yes ---permission granted ---- no
   |                             |
access granted               access denied
        
//authentication vs authorization **********

## PASSWORD HASHING (bcrypt)
it is the process of converting plain-text password into a fixed-length, ireversible string of characters using a mathematical algorithm before storing it in the database

without hashing :
john   admin123
--> anyone accessing the database can read the password

with hashing:
john  $2b$10$k7m....
now nobody knows the original password

FLOW:    user creates password
                  |
            plain password
                  |
            hashing alogrithm
                  |
            hashed password
                  |
            store in database
## key characteristic of password hashing
1. one way process
2. irreversible 
3. fixed-length output
4. same input --> same has (without salt) 

//if 2 password are same then there hash will also be same --> yes if SALT IS NOT USED

---> to prevent this we use SALT
this ensures that the same password generate different hash for different users making passwords more secure and harder for attackers to crack

## salt
a salt is a randomly generated value that is added to a password before hashing to produce a unique hash, even when multiple users have the same password
const salt = await bcrypt.genSalt(10)

---> Developers use trusted libraries like bcrypt that automatically generates salts and securely hashed passwords

## bcrypt 
it is a password hashing library that securely hashes passwords by automatically generating a unique salt and applying multiple rounds of hasing........npm install bcrypt

const bcrypt = require("bcrypt)
const password = "admin123"

const salt = await bcrypt.genSalt(10)
const hashedPassword =  await bcrypt.hash(password,salt)
console.log(hashedPassword)

## bcrypt Comparison
bcrypt.compare() is used to check whether a plain text password matches with the hashed password

const isMatch = await bcrypt.compare("admin123",hashedPassword)
console.log(isMatch)   //isMatch contains boolean value if password matched then TRUE else FALSE

## ***********JWT(JSON WEB TOKEN)
it is a compact, url-safe, digitally signed token used to securely transmit user identity and claims between a client and a server after a successful authentication

JWT HAS 3 PARTS
1. header: contains the information about the token
2. Payload: contains the claims (user information)
3. Signature: used to verify that the token has not been modified

eg: xxxxx.yyyyy.zzzzz
xxxxx - header(encoded)
yyyyy - payload(encoded)
zzzzz - signature

install a library ... npm install jsowwebtoken

//// auth.js
const jwt = require("jsonwebtoken)

app.post("/login", async (req,res) =>{
           const {email,password} = req.body
           const user = await UserSchema.findOne({email})
               //CREATE JWT
               const token = jwt.sign(
                {
                    email = user.email
                },
                process.env.SECRET_KEY,
                {
                    expiresIn: "1h
                }
               )

               //STORE JWT IN COOKIE
               res.cookie("token",token)
               res.status(200).json({
                message: "Login Successful"
               })
           
           })

## JWT COMAPRISON 
//to the verify the token we use jwt.verify
try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY)
    console.log(decoded)
} catch (err){
    console.log("Invalid Token")
}

FLOW: user login --> create JWT --> set-cookie --> next request --> verify JWT

## advantages of jwt
stateless authentication
fast and scalable
no repeated login
secure token authentication
works well with APIs

//the browser authomatically sends the JWT cookie with every request.  but how will express read that tincoming cookie? can express understand it by itself....
-----> NO, just like we use express.json() to read the json data from the request body, express needs a middleware to read cookies from incoming requests
THAT MIDDLEWARE IS COOKIE-PARSER

## Cookie-parser
it is an express.js middleware that reads the cookies sent by the browser in the HTTP request and converts them into a javascript object, making them easy to access using req.cookies
--> npm install cookie-parser

// index.js
const cookieParser =  require("cookie-parser")

app.use(cookieParser())

//middleware
const jwt = require("jsonwebtoken)
const auth = (req,res,next) => {
    const token = req.cookies.token
    if(!token){
        return res.status(401).json({
            message : "Token not found"
        })
    }
//verify the token that is coming from the frontend
    try{
        cont decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    }
    catch (err){
        return res.status(403).json({
            message: "INvalid or Expired token"
        })
    }
}

ADVANTAGES OF COOKIE PARSER
--> make cookies easy to access using req.cookies
--> no need to parse cookies manually
--> help reterive jwt tokens stored in cookies
--> makes authentication easier in express application
--> keeps the code clean and simple


## ACCESS TOKEN 
it is an short lived security token issued after successful  authentication that allows user to access protected resources for a limited period

key characteristics:
--> issued after successful login
--> valid for a short duration
--> used to access protected apis and routes
--> contains user information (payload)
--> expires automatically

WITHOUT AN ACCESS TOKEN:
--> the user need to log in before every request
--> the server would need to verify the user's emaila nd password repeatdly
--> this would make the application slow and inconvenient

WITH ACCESS TOKEN
--> the user logins in only once
--> the server issues an access token
--> the token is sent with each request
--> the server verifies the token instead of checking the password again

app.post("/login", async (req,res) =>{
           const {email,password} = req.body
           cont user = await UserSchema.findOne({email})
               //CREATE JWT
               const token = jwt.sign(
                {
                    email = user.email, ----__
                    role = user.role    ----
                },
                process.env.SECRET_KEY,
                {
                    expiresIn: "1h
                }
               )

               //STORE JWT IN COOKIE
               res.cookie("token",token)
               res.status(200).json({
                message: "Login Successful"
               })
           
           })
ACCESS TOKEN FLOW :

user login --> authentication successful --> server creates access token --> access token sent to browser --> browsers sends token with every request --> server verifies token --> access granted

ADVANTAGE :
1. short validity minimizes damage if the token is stolen
2. improves application security
3. reduces repeated login requests
4. fast verification without checking the database at every request

LIMITATIONS:
1. expires after a short time
2. cannot be used ocne expired
3. if compromised before expiry, it may be misused
4. requires a refresh token for seamless user experience 

IF THE ACCCESS TOKEN EXPIRES:
--> the server rejects the request
--> protected routes cannot be accessed
--> a new access token is required

THIS IS WHERE REFRESH TOKEN COMES INTO THE PICTURE

## REFRESH TOKEN 
refresh token is a long-lived security token used to obtain a access token after the current access token expires, without requiring the user to log in

KEY CHARACTERISTICS
--> issued during login along with access token
--> valid for much longer period
--> used only to generate new access token
--> not used to access protected apis directly
--> helps user stay logged in
--> usually stored in http only cookie

app.post("/login", async (req,res) =>{
           const {email,password} = req.body
           cont user = await UserSchema.findOne({email})
               //CREATE JWT
               const refreshToken = jwt.sign(
                {
                    email = user.email, ----__
                    role = user.role    ----
                },
                process.env.SECRET_KEY,
                {
                    expiresIn: "7d"
                }
               )

               //STORE JWT IN COOKIE
               res.cookie("refreshToken",refreshToken,{
                             httpOnly: true
               })
               
           
           })
//1 baar ppt35 pg 19 dekh lena 

IF THE REFEESH TOKEN ALSO EXPIRES
the user must:
1.login agin
2.receive new access token
3.receive new refresh token

ADVANTAGES:
-> improve user experience
-> reduces repeated logins
-> keeps access token short-lived for better secuirty
-> automatically renews user sessions
-> commonly used in modern web applications

LIMITATIONS:
--> must be prtotected carefully becoz it lives longer if compromised, it cna be used to obtain new access token until it expires or revoked
--> should not be exposed to client-side jaavscript


## PROTECTED ROUTES
it is a route or API endpoint that can only be accessed by authenticated users with valid access token

KEY CHARACTERISTICS:
--> accessible to only auhtneticated users
--> require a vlaid access token
--> the server verifies the token before processing the request
--> prevents unauthorized users from accessing sensitive data

WITHOUT PROTECTED ROUTES:
--> anyone cna access sneitive information
--> user data is nto secure
--> anyone can modify or delete data

WITH ORITECTED ROUTES : uppr vale points se khud bna lo bhaiiii

PROTECTED ROUTES                   WHO CAN ACCESS
/profile, /dashboard, /orders       logged-in users

/marks                            teacher/student(based on roles)

/admin                            Admin only

             user requests protected routes
                    |
                browser sends access token
                     |
                server receives request
                      |
                verifies access token
                       |
                yes--- valid ---- no
                 |                 |
            access granted       401 unauthorized

////middleware auth.js naam ka ....copy krlo vo uppr vala code hi 
const jwt = require("jsonwebtoken)
const auth = (req,res,next) => {
    const token = req.cookies.token
    if(!token){
        return res.status(401).json({
            message : "Token not found"
        })
    }
//verify the token that is coming from the frontend
    try{
        cont decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    }
    catch (err){
        return res.status(403).json({
            message: "INvalid or Expired token"
        })
    }
}

abh bss routes mi jaak us route k aaghe auth likh do
eg:
app.get("/profile", auth, (req,res) => {
    res.json({
        message: "welcome",
        user: req.user
    })
})


## ROLE BASED ACCESS CONTROL
it is an authorization mechnaism that grants or restricts access to resources based on a user's assigned role with in the system

--> based on user roles
--> applied after authnetication
--> contorl what users can do
--> improves security
--> easy to manage permissions
--> common in enterprise application
--> reduce accidental misuse

## EVENT EMITTER
it is a built-in node.js class that enables objects to emit named events and allows other parts of the application to listen for and respond to the events

WITH EVENTEMITTER: 
components communicate through events
one event can trigger multiple actions
code become modular and resuable

METHOD                     PURPOSE
on()                    register a listner(publish)
emit()                  trigger an event
once()                  listen only once
off()                   remove a listner
removeAllListners()     remove all listners for an event

//eventEmitters.js
const EVentEmitter = require("events)

//create an event
const event = new EventEmitter()

//publish an event
count = 0
event.on("apicount", () =>{
    count ++
    console.log("api count", count)
})
 // ab ess apicount ko trigger kro signup vaale fxn mi jaak usercontrollers k andr phele require krlenge phir signup vale fxn k andr type   
 event.emit("apicount")
//to remove the lsitner
event.off("apicount,()=>{
    console.log("listner removed")
})