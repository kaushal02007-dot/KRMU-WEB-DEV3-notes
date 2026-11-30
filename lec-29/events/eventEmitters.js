const EventEmitter = require("events")
const event = new EventEmitter()

//socket mi jda use hot a h vais eye concept
//publishing event and () k andr j=kuch b likh skte hn predefine d nhi h onclick, keyup.keydown ki trh
let count = 0
event.on("apicount",() =>{
    count++
    console.log("Api Count: ",count)
})
//require tbis in usercontrollers

//now removing : event.off
// event.off("apicount", () =>{
//     console.log("event removed")
// })
module.exports = event