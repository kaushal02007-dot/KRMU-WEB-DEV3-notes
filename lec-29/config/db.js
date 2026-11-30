const {mongoose} = require("mongoose")
//require krlo env ko ...km use h toh hr file mi likh do other wise index.js mi sbhse top pr likh do: ess se ab sara env ka content process.env mi aa gya
// require("dotenv").config()
async function MONGODBConnection(){ //async fxn eskey bnaya h kyoki behind the scene chelga sbh kuch then await ka use kiya ki jb tk u=ess async vaale ka result na aajaye next vaali statememts run na kren tb tk
    try{
    await mongoose.connect(process.env.MONGODB_URL)
    console.log("MongoDB Connected")//node js connect hogya mongodb se
    } catch(err){
        console.log(err)
    }
}
module.exports = MONGODBConnection; 
//eske baad go to the main file - index.js thrn import this fucntion there

//after this
//now we have to create schema (fixed structure) kyoki m nhi chaati ki user password mi email bhrde etc etc
//for this in models folder create user.js file