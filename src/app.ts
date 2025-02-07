import express from 'express';
import router from './routes';
import { FalabellaRoutes } from './presentation/falabella/routes';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api', router);
app.use( '/api/v1/falabella', FalabellaRoutes.routes );

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});