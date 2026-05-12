const fs = require("fs");

function logReqRes(filename) {
  return (req, res, next) => {
    fs.appendFile(
      filename,
      `${Date.now()}: ${req.method} ${req.ip} ${req.path}\n`,
      (err, daat) => {
        next();
      },
    );
  }; 
}

module.exports={
    logReqRes
}