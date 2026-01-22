import mongoose from 'mongoose';
const connectDB = async () => {
  try {
    let databaseStr = process.env.DATABASE_STR;
    databaseStr = databaseStr.replace('<db_password>', process.env.DATABASE_PASSWORD);
    databaseStr = `${databaseStr}/${process.env.DATABASE_NAME}?${process.env.DATABASE_QUERY_STR}`;
  

    await mongoose.connect(databaseStr);
    console.log('database connected');
  } catch (e) {
    console.log(e.message);
    process.exit(1);
  }
};
export { connectDB };