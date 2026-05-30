import SavedContent from '../models/SavedContent.js';
import CalendarEvent from '../models/CalendarEvent.js';

// ==========================================
// SAVED CONTENT CONTROLLERS (Ideas, Hooks, Scripts)
// ==========================================

// @desc    Save a content item (idea, hook, or script)
// @route   POST /api/content
// @access  Private
export const saveContent = async (req, res) => {
  const { type, content } = req.body;

  if (!type || !content) {
    return res.status(400).json({ message: 'Please specify both a content type and content details' });
  }

  try {
    const savedItem = await SavedContent.create({
      userId: req.user._id,
      type,
      content,
    });
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all saved content items for the current creator
// @route   GET /api/content
// @access  Private
export const getSavedContent = async (req, res) => {
  const { type } = req.query;
  const filter = { userId: req.user._id };
  
  if (type) {
    filter.type = type;
  }

  try {
    const items = await SavedContent.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a saved content item
// @route   DELETE /api/content/:id
// @access  Private
export const deleteSavedContent = async (req, res) => {
  try {
    const item = await SavedContent.findOne({ _id: req.params.id, userId: req.user._id });
    
    if (!item) {
      return res.status(404).json({ message: 'Saved content item not found or unauthorized' });
    }

    await item.deleteOne();
    res.json({ message: 'Content item removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================================
// CALENDAR EVENT CONTROLLERS
// ==========================================

// @desc    Create a new calendar schedule event
// @route   POST /api/calendar
// @access  Private
export const createCalendarEvent = async (req, res) => {
  const { title, platform, date, time, status, type, description } = req.body;

  if (!title || !platform || !date || !time || !type) {
    return res.status(400).json({ message: 'Please specify title, platform, date, time, and type for the event' });
  }

  try {
    const newEvent = await CalendarEvent.create({
      userId: req.user._id,
      title,
      platform,
      date,
      time,
      status: status || 'draft',
      type,
      description,
    });
    res.status(201).json(newEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all calendar events for the current creator
// @route   GET /api/calendar
// @access  Private
export const getCalendarEvents = async (req, res) => {
  try {
    const events = await CalendarEvent.find({ userId: req.user._id }).sort({ date: 1, time: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a calendar event
// @route   DELETE /api/calendar/:id
// @access  Private
export const deleteCalendarEvent = async (req, res) => {
  try {
    const event = await CalendarEvent.findOne({ _id: req.params.id, userId: req.user._id });

    if (!event) {
      return res.status(404).json({ message: 'Calendar event not found or unauthorized' });
    }

    await event.deleteOne();
    res.json({ message: 'Calendar event deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
