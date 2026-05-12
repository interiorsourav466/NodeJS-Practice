// const FormView = async(req, res) => {
//     try {
//         res.render('form');
//     } catch (err) {

//     }
// }
const MyUser = require('../model/User');
const sendData = async(req, res) => {
    try {
        const result = await MyUser.create(req.body)
        res.json({
            message: result
        })

    } catch (err) {
        res.json({
            message: err.message
        });

    }
}
module.exports = { sendData };