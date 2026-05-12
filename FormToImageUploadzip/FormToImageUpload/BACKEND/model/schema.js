const mongo = require("mongoose");

const mySchema = new mongo.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
});

const mymodel=mongo.model("formuser",mySchema)
module.exports=mymodel