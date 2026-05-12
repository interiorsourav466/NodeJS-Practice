const mongoose=require("mongoose");
function connectedDb(url){
    return mongoose.connect(url)
}
module.exports=connectedDb