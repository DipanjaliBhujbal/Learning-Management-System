const Lesson = require('../models/Lesson');
const Course = require('../models/Course');
const { asyncHandler } = require('../middleware/errorHandler');

const createLesson = asyncHandler(async (req, res) => {
  const { courseId } = req.body;

  const course = await Course.findById(courseId);
  if (!course) {
    return res.status(404).json({
      success: false,
      message: 'Course not found'
    });
  }

  if (req.user.role !== 'admin' && !course.instructorId.equals(req.user._id)) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to add lessons to this course'
    });
  }

  const lastLesson = await Lesson.findOne({ courseId }).sort('-order');
  const order = lastLesson ? lastLesson.order + 1 : 1;

  const lessonData = {
    ...req.body,
    order
  };

  const lesson = await Lesson.create(lessonData);

  res.status(201).json({
    success: true,
    data: lesson
  });
});

const getLessonsByCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  const course = await Course.findById(courseId);
  if (!course) {
    return res.status(404).json({
      success: false,
      message: 'Course not found'
    });
  }

  const lessons = await Lesson.find({ courseId, isPublished: true })
    .sort({ order: 1 });

  res.status(200).json({
    success: true,
    data: lessons
  });
});

const getAllLessons = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = {};

  if (req.query.courseId) {
    filter.courseId = req.query.courseId;
  }

  if (req.query.contentType) {
    filter.contentType = req.query.contentType;
  }

  if (req.query.isPublished !== undefined) {
    filter.isPublished = req.query.isPublished === 'true';
  }

  const lessons = await Lesson.find(filter)
    .populate('courseId', 'title')
    .sort({ order: 1 })
    .skip(skip)
    .limit(limit);

  const total = await Lesson.countDocuments(filter);

  res.status(200).json({
    success: true,
    data: lessons,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  });
});

const getLessonById = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.id)
    .populate('courseId', 'title instructorId');

  if (!lesson) {
    return res.status(404).json({
      success: false,
      message: 'Lesson not found'
    });
  }

  const course = await Course.findById(lesson.courseId);
  
  if (req.user.role !== 'admin' && 
      !course.instructorId.equals(req.user._id) && 
      !lesson.isPublished) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to view this lesson'
    });
  }

  res.status(200).json({
    success: true,
    data: lesson
  });
});

const updateLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);

  if (!lesson) {
    return res.status(404).json({
      success: false,
      message: 'Lesson not found'
    });
  }

  const course = await Course.findById(lesson.courseId);

  if (req.user.role !== 'admin' && !course.instructorId.equals(req.user._id)) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to update this lesson'
    });
  }

  const updatedLesson = await Lesson.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  ).populate('courseId', 'title');

  res.status(200).json({
    success: true,
    data: updatedLesson
  });
});

const deleteLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);

  if (!lesson) {
    return res.status(404).json({
      success: false,
      message: 'Lesson not found'
    });
  }

  const course = await Course.findById(lesson.courseId);

  if (req.user.role !== 'admin' && !course.instructorId.equals(req.user._id)) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to delete this lesson'
    });
  }

  await Lesson.findByIdAndDelete(req.params.id);

  await Lesson.updateMany(
    { courseId: lesson.courseId, order: { $gt: lesson.order } },
    { $inc: { order: -1 } }
  );

  res.status(200).json({
    success: true,
    message: 'Lesson deleted successfully'
  });
});

const reorderLessons = asyncHandler(async (req, res) => {
  const { courseId, lessons } = req.body;

  const course = await Course.findById(courseId);
  if (!course) {
    return res.status(404).json({
      success: false,
      message: 'Course not found'
    });
  }

  if (req.user.role !== 'admin' && !course.instructorId.equals(req.user._id)) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to reorder lessons in this course'
    });
  }

  const updatePromises = lessons.map(({ lessonId, order }) =>
    Lesson.findByIdAndUpdate(lessonId, { order })
  );

  await Promise.all(updatePromises);

  res.status(200).json({
    success: true,
    message: 'Lessons reordered successfully'
  });
});

const toggleLessonStatus = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);

  if (!lesson) {
    return res.status(404).json({
      success: false,
      message: 'Lesson not found'
    });
  }

  const course = await Course.findById(lesson.courseId);

  if (req.user.role !== 'admin' && !course.instructorId.equals(req.user._id)) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to change status of this lesson'
    });
  }

  lesson.isPublished = !lesson.isPublished;
  await lesson.save();

  res.status(200).json({
    success: true,
    data: lesson
  });
});

module.exports = {
  createLesson,
  getLessonsByCourse,
  getAllLessons,
  getLessonById,
  updateLesson,
  deleteLesson,
  reorderLessons,
  toggleLessonStatus
};
