import express from 'express';
import {
  saveContent,
  getSavedContent,
  deleteSavedContent,
  createCalendarEvent,
  getCalendarEvents,
  deleteCalendarEvent,
} from '../controllers/contentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protect all routes under this router
router.use(protect);

// Saved Content routes
router.route('/content')
  .post(saveContent)
  .get(getSavedContent);

router.route('/content/:id')
  .delete(deleteSavedContent);

// Calendar routes
router.route('/calendar')
  .post(createCalendarEvent)
  .get(getCalendarEvents);

router.route('/calendar/:id')
  .delete(deleteCalendarEvent);

export default router;
