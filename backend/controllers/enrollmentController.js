const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const { asyncHandler } = require('../middleware/errorHandler');

const enrollInCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const userId = req.user._id;

  const course = await Course.findById(courseId);
  if (!course) {
    return res.status(404).json({
      success: false,
      message: 'Course not found'
    });
  }

  if (!course.isPublished) {
    return res.status(400).json({
      success: false,
      message: 'Cannot enroll in an unpublished course'
    });
  }

  const existingEnrollment = await Enrollment.findOne({ userId, courseId });
  if (existingEnrollment) {
    return res.status(400).json({
      success: false,
      message: 'Already enrolled in this course'
    });
  }

  if (course.instructorId.equals(userId)) {
    return res.status(400).json({
      success: false,
      message: 'Cannot enroll in your own course'
    });
  }

  const enrollment = await Enrollment.create({
    userId,
    courseId
  });

  course.enrolledStudents.push(userId);
  await course.save();

  await enrollment.populate([
    { path: 'userId', select: 'name email' },
    { path: 'courseId', select: 'title description instructorId' }
  ]);

  res.status(201).json({
    success: true,
    data: enrollment
  });
});

const getMyEnrollments = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = { userId: req.user._id };

  if (req.query.status) {
    filter.status = req.query.status;
  }

  const enrollments = await Enrollment.find(filter)
    .populate('courseId', 'title description thumbnail instructorId duration level')
    .populate('courseId.instructorId', 'name email')
    .populate('currentLesson', 'title order')
    .sort({ enrolledAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Enrollment.countDocuments(filter);

  res.status(200).json({
    success: true,
    data: enrollments,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  });
});

const getEnrollmentById = asyncHandler(async (req, res) => {
  const enrollment = await Enrollment.findById(req.params.id)
    .populate('userId', 'name email')
    .populate('courseId', 'title description instructorId')
    .populate('courseId.instructorId', 'name email')
    .populate('completedLessons', 'title order duration')
    .populate('currentLesson', 'title order');

  if (!enrollment) {
    return res.status(404).json({
      success: false,
      message: 'Enrollment not found'
    });
  }

  if (req.user.role !== 'admin' && !enrollment.userId.equals(req.user._id)) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to view this enrollment'
    });
  }

  res.status(200).json({
    success: true,
    data: enrollment
  });
});

const updateProgress = asyncHandler(async (req, res) => {
  const { lessonId, completed } = req.body;

  const enrollment = await Enrollment.findById(req.params.id);
  if (!enrollment) {
    return res.status(404).json({
      success: false,
      message: 'Enrollment not found'
    });
  }

  if (!enrollment.userId.equals(req.user._id)) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to update this enrollment'
    });
  }

  if (completed) {
    if (!enrollment.completedLessons.includes(lessonId)) {
      enrollment.completedLessons.push(lessonId);
    }
  } else {
    enrollment.completedLessons = enrollment.completedLessons.filter(
      id => !id.equals(lessonId)
    );
  }

  const course = await Course.findById(enrollment.courseId);
  const totalLessons = await require('../models/Lesson').countDocuments({ 
    courseId: enrollment.courseId, 
    isPublished: true 
  });

  enrollment.progress = Math.round((enrollment.completedLessons.length / totalLessons) * 100);

  if (enrollment.progress >= 100) {
    enrollment.status = 'completed';
    enrollment.completedAt = new Date();
  }

  await enrollment.save();

  res.status(200).json({
    success: true,
    data: enrollment
  });
});

const setCurrentLesson = asyncHandler(async (req, res) => {
  const { lessonId } = req.body;

  const enrollment = await Enrollment.findById(req.params.id);
  if (!enrollment) {
    return res.status(404).json({
      success: false,
      message: 'Enrollment not found'
    });
  }

  if (!enrollment.userId.equals(req.user._id)) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to update this enrollment'
    });
  }

  enrollment.currentLesson = lessonId;
  await enrollment.save();

  await enrollment.populate('currentLesson', 'title order');

  res.status(200).json({
    success: true,
    data: enrollment
  });
});

const unenrollFromCourse = asyncHandler(async (req, res) => {
  const enrollment = await Enrollment.findById(req.params.id);
  if (!enrollment) {
    return res.status(404).json({
      success: false,
      message: 'Enrollment not found'
    });
  }

  if (!enrollment.userId.equals(req.user._id)) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to unenroll from this course'
    });
  }

  await Enrollment.findByIdAndDelete(req.params.id);

  await Course.findByIdAndUpdate(
    enrollment.courseId,
    { $pull: { enrolledStudents: enrollment.userId } }
  );

  res.status(200).json({
    success: true,
    message: 'Unenrolled successfully'
  });
});

const getCourseEnrollments = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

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
      message: 'Not authorized to view enrollments for this course'
    });
  }

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = { courseId };

  if (req.query.status) {
    filter.status = req.query.status;
  }

  const enrollments = await Enrollment.find(filter)
    .populate('userId', 'name email')
    .populate('currentLesson', 'title')
    .sort({ enrolledAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Enrollment.countDocuments(filter);

  res.status(200).json({
    success: true,
    data: enrollments,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  });
});

const getEnrollmentStats = asyncHandler(async (req, res) => {
  const totalEnrollments = await Enrollment.countDocuments();
  const activeEnrollments = await Enrollment.countDocuments({ status: 'active' });
  const completedEnrollments = await Enrollment.countDocuments({ status: 'completed' });

  const recentEnrollments = await Enrollment.find()
    .populate('courseId', 'title')
    .populate('userId', 'name')
    .sort({ enrolledAt: -1 })
    .limit(5);

  res.status(200).json({
    success: true,
    data: {
      totalEnrollments,
      activeEnrollments,
      completedEnrollments,
      droppedEnrollments: totalEnrollments - activeEnrollments - completedEnrollments,
      recentEnrollments
    }
  });
});

module.exports = {
  enrollInCourse,
  getMyEnrollments,
  getEnrollmentById,
  updateProgress,
  setCurrentLesson,
  unenrollFromCourse,
  getCourseEnrollments,
  getEnrollmentStats
};
