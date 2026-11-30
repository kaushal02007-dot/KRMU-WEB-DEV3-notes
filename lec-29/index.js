require("dotenv").config()
const express = require("express")

const db = require("./config/db")  //require krne k baaad call the fucntion by db()
const app = express()
const cookieParser = require("cookie-parser")
app.use(express.json()) //json data ko parse kra ne k leye

//token ko parse kra ni ke leye
app.use(cookieParser())
//ab duabra se uss request p jaak send krdena...respose mi access granted aajaega 


db() //fxn ko call kr leya 
const noteRoutes =require("./routes/noteRoutes")
const userRoutes = require("./routes/userRoutes")


app.use ("/api", noteRoutes)    

//_________________________________________-
app.use("/user", userRoutes)  //ab ham user se related routes ko handle krenge ...user ko create delete etc but not in the arraay we will do all this in the database
//_________________________________abh routes k andr new file ban lo userRoutes.js


app.use(express.json()) 
app.listen(process.env.PORT,()=>{
    console.log(`server is running on port ${process.env.PORT}`)
});


