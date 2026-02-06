import mongoose from "mongoose";

const connecDb = async() => {
    try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("COnnection SUccessful");
    
    }catch(err){
        console.log(err.message);
        
    }
}

export default connecDb