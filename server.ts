import express,{Request, Response} from 'express';
import routes from './src/routes/authRoutes';
import { connectDB } from './src/config/database';
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 2000;



app.use(express.json());
app.use(routes);
app.get('/', (req:Request, res:Response) => {
    console.log('START');
});

const start = async() => {
    try {
        await connectDB(process.env.MONGO_URI);
        app.listen(PORT, () => {
            console.log(`Server is running at port ${PORT}...`)
        });

    } catch (err) {
        console.error(err);
    }
}

start();