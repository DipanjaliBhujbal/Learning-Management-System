import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Users, 
  Award, 
  Target,
  CheckCircle,
  Globe,
  Heart,
  Lightbulb,
  TrendingUp,
  Shield,
  Clock,
  Star,
  ArrowRight
} from 'lucide-react';

const AboutPage = () => {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: '/team/sarah.jpg',
      bio: 'Passionate educator with 15+ years of experience in EdTech',
      expertise: ['Leadership', 'Education Strategy', 'Product Vision']
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      image: '/team/michael.jpg',
      bio: 'Full-stack developer specializing in scalable learning platforms',
      expertise: ['Architecture', 'Cloud Computing', 'AI Integration']
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Content',
      image: '/team/emily.jpg',
      bio: 'Curriculum designer focused on practical, job-ready skills',
      expertise: ['Curriculum Design', 'Learning Science', 'Content Strategy']
    },
    {
      name: 'David Kim',
      role: 'Lead Instructor',
      image: '/team/david.jpg',
      bio: 'Industry expert with 10+ years in software development',
      expertise: ['Web Development', 'Mobile Apps', 'DevOps']
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Active Students', icon: Users },
    { number: '500+', label: 'Expert Instructors', icon: BookOpen },
    { number: '1,000+', label: 'Courses Available', icon: Target },
    { number: '95%', label: 'Success Rate', icon: TrendingUp }
  ];

  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We constantly push the boundaries of online learning with cutting-edge technology and teaching methods.'
    },
    {
      icon: Heart,
      title: 'Student-Centric',
      description: 'Every decision we make is focused on providing the best possible learning experience for our students.'
    },
    {
      icon: Shield,
      title: 'Quality',
      description: 'We maintain the highest standards in course content, instruction, and platform reliability.'
    },
    {
      icon: Globe,
      title: 'Accessibility',
      description: 'We believe quality education should be accessible to everyone, everywhere.'
    }
  ];

  const features = [
    {
      icon: CheckCircle,
      title: 'Quality Content',
      description: 'Industry-relevant curriculum designed by experts'
    },
    {
      icon: Clock,
      title: 'Flexible Learning',
      description: 'Learn at your own pace, anytime, anywhere'
    },
    {
      icon: Award,
      title: 'Career-Oriented',
      description: 'Courses designed to help you achieve your career goals'
    },
    {
      icon: Star,
      title: 'Expert Support',
      description: 'Get help from instructors and community members'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About LMS</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto mb-8">
              Empowering learners worldwide with high-quality, accessible education that transforms careers and lives.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/courses"
                className="btn bg-white text-primary-700 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
              >
                Explore Courses
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/register"
                className="btn border-2 border-white text-white hover:bg-white hover:text-primary-700 px-8 py-3 text-lg font-semibold"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-700 mb-6">
                To democratize education by providing world-class learning experiences that are accessible, affordable, and effective for everyone, regardless of their background or location.
              </p>
              <p className="text-gray-600">
                We believe that quality education should not be a privilege but a right. Through innovative technology and expert instruction, we're breaking down barriers to learning and creating opportunities for millions of learners worldwide.
              </p>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h2>
              <p className="text-lg text-gray-700 mb-6">
                To become the world's most trusted and comprehensive online learning platform, empowering individuals and organizations to achieve their full potential through education.
              </p>
              <p className="text-gray-600">
                We envision a future where anyone can learn anything, anywhere, at any time. By combining cutting-edge technology with proven teaching methods, we're creating a new paradigm in education that prepares learners for the challenges and opportunities of tomorrow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-primary-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to providing the best learning experience with features that make a real difference
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The passionate people behind LMS who are dedicated to your success
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <div className="h-20 w-20 rounded-full bg-gray-300 flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-600">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm mb-4">{member.bio}</p>
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Learning Journey?</h2>
          <p className="text-xl mb-8 text-primary-100">
            Join thousands of students who are already advancing their careers with LMS
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/courses"
              className="btn bg-white text-primary-700 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
            >
              Browse Courses
            </Link>
            <Link
              to="/register"
              className="btn border-2 border-white text-white hover:bg-white hover:text-primary-700 px-8 py-3 text-lg font-semibold"
            >
              Sign Up Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
