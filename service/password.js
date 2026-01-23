const bcrypt = require("bcryptjs")
const hashPassword = async (password, salt) => {
    return await bcrypt.hash(password, await bcrypt.genSalt(salt))
}
const checkPassword = async (password, hashedPassword) =>{
    if(await bcrypt.compare(password, hashedPassword)){
        return true
    }
    else{
        return false
    }
}


module.exports = {
    hashPassword, checkPassword
}