import express, { Request, Response, Application } from 'express';
import router from './router/index';

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middleware para entender JSON
app.use(express.json());

// Usar las rutas definidas
app.use('/api', router);

// Ruta inicial de prueba
app.get('/', (req: Request, res: Response) => {
    res.status(200).send({
        message: '¡Servidor Express con TypeScript y pnpm funcionando!',
        status: 'OK'
    });
});

// Levantar el servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}`);
});