import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import notFound from './src/middleware/notFound.js';
import globalErrorHandelar from './src/middleware/globalErrorHandelar.js';
import { AuthRouter } from './src/module/auth/auth.route.js';
import { HeroRouter } from './src/module/hero/hero.route.js';
import { TechServiceRouter } from './src/module/tecService/tecService.route.js';
import { ProductRouter } from './src/module/product/product.route.js';
import { ProductInfoRouter } from './src/module/productInformation/productInformation.route.js';
import { OurStoryRouter } from './src/module/story/story.route.js';
import { MissionVissionRouter } from './src/module/mission-vission/mission.route.js';
import { BlogRouter } from './src/module/blog/blog.route.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// root route
app.get('/', (req, res) => {
  res.json({ success: true, message: 'port-folio backend is running!' });
});

// auth route
app.use('/api/v1/user', AuthRouter);
app.use('/api/v1/hero',HeroRouter);
app.use('/api/v1/tec-service',TechServiceRouter);
app.use('/api/v1/category',ProductRouter);
app.use('/api/v1/subcategory',ProductInfoRouter);
app.use('/api/v1/story',OurStoryRouter);
app.use('/api/v1/mission-vission',MissionVissionRouter);
app.use('/api/v1/blog',BlogRouter);

// error handlers
app.use(notFound);
app.use(globalErrorHandelar);

export default app;
