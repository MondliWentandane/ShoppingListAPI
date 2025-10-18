import express from 'express'
import itemsRouter from  './routes/items'
import { errorHandler, notFoundHandler } from './middleware/errorHandler'

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use('/items', itemsRouter);  

app.get('/health', (req, res) =>{
    res.json({
        success: true,
        message: 'Shopping List API is running',
        timestamp: new Date().toISOString()
    });
});

app.use(notFoundHandler);  
app.use(errorHandler);

export default app;