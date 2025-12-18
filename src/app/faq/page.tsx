'use client'

import { useState } from 'react'
import Link from 'next/link'
import { HelpCircle, ChevronDown, Mail, Phone, MapPin, ArrowRight } from 'lucide-react'

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  // FAQ data based on the information in chatbotUtils.ts
  const faqs = [
    {
      question: "What industries do you serve?",
      answer: "We primarily serve the Punjab region and North India, but we can provide solutions and support across India based on project requirements. Our products are used in manufacturing, automotive, food & beverage, textile, pharmaceutical, water treatment, and power generation industries."
    },
    {
      question: "Do you provide after-sales support?",
      answer: "Yes, we provide comprehensive after-sales support including installation, maintenance, and technical assistance for all our products. Our team of experts is available to help you with any issues or questions you may have."
    },
    {
      question: "How can I get a quote for my project?",
      answer: "You can fill out the contact form on our website or call us directly at +91 98786-28680 or +91 70874-88699. Our team will get back to you with a detailed quote based on your requirements within 24-48 hours."
    },
    {
      question: "What brands do you work with?",
      answer: "We are authorized partners of Danfoss and Siemens, and we also work with other leading automation brands to provide comprehensive solutions. Our partnerships allow us to offer high-quality products with manufacturer warranties and support."
    },
    {
      question: "What are your business hours?",
      answer: "Our business hours are Monday to Saturday from 9:30 AM to 6:30 PM. For urgent inquiries, you can call us directly at our contact numbers which are available 24/7."
    },
    {
      question: "Do you offer custom automation solutions?",
      answer: "Yes, we specialize in custom automation solutions tailored to specific customer requirements. Our engineering team works closely with clients to design and implement systems that meet their unique operational needs."
    },
    {
      question: "What is your experience in the automation industry?",
      answer: "NovaGen Automation has been providing reliable automation solutions for over 20 years since 2003. We are authorized partners of M/s Danfoss Industries and M/s Siemens Ltd, offering comprehensive automation solutions including AC drives, soft starters, harmonic filters, pressure transmitters, valves, refrigeration compressors, touch screen panels, PLC modules, and more."
    }
  ]

  const generalQuestions = [
    {
      question: "How do I install an AC drive?",
      answer: "Installation of AC drives requires qualified technicians. We recommend having our certified engineers perform the installation to ensure proper setup and optimal performance. Contact us for professional installation services."
    },
    {
      question: "What maintenance do automation systems require?",
      answer: "Regular maintenance includes checking electrical connections, cleaning components, updating software, and calibrating sensors. We offer preventive maintenance contracts to ensure optimal performance and longevity of your systems."
    },
    {
      question: "Can you integrate different brands of equipment?",
      answer: "Yes, our engineers are experienced in integrating products from different manufacturers to create cohesive automation solutions that meet your specific requirements."
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="mb-8 lg:mb-0 lg:pr-8">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
              <p className="text-xl max-w-2xl">
                Find answers to common questions about our products, services, and company
              </p>
            </div>
            <div className="bg-blue-500 p-6 rounded-lg">
              <div className="bg-white/20 p-4 rounded-full inline-block">
                <HelpCircle className="h-16 w-16 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Common Questions</h2>

            <div className="space-y-4">
              {[...faqs, ...generalQuestions].map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    className="flex justify-between items-center w-full p-6 bg-white text-left hover:bg-gray-50 transition-colors"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={openIndex === index}
                  >
                    <h3 className="text-lg font-semibold text-gray-800">{faq.question}</h3>
                    <ChevronDown 
                      className={`h-5 w-5 text-gray-600 transition-transform duration-300 ${openIndex === index ? 'transform rotate-180' : ''}`} 
                    />
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <div className="p-6 bg-gray-50 border-t border-gray-200">
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-blue-50 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Still have questions?</h3>
              <p className="text-gray-600 mb-6">
                Can't find the answer you're looking for? Please get in touch with our friendly team.
              </p>
              <Link 
                href="/contact" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium inline-flex items-center transition-colors"
              >
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Need More Information?</h2>
            <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
              Our team is ready to answer your questions and help you find the right automation solution for your needs.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <Mail className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Email Us</h3>
                <p className="text-gray-600">
                  <a href="mailto:office@novagenautomation.com" className="hover:text-blue-600">office@novagenautomation.com</a>
                  <br />
                  <a href="mailto:info@novagenautomation.com" className="hover:text-blue-600">info@novagenautomation.com</a>
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <Phone className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Call Us</h3>
                <p className="text-gray-600">
                  +91 98786-28680<br />
                  +91 70874-88699
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Visit Us</h3>
                <p className="text-gray-600">
                  Pot No. 56, Akal sahay Nagar<br />
                  Mundian Kalan, Chandigarh Road<br />
                  Ludhiana - 141015, Punjab, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}