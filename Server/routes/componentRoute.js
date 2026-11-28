import express from 'express'
import isAuth from '../middleware/isAuth.js';
import { generateComponents } from '../controller/AicomponentController.js';
import { getAllComponents, publishComponent, saveComponents } from '../controller/componentController.js';

const componentRouter = express.Router();

componentRouter.post('/generate', isAuth, generateComponents)

componentRouter.post('/save', isAuth, saveComponents)
componentRouter.post('/publish', isAuth, publishComponent)

componentRouter.get('/all-components', isAuth, getAllComponents);

export default componentRouter;