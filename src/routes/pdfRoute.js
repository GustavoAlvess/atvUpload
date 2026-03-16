import express from 'express';
import * as controller from '../controllers/pdfController.js';
import {upload} from '../utils/pdfHelper.js'

const router = express.Router();

router.post('/:id/foto', upload.single('foto'), controller.uploadFoto);
router.get(':id/foto', controller.verFoto);


export default router;
