const fs = require("fs");

function logReqRes(filename) {
    return (req, res, next) => {
        fs.appendFileSync(
            filename,
            `\n${Date.now()}: ${req.ip}: ${req.method}: ${req.path}`,
        );
        next();
    }
}

module.exports = {
    logReqRes
}