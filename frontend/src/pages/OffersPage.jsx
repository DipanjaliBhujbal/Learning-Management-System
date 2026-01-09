import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { coursesAPI } from '../services/api';
import CourseCard from '../components/CourseCard';
import { 
  Gift, 
  Clock, 
  Tag, 
  Star, 
  TrendingUp,
  Zap,
  Award,
  CheckCircle,
  Calendar,
  Percent,
  Crown,
  Sparkles
} from 'lucide-react';
import toast from 'react-hot-toast';

const OffersPage = () => {
  const [offers, setOffers] = useState([]);
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState({});

  // Mock offers data (in real app, this would come from API)
  const mockOffers = [
    {
      id: 1,
      title: 'Flash Sale - 50% OFF',
      description: 'Get 50% off on all Web Development courses',
      discount: 50,
      type: 'percentage',
      category: 'programming',
      validUntil: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours from now
      code: 'FLASH50',
      isActive: true,
      coursesCount: 25
    },
    {
      id: 2,
      title: 'Free Weekend Access',
      description: 'Access any premium course for free this weekend',
      discount: 100,
      type: 'free',
      category: 'all',
      validUntil: new Date(Date.now() + 48 * 60 * 60 * 1000), // 48 hours from now
      code: 'WEEKEND',
      isActive: true,
      coursesCount: 100
    },
    {
      id: 3,
      title: 'Student Special - 30% OFF',
      description: 'Special discount for students on all courses',
      discount: 30,
      type: 'percentage',
      category: 'all',
      validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      code: 'STUDENT30',
      isActive: true,
      coursesCount: 150
    },
    {
      id: 4,
      title: 'Premium Membership Deal',
      description: 'Get 3 months premium for the price of 1',
      discount: 67,
      type: 'membership',
      category: 'premium',
      validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      code: 'PREMIUM67',
      isActive: true,
      coursesCount: 0
    }
  ];

  useEffect(() => {
    fetchOffersData();
    const timer = setInterval(updateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchOffersData = async () => {
    try {
      setLoading(true);
      
      // Fetch featured courses for offers
      const response = await coursesAPI.getAllCourses({ 
        published: true, 
        limit: 6,
        featured: true 
      });
      setFeaturedCourses(response.data.courses || []);
      
      // In real app, fetch offers from API
      setOffers(mockOffers);
    } catch (error) {
      toast.error('Failed to load offers');
      console.error('Error fetching offers:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateTimeLeft = () => {
    const newTimeLeft = {};
    offers.forEach(offer => {
      if (offer.isActive && offer.validUntil) {
        const now = new Date();
        const timeDiff = offer.validUntil - now;
        
        if (timeDiff > 0) {
          const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
          
          newTimeLeft[offer.id] = { days, hours, minutes, seconds };
        } else {
          newTimeLeft[offer.id] = { expired: true };
        }
      }
    });
    setTimeLeft(newTimeLeft);
  };

  const formatTimeLeft = (offerId) => {
    const time = timeLeft[offerId];
    if (!time) return 'Loading...';
    if (time.expired) return 'Expired';
    
    const { days, hours, minutes, seconds } = time;
    const parts = [];
    
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    if (seconds > 0) parts.push(`${seconds}s`);
    
    return parts.join(' ') || 'Expired';
  };

  const copyOfferCode = (code) => {
    navigator.clipboard.writeText(code);
    toast.success(`Code ${code} copied to clipboard!`);
  };

  const getOfferIcon = (type) => {
    switch (type) {
      case 'percentage':
        return <Percent className="h-6 w-6" />;
      case 'free':
        return <Gift className="h-6 w-6" />;
      case 'membership':
        return <Crown className="h-6 w-6" />;
      default:
        return <Tag className="h-6 w-6" />;
    }
  };

  const getOfferColor = (type) => {
    switch (type) {
      case 'percentage':
        return 'bg-red-500';
      case 'free':
        return 'bg-green-500';
      case 'membership':
        return 'bg-purple-500';
      default:
        return 'bg-blue-500';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 rounded-full p-4">
                <Gift className="h-12 w-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Special Offers & Deals
            </h1>
            <p className="text-xl text-red-100 max-w-2xl mx-auto">
              Save big on premium courses with our limited-time offers
            </p>
          </div>
        </div>
      </section>

      {/* Active Offers */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Active Offers</h2>
            <p className="text-lg text-gray-600">
              Don't miss out on these amazing deals!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {offers.filter(offer => offer.isActive).map((offer) => (
              <div key={offer.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className={`${getOfferColor(offer.type)} text-white p-6`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center">
                      <div className="bg-white/20 rounded-lg p-3 mr-4">
                        {getOfferIcon(offer.type)}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-1">{offer.title}</h3>
                        <p className="text-red-100">{offer.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold">
                        {offer.type === 'free' ? 'FREE' : `${offer.discount}% OFF`}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-4 w-4 mr-2" />
                      <span className="text-sm">
                        {timeLeft[offer.id]?.expired ? 'Expired' : `Ends in: ${formatTimeLeft(offer.id)}`}
                      </span>
                    </div>
                    {offer.coursesCount > 0 && (
                      <div className="text-sm text-gray-600">
                        {offer.coursesCount} courses
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Tag className="h-4 w-4 text-gray-400 mr-2" />
                      <code className="bg-gray-100 px-3 py-1 rounded text-sm font-mono">
                        {offer.code}
                      </code>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => copyOfferCode(offer.code)}
                        className="btn btn-outline btn-sm"
                      >
                        Copy Code
                      </button>
                      <Link
                        to="/courses"
                        className="btn btn-primary btn-sm"
                      >
                        Shop Now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses with Offers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Deals</h2>
            <p className="text-lg text-gray-600">
              Popular courses with special discounts
            </p>
          </div>

          {featuredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCourses.map((course) => (
                <div key={course._id} className="relative">
                  {/* Offer Badge */}
                  <div className="absolute -top-2 -right-2 z-10">
                    <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center">
                      <Sparkles className="h-4 w-4 mr-1" />
                      30% OFF
                    </div>
                  </div>
                  
                  <CourseCard
                    course={course}
                    enrolled={false}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Gift className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No featured deals</h3>
              <p className="mt-1 text-sm text-gray-500">Check back later for new offers!</p>
            </div>
          )}
        </div>
      </section>

      {/* Premium Membership Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 rounded-full p-4">
              <Crown className="h-12 w-12" />
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-4">Go Premium</h2>
          <p className="text-xl text-purple-100 mb-8">
            Unlock all courses, exclusive content, and special member benefits
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="bg-white/10 rounded-lg p-6">
              <CheckCircle className="h-8 w-8 mb-3" />
              <h3 className="font-semibold mb-2">All Courses Access</h3>
              <p className="text-purple-100 text-sm">Unlimited access to 1000+ courses</p>
            </div>
            <div className="bg-white/10 rounded-lg p-6">
              <Award className="h-8 w-8 mb-3" />
              <h3 className="font-semibold mb-2">Certificates</h3>
              <p className="text-purple-100 text-sm">Verified certificates for all completed courses</p>
            </div>
            <div className="bg-white/10 rounded-lg p-6">
              <Zap className="h-8 w-8 mb-3" />
              <h3 className="font-semibold mb-2">Priority Support</h3>
              <p className="text-purple-100 text-sm">Get help from our expert team 24/7</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="btn bg-white text-purple-700 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
            >
              Start Free Trial
            </Link>
            <button className="btn border-2 border-white text-white hover:bg-white hover:text-purple-700 px-8 py-3 text-lg font-semibold">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How to Use Offers</h2>
            <p className="text-lg text-gray-600">
              Simple steps to save on your learning journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-lg font-bold text-primary-600">1</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Find Offer</h3>
              <p className="text-gray-600 text-sm">Browse our active promotions and deals</p>
            </div>
            
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-lg font-bold text-primary-600">2</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Copy Code</h3>
              <p className="text-gray-600 text-sm">Click to copy the discount code</p>
            </div>
            
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-lg font-bold text-primary-600">3</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Apply at Checkout</h3>
              <p className="text-gray-600 text-sm">Enter the code during enrollment</p>
            </div>
            
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-lg font-bold text-primary-600">4</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Start Learning</h3>
              <p className="text-gray-600 text-sm">Enjoy your discounted course access</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OffersPage;
