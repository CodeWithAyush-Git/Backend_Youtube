import dotenv from "dotenv";
import connectDB from "./db/index.js";


dotenv.config({
    path: './.env'
});

connectDB()
.then(()=>{
app.listen(process.env.PORT || 8000, () => {
    console.log(`Server started on port ${process.env.PORT}`);
})
})
.catch((error)=>{
  console.log("Mongo DB connection error:", error);
})

















/*
(async ()=>{
      try {
        await mongoose.connect(process.env.MONGODB_URI, {
        dbName: DB_NAME,
      });
      app.on("error", (error) => {
        console.log("Error connecting to MongoDB", error);
      });
      app.listen(process.env.PORT, () => {
        console.log(`Server started on port ${process.env.PORT}`);
      });
      console.log("Connected to MongoDB");
      }catch(error){
        console.log("Error connecting to MongoDB", error);
      }
})()   */