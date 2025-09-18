import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Users, Leaf, Clock, Heart, Target, Shield, Zap } from 'lucide-react';

const About = () => {
  const impacts = [
    {
      icon: Users,
      title: 'For Commuters',
      description: 'Save time, reduce stress, improve safety - no more waiting late at night',
      color: 'text-primary'
    },
    {
      icon: Target,
      title: 'For Local Authorities',
      description: 'Better planning, route optimization, reduced crowding through data insights',
      color: 'text-success'
    },
    {
      icon: Leaf,
      title: 'For Environment',
      description: 'Increased bus usage → less private vehicle traffic → lower emissions',
      color: 'text-success'
    }
  ];

  const features = [
    {
      icon: MapPin,
      title: 'Real-Time GPS Tracking',
      description: 'Precision location tracking with live updates every 30 seconds'
    },
    {
      icon: Clock,
      title: 'Accurate ETA Predictions',
      description: 'AI-powered arrival time calculations considering traffic and weather'
    },
    {
      icon: Zap,
      title: 'Low-Bandwidth Optimized',
      description: 'Works perfectly on 2G/3G networks with under 50KB page loads'
    },
    {
      icon: Shield,
      title: 'Reliable & Secure',
      description: 'Built for 99.9% uptime with enterprise-grade security'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Daily Active Users' },
    { number: '150+', label: 'Routes Covered' },
    { number: '25+', label: 'Cities Served' },
    { number: '30%', label: 'Reduced Wait Times' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <MapPin className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-display-md mb-6">
            Building Better{' '}
            <span className="text-gradient-primary">Communities</span>{' '}
            Through Smart Transit
          </h1>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            NextStop is more than just a bus tracking app. We're transforming public transportation 
            in tier-2 and small cities across India, making daily commutes safer, more reliable, 
            and stress-free for everyone.
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="mb-12 bg-primary text-primary-foreground">
          <CardContent className="p-8 text-center">
            <Heart className="w-12 h-12 mx-auto mb-4 opacity-90" />
            <h2 className="text-headline-lg mb-4">Our Mission</h2>
            <p className="text-body-lg opacity-90 max-w-2xl mx-auto">
              To democratize smart transportation technology for small cities, ensuring that every 
              commuter - regardless of their economic background or internet connectivity - has 
              access to reliable, real-time public transport information.
            </p>
          </CardContent>
        </Card>

        {/* Impact Areas */}
        <div className="mb-12">
          <h2 className="text-headline-lg text-center mb-8">Making a Real Impact</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {impacts.map((impact, index) => {
              const Icon = impact.icon;
              return (
                <Card key={index} className="text-center hover:shadow-elevated transition-slow">
                  <CardContent className="p-6">
                    <div className={`w-16 h-16 ${impact.color === 'text-primary' ? 'bg-primary/10' : 'bg-success/10'} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                      <Icon className={`w-8 h-8 ${impact.color}`} />
                    </div>
                    <h3 className="text-headline-sm mb-3">{impact.title}</h3>
                    <p className="text-body-md text-muted-foreground">{impact.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Features */}
        <div className="mb-12">
          <h2 className="text-headline-lg text-center mb-8">Why NextStop Works</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover:shadow-elevated transition-slow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-secondary-foreground" />
                      </div>
                      <div>
                        <h3 className="text-headline-sm mb-2">{feature.title}</h3>
                        <p className="text-body-md text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="mb-12 p-8 bg-accent/20 rounded-2xl">
          <h2 className="text-headline-lg text-center mb-8">Our Progress</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-body-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Approach */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <h2 className="text-headline-lg mb-6">Built for India's Digital Reality</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-headline-sm mb-4">Low-Bandwidth First</h3>
                <p className="text-body-md text-muted-foreground mb-4">
                  We understand that not everyone has access to high-speed internet. NextStop is 
                  optimized to work seamlessly on 2G and 3G networks, with our Lite Mode using 
                  less than 50KB per page load.
                </p>
                <ul className="space-y-2 text-body-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span>SMS-based ETA service for offline access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span>Cached route information for offline viewing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span>Progressive Web App for easy access</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-headline-sm mb-4">Privacy & Security</h3>
                <p className="text-body-md text-muted-foreground mb-4">
                  Your privacy is our priority. We collect only essential data for service 
                  delivery and never share personal information with third parties.
                </p>
                <ul className="space-y-2 text-body-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span>End-to-end encrypted data transmission</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span>No personal data collection required</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span>GDPR and local privacy law compliant</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Future Vision */}
        <Card className="mb-12 bg-gradient-to-r from-primary/5 to-secondary/5">
          <CardContent className="p-8 text-center">
            <h2 className="text-headline-lg mb-4">Looking Ahead</h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto mb-6">
              We're constantly working to expand NextStop to more cities, add new features like 
              crowd prediction and seat availability, and partner with local authorities to 
              improve public transportation infrastructure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button>
                Join Our Mission
              </Button>
              <Button variant="outline">
                Partner With Us
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card>
          <CardContent className="p-8 text-center">
            <h2 className="text-headline-lg mb-4">Get in Touch</h2>
            <p className="text-body-md text-muted-foreground mb-6">
              Have questions, suggestions, or want to bring NextStop to your city? 
              We'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center text-body-sm">
              <div>
                <strong>General Inquiries:</strong><br />
                hello@nextstop.in
              </div>
              <div>
                <strong>Partnership:</strong><br />
                partners@nextstop.in
              </div>
              <div>
                <strong>Support:</strong><br />
                support@nextstop.in
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;