import Link from 'next/link'
import { Briefcase, Users, MapPin, Calendar, Star, ArrowRight } from 'lucide-react'

export default function CareerPage() {
  // Mock job data
  const openPositions = [
    {
      id: 1,
      title: "Automation Engineer",
      department: "Engineering",
      location: "Ludhiana, Punjab",
      type: "Full-time",
      experience: "3-5 years",
      description: "We are looking for an experienced automation engineer to design and implement industrial automation solutions.",
      responsibilities: [
        "Design and implement automation systems",
        "Configure and program PLCs and HMIs",
        "Troubleshoot and maintain automation equipment",
        "Work with clients to understand requirements"
      ]
    },
    {
      id: 2,
      title: "Sales Executive",
      department: "Sales",
      location: "Ludhiana, Punjab",
      type: "Full-time",
      experience: "2-4 years",
      description: "Join our sales team to promote our automation products and services to industrial clients.",
      responsibilities: [
        "Identify and pursue new business opportunities",
        "Maintain relationships with existing clients",
        "Prepare technical proposals and quotations",
        "Participate in trade shows and exhibitions"
      ]
    },
    {
      id: 3,
      title: "Technical Support Specialist",
      department: "Support",
      location: "Ludhiana, Punjab",
      type: "Full-time",
      experience: "1-3 years",
      description: "Provide technical support to our customers for automation products and systems.",
      responsibilities: [
        "Assist customers with product installation and configuration",
        "Troubleshoot technical issues remotely and on-site",
        "Provide training to customers on product usage",
        "Document technical issues and solutions"
      ]
    }
  ]

  const benefits = [
    {
      title: "Competitive Salary",
      description: "We offer competitive compensation packages based on experience and performance.",
      icon: <Star className="h-6 w-6 text-blue-600" />
    },
    {
      title: "Professional Growth",
      description: "Opportunities for career advancement and skill development in automation technology.",
      icon: <Briefcase className="h-6 w-6 text-blue-600" />
    },
    {
      title: "Work-Life Balance",
      description: "We promote a healthy work-life balance with flexible working arrangements.",
      icon: <Users className="h-6 w-6 text-blue-600" />
    },
    {
      title: "Learning Opportunities",
      description: "Access to training programs and certifications to enhance your skills.",
      icon: <Calendar className="h-6 w-6 text-blue-600" />
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="mb-8 lg:mb-0 lg:pr-8">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">Join Our Team</h1>
              <p className="text-xl max-w-2xl">
                Be part of a dynamic team that's shaping the future of industrial automation
              </p>
            </div>
            <div className="bg-blue-500 p-6 rounded-lg">
              <div className="bg-white/20 p-4 rounded-full inline-block">
                <Briefcase className="h-16 w-16 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Join Us */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Join NovaGen Automation?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer a collaborative, innovative, and growth-oriented work environment where your skills and contributions make a real difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="flex justify-center mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Current Openings</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our current job opportunities and take the next step in your career.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {openPositions.map((position) => (
              <div key={position.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">{position.title}</h3>
                    <div className="flex flex-wrap items-center text-gray-600 text-sm mb-2">
                      <span className="flex items-center mr-4">
                        <Briefcase className="h-4 w-4 mr-1" />
                        {position.department}
                      </span>
                      <span className="flex items-center mr-4">
                        <MapPin className="h-4 w-4 mr-1" />
                        {position.location}
                      </span>
                      <span className="flex items-center mr-4">
                        <Calendar className="h-4 w-4 mr-1" />
                        {position.experience}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{position.description}</p>
                    <ul className="list-disc list-inside text-gray-600 text-sm space-y-1 mb-4">
                      {position.responsibilities.slice(0, 3).map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <Link 
                    href={`/contact?subject=Application for ${position.title}`} 
                    className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium inline-flex items-center transition-colors"
                  >
                    Apply Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">
              Don't see a position that matches your skills? Send us your resume and we'll keep you in mind for future opportunities.
            </p>
            <Link 
              href="/contact" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium inline-flex items-center transition-colors"
            >
              Send Resume
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Company Culture */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Culture</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Innovation</h3>
                <p className="text-gray-600">
                  We foster an environment where new ideas flourish. Our team is encouraged to explore innovative solutions and technologies to solve complex automation challenges.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Growth</h3>
                <p className="text-gray-600">
                  We invest in our employees' professional development. With access to training, certifications, and challenging projects, everyone has opportunities to grow their skills and careers.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Collaboration</h3>
                <p className="text-gray-600">
                  We believe that the best solutions come from teamwork. Our collaborative culture promotes knowledge sharing and mutual support among team members.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Quality</h3>
                <p className="text-gray-600">
                  Quality is at the heart of everything we do. We maintain the highest standards in our products, services, and interactions with clients and colleagues.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Make an Impact?</h2>
          <p className="text-xl max-w-2xl mx-auto mb-8">
            Join our team and be part of a company that's driving innovation in industrial automation.
          </p>
          <Link 
            href="/contact" 
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold inline-block transition-colors"
          >
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  )
}