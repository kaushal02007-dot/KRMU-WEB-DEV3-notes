//CREATING SCHEMA

const mongoose = require("mongoose")
const user = new mongoose.Schema({
   
    name:{
        type:String,
        required:true // ess se mandatory ho gya ki bhai name vaali field toh bhrni hi h
    },
    email:{
           type:String,
           required: true,
           unique:true  //ess se kinhi b 2 yuser ki email same nhi ho skti saare users ki email unique rhegi
    },

    course:{
        type:String,
        required: true,
        enum: ["BCA", "BTECH", "BSC"]  //enk alwa koi or vlaue send nhi kr skte hn course vaali field k leye
    },

    password:{
            type: String,
            required:true,
            minlength:6,  //password 6 charcaters se km nhi ho skta 
            //maxlength:10  //ye ki length 10 se jda nhi ho ksti
    },
    age:{
        type: Number,
        required:true,
        max:60,  //value ko compare krega ki ess value se km nhi ho skta
        min:18

        //we can make custom validator: bahuuut km use kr te hn
        // validate:{
        //     validator: function(value){
        //         return value >=18
        //     },
        //     message: "Student Age should be greater then 18"
        // }


    }   // ab agr age nhi likha toh it will show age is required

    //another validator :
    //enum: eske leye we r creating another field COURSE

})

//collection(model) create kr rhye hn  "user" name se kiya h create(ist argument ...naam k peche s lga deta h toh vo users bn jaaega)  mongoose.model se ham collectio create kr rhye hn
const userSchema = mongoose.model("user", user)   //ye uppr vala user k basis pr ham schema create kr rhye hn toh 2nd argumenth vo uppr vale variabel ka naam>... "user"
module.exports = userSchema

//now go to index.js