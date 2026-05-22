import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bookRoutes from './books/book.route';
import memberRoutes from './members/member.route';

import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import path from 'path';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/books', bookRoutes);
app.use('/api/members', memberRoutes);

const swaggerPath = path.resolve(__dirname, '../swagger-output.json');
if (fs.existsSync(swaggerPath)) {
    const swaggerDocument = JSON.parse(fs.readFileSync(swaggerPath, 'utf8'));
    app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
}

app.get('/', (req, res) => {
    res.status(200).json({
        status: "Online",
        message: "PT. Eigen Tri Mathema - Backend Assessment API"
    });
});

app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(` Server berjalan di port: ${PORT}`);
    console.log(`=========================================`);
});