import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Mail, Phone, User, MessageCircle } from 'lucide-react';

export function Contact() {
  const contactInfo = {
    name: 'YONATAN BINYAM',
    email: 'yobiend24@gmail.com',
    phone: '+251938486336'
  };

  const handleEmailClick = () => {
    window.open(`mailto:${contactInfo.email}`, '_blank');
  };

  const handlePhoneClick = () => {
    window.open(`tel:${contactInfo.phone}`, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl mb-4 text-black dark:text-white">Contact Us</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Get in touch with our tutoring club
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Information */}
        <Card className="border-black dark:border-white bg-white dark:bg-black">
          <CardHeader>
            <CardTitle className="text-black dark:text-white flex items-center">
              <User className="w-5 h-5 mr-2" />
              Contact Information
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              Reach out to us for any questions or support
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Name */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white dark:text-black" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Contact Person</p>
                <p className="text-lg text-black dark:text-white">{contactInfo.name}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6 text-white dark:text-black" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Email Address</p>
                <p className="text-lg text-black dark:text-white">{contactInfo.email}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6 text-white dark:text-black" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Phone Number</p>
                <p className="text-lg text-black dark:text-white">{contactInfo.phone}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border-black dark:border-white bg-white dark:bg-black">
          <CardHeader>
            <CardTitle className="text-black dark:text-white flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              Quick Contact
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              Choose your preferred method of contact
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              onClick={handleEmailClick}
              className="w-full bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 flex items-center justify-center"
            >
              <Mail className="w-4 h-4 mr-2" />
              Send Email
            </Button>

            <Button 
              onClick={handlePhoneClick}
              variant="outline"
              className="w-full border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black flex items-center justify-center"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Additional Information */}
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <Card className="border-black dark:border-white bg-white dark:bg-black">
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Office Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Monday - Friday</span>
                <span className="text-black dark:text-white">9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Saturday</span>
                <span className="text-black dark:text-white">10:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Sunday</span>
                <span className="text-black dark:text-white">Closed</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-black dark:border-white bg-white dark:bg-black">
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Email</span>
                <span className="text-black dark:text-white">Within 24 hours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Phone</span>
                <span className="text-black dark:text-white">Immediate</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-black dark:border-white bg-white dark:bg-black">
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Support Types</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <p>• Technical Support</p>
              <p>• Study Material Questions</p>
              <p>• Account Issues</p>
              <p>• General Inquiries</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}