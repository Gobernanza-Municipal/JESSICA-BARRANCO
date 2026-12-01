import { Router } from 'express';
import { contactRateLimiter } from '../../core/middlewares/rateLimit.middleware.js';
import { registrarContactoController } from './contacto.controller.js';

export const contactoRouter = Router();
contactoRouter.post('/', contactRateLimiter, registrarContactoController);
