import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { log } from 'console';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
dotenv.config({ path: path.join(__dirname, '.env') });

const PORT=process.env.PORT;
console.log(PORT);

app.use(cors());


app.listen(PORT,()=>{
    console.log(`Server is running on PORT ${PORT}`);
})