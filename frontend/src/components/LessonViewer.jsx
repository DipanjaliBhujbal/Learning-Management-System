import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Download,
  FileText,
  Video,
  Clock,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  Loader2,
  BookOpen
} from 'lucide-react';
import { lessonsAPI, enrollmentsAPI, coursesAPI } from '../services/api';
import toast from 'react-hot-toast';

const LessonViewer = () => {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [lesson, setLesson] = useState(null);
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isCompleting, setIsCompleting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [enrollment, setEnrollment] = useState(null);

  useEffect(() => {
    fetchLessonData();
  }, [courseId, lessonId]);

  const fetchLessonData = async () => {
    try {
      setLoading(true);
      
      // Fetch lesson details
      const lessonRes = await lessonsAPI.getLessonById(lessonId);
      const lessonData = lessonRes.data.lesson;
      setLesson(lessonData);
      
      // Fetch all lessons for navigation
      const lessonsRes = await lessonsAPI.getLessonsByCourse(courseId);
      const allLessons = lessonsRes.data.lessons || [];
      setLessons(allLessons);
      
      // Fetch course details
      const courseRes = await coursesAPI.getCourseById(courseId);
      setCourse(courseRes.data.course);
      
      // Fetch enrollment to check progress
      try {
        const enrollmentRes = await enrollmentsAPI.getMyEnrollments();
        const userEnrollment = enrollmentRes.data.enrollments?.find(
          e => e.courseId._id === courseId
        );
        setEnrollment(userEnrollment);
        
        // Check if current lesson is completed
        if (userEnrollment?.completedLessons?.includes(lessonId)) {
          setIsCompleted(true);
        }
      } catch (error) {
        console.log('No enrollment found');
      }
    } catch (error) {
      toast.error('Failed to load lesson');
      console.error('Error fetching lesson data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVideoTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleVideoLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleSeek = (e) => {
    const newTime = (e.target.value / 100) * duration;
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const changePlaybackSpeed = () => {
    const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
    const currentIndex = speeds.indexOf(playbackSpeed);
    const nextSpeed = speeds[(currentIndex + 1) % speeds.length];
    setPlaybackSpeed(nextSpeed);
    if (videoRef.current) {
      videoRef.current.playbackRate = nextSpeed;
    }
  };

  const markLessonComplete = async () => {
    try {
      setIsCompleting(true);
      await enrollmentsAPI.updateProgress(enrollment._id, { lessonId });
      setIsCompleted(true);
      toast.success('Lesson marked as complete!');
      
      // Auto-navigate to next lesson after 2 seconds
      setTimeout(() => {
        navigateToNextLesson();
      }, 2000);
    } catch (error) {
      toast.error('Failed to mark lesson as complete');
    } finally {
      setIsCompleting(false);
    }
  };

  const navigateToNextLesson = () => {
    const currentIndex = lessons.findIndex(l => l._id === lessonId);
    if (currentIndex < lessons.length - 1) {
      const nextLesson = lessons[currentIndex + 1];
      navigate(`/courses/${courseId}/learn/${nextLesson._id}`);
    } else {
      // Course completed
      navigate(`/courses/${courseId}`);
      toast.success('Congratulations! You completed the course! 🎉');
    }
  };

  const navigateToPreviousLesson = () => {
    const currentIndex = lessons.findIndex(l => l._id === lessonId);
    if (currentIndex > 0) {
      const prevLesson = lessons[currentIndex - 1];
      navigate(`/courses/${courseId}/learn/${prevLesson._id}`);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const downloadResource = (resourceUrl, fileName) => {
    const link = document.createElement('a');
    link.href = resourceUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const currentLessonIndex = lessons.findIndex(l => l._id === lessonId);
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading lesson...</p>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Lesson Not Found</h2>
          <p className="text-gray-600 mb-4">The lesson you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate(`/courses/${courseId}`)}
            className="btn btn-primary"
          >
            Back to Course
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => navigate(`/courses/${courseId}`)}
                className="mr-4 p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">{lesson.title}</h1>
                <p className="text-sm text-gray-600">{course?.title}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">
                Lesson {currentLessonIndex + 1} of {lessons.length}
              </span>
              {isCompleted && (
                <div className="flex items-center text-green-600">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  <span className="text-sm">Completed</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Video Player */}
            {lesson.videoUrl && (
              <div className="bg-black rounded-lg overflow-hidden mb-6">
                <div className="relative">
                  <video
                    ref={videoRef}
                    className="w-full aspect-video"
                    onTimeUpdate={handleVideoTimeUpdate}
                    onLoadedMetadata={handleVideoLoadedMetadata}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                  >
                    <source src={lesson.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  
                  {/* Video Controls Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    {/* Progress Bar */}
                    <div className="mb-3">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={progress}
                        onChange={handleSeek}
                        className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-xs text-white mt-1">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                      </div>
                    </div>
                    
                    {/* Control Buttons */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <button
                          onClick={togglePlayPause}
                          className="text-white hover:text-gray-300"
                        >
                          {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                        </button>
                        
                        <button
                          onClick={toggleMute}
                          className="text-white hover:text-gray-300"
                        >
                          {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                        </button>
                        
                        <button
                          onClick={changePlaybackSpeed}
                          className="text-white hover:text-gray-300 text-sm"
                        >
                          {playbackSpeed}x
                        </button>
                      </div>
                      
                      <button className="text-white hover:text-gray-300">
                        <Maximize className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Lesson Content */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{lesson.title}</h2>
              
              {lesson.description && (
                <div className="prose max-w-none mb-6">
                  <p className="text-gray-700">{lesson.description}</p>
                </div>
              )}

              {/* Resources */}
              {lesson.resources && lesson.resources.length > 0 && (
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Lesson Resources</h3>
                  <div className="space-y-3">
                    {lesson.resources.map((resource, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center">
                          {resource.type === 'pdf' ? (
                            <FileText className="h-5 w-5 text-red-500 mr-3" />
                          ) : (
                            <Video className="h-5 w-5 text-blue-500 mr-3" />
                          )}
                          <div>
                            <p className="font-medium text-gray-900">{resource.name}</p>
                            <p className="text-sm text-gray-600">{resource.description}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => downloadResource(resource.url, resource.name)}
                          className="btn btn-outline btn-sm"
                        >
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Complete Lesson Button */}
              <div className="border-t pt-6 mt-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    {isCompleted ? (
                      <span className="text-green-600 font-medium">
                        ✓ You have completed this lesson
                      </span>
                    ) : (
                      <span>Mark this lesson as complete to track your progress</span>
                    )}
                  </div>
                  <button
                    onClick={markLessonComplete}
                    disabled={isCompleted || isCompleting}
                    className={`btn ${isCompleted ? 'btn-secondary' : 'btn-primary'} disabled:opacity-50`}
                  >
                    {isCompleting ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Marking...
                      </>
                    ) : isCompleted ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Completed
                      </>
                    ) : (
                      'Mark as Complete'
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Course Progress */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Course Progress</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Overall Progress</span>
                  <span>{enrollment?.progress || 0}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{ width: `${enrollment?.progress || 0}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Lesson List */}
            <div className="bg-white rounded-lg shadow p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Course Lessons</h3>
              <div className="space-y-2">
                {lessons.map((lessonItem, index) => {
                  const isCurrentLesson = lessonItem._id === lessonId;
                  const isLessonCompleted = enrollment?.completedLessons?.includes(lessonItem._id);
                  
                  return (
                    <button
                      key={lessonItem._id}
                      onClick={() => navigate(`/courses/${courseId}/learn/${lessonItem._id}`)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                        isCurrentLesson
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 text-xs ${
                            isLessonCompleted
                              ? 'bg-green-500 text-white'
                              : isCurrentLesson
                              ? 'bg-primary-500 text-white'
                              : 'bg-gray-300 text-gray-600'
                          }`}>
                            {isLessonCompleted ? (
                              <CheckCircle className="h-3 w-3" />
                            ) : (
                              index + 1
                            )}
                          </div>
                          <div className="flex-1">
                            <p className={`text-sm font-medium ${
                              isCurrentLesson ? 'text-primary-900' : 'text-gray-900'
                            }`}>
                              {lessonItem.title}
                            </p>
                            <p className="text-xs text-gray-600">
                              {lessonItem.duration || 'N/A'} • {lessonItem.type || 'Video'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={navigateToPreviousLesson}
            disabled={currentLessonIndex === 0}
            className="btn btn-outline disabled:opacity-50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous Lesson
          </button>
          
          <button
            onClick={navigateToNextLesson}
            disabled={currentLessonIndex === lessons.length - 1}
            className="btn btn-primary disabled:opacity-50"
          >
            Next Lesson
            <ArrowRight className="h-4 w-4 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LessonViewer;
