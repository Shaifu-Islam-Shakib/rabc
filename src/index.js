import http from 'http';
import app from './app.js'
import {connectDB} from './server.js';
const server = http.createServer(app);
connectDB().then(() =>{
const port = process.env.PORT || 5001
server.listen(port, () => {
  console.log(`server running in port: ${port}`);
});
}).catch((e)=>{
  console.log(e.message);
  process.exit(1);
});
