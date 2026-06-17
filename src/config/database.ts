import mongoose from 'mongoose';

export const connectDB = (URI: string) => {
    
    mongoose.connect(URI)
    .then(() => {
        console.log("Database Successfully connected");
    }).catch((err) => {
        console.error(`Error: ${err}`);
    });

}