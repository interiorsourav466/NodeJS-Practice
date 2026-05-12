const user = require("../model/schema");

const userSendData = async(req, res) => {
    try {
        const myuser = await user.create(req.body);
        res.json({
            message: "user is created",
            user: myuser,
        });
    } catch (error) {
        res.error({
            message: "not send",
            myerror: error,
        });
    }
}
module.exports = userSendData;