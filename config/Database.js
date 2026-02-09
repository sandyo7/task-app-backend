import mongoose from "mongoose";

const ConnectDB = () => {
    mongoose.connect(process.env.DB_URL)
        .then((responce) => {
            console.log(`App is connected to the DB: ${responce.connection.host}`)
        })
        .catch((error) => {
            console.log(error.message)
        })
}

export default ConnectDB