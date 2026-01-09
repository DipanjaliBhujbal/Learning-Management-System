const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Authentication required.'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Insufficient permissions.'
      });
    }

    next();
  };
};

const checkOwnership = (resourceType) => {
  return async (req, res, next) => {
    try {
      const resourceId = req.params.id;
      const userId = req.user._id;

      let resource;
      
      switch (resourceType) {
        case 'course':
          const Course = require('../models/Course');
          resource = await Course.findById(resourceId);
          if (!resource) {
            return res.status(404).json({
              success: false,
              message: 'Course not found.'
            });
          }
          
          if (req.user.role !== 'admin' && 
              !resource.instructorId.equals(userId)) {
            return res.status(403).json({
              success: false,
              message: 'Access denied. You can only modify your own courses.'
            });
          }
          break;
          
        case 'enrollment':
          const Enrollment = require('../models/Enrollment');
          resource = await Enrollment.findById(resourceId);
          if (!resource) {
            return res.status(404).json({
              success: false,
              message: 'Enrollment not found.'
            });
          }
          
          if (req.user.role !== 'admin' && 
              !resource.userId.equals(userId)) {
            return res.status(403).json({
              success: false,
              message: 'Access denied. You can only access your own enrollments.'
            });
          }
          break;
          
        default:
          return res.status(400).json({
            success: false,
            message: 'Invalid resource type for ownership check.'
          });
      }

      req.resource = resource;
      next();
    } catch (error) {
      console.error('Ownership check error:', error);
      res.status(500).json({
        success: false,
        message: 'Server error during ownership verification.'
      });
    }
  };
};

module.exports = {
  authorize,
  checkOwnership
};
