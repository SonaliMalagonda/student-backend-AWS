const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://sonumalagonda1234_db_user:Sonali%40123@cluster0.gey8slv.mongodb.net/?appName=Cluster0')
        console.log('Database connected !!')
    } catch (error) {
        console.log(error)
        console.log('Failed to connect !!')
    }
}

module.exports = connectDB