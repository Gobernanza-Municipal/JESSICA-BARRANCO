import { Router } from 'express';
import { getPortalDataController } from './portal.controller.js';

export const portalRouter = Router();
portalRouter.get('/', getPortalDataController);
