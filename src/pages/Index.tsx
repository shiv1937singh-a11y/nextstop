import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Clock, Smartphone, Users, Leaf, BarChart3, ArrowRight, CheckCircle } from 'lucide-react';
import heroImage from '@/assets/hero-bus-tracking.jpg';

const Index = () => {
  const features = [
    {
      icon: MapPin,
      title: 'Real-Time Tracking',
      description: 'Track your bus live with GPS precision',
    },
    {
      icon: Clock,
      title: 'Accurate ETAs',
      description: 'Never wait blindly - know exactly when your bus arrives',
    },
    {
      icon: Smartphone,
      title: 'Lite Mode',
      description: 'Works perfectly on low-bandwidth connections',
    },
  ];

  const benefits = [
    { text: 'Save time with accurate arrival predictions', icon: CheckCircle },
    { text: 'Reduce stress - no more endless waiting', icon: CheckCircle },
    { text: 'Stay safe - avoid late night bus stops', icon: CheckCircle },
    { text: 'Go green - encourage public transport usage', icon: CheckCircle },
  ];

  const stats = [
    { number: '10,000+', label: 'Daily Commuters', icon: Users },
    { number: '150+', label: 'Routes Covered', icon: BarChart3 },
    { number: '30%', label: 'Less Waiting Time', icon: Clock },
    { number: '25%', label: 'Reduced Emissions', icon: Leaf },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-display-md md:text-display-lg text-foreground">
                  Never wait{' '}
                  <span className="text-gradient-primary">blindly</span>{' '}
                  again
                </h1>
                <p className="text-body-lg text-muted-foreground max-w-lg">
                  NextStop helps commuters in small cities know exactly when their bus will arrive. 
                  Track real-time locations, get accurate ETAs, and make your daily commute stress-free.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/track">
                  <Button size="lg" className="w-full sm:w-auto group">
                    Track My Bus
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/routes">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    View Routes
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                {benefits.slice(0, 2).map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <benefit.icon className="w-5 h-5 text-success flex-shrink-0" />
                    <span className="text-body-sm text-muted-foreground">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-floating">
                <img 
                  src={heroImage} 
                  alt="Bus tracking interface showing real-time location and ETA"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-accent/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-headline-lg mb-4">Built for Small Cities</h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Designed specifically for tier-2 cities with optimized performance for low-bandwidth environments
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-0 shadow-card hover:shadow-elevated transition-slow">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-headline-sm mb-2">{feature.title}</h3>
                    <p className="text-body-md text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-headline-lg mb-4">Making a Real Impact</h2>
            <p className="text-body-lg text-muted-foreground">
              Transforming public transportation for thousands of commuters daily
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-secondary-foreground" />
                  </div>
                  <div className="text-2xl font-bold text-primary mb-1">{stat.number}</div>
                  <div className="text-body-sm text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-headline-lg mb-4">Why Choose NextStop?</h2>
              <p className="text-body-lg text-muted-foreground">
                More than just bus tracking - we're building better communities
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-lg hover:bg-accent/50 transition-fast">
                  <benefit.icon className="w-6 h-6 text-success flex-shrink-0 mt-0.5" />
                  <span className="text-body-md">{benefit.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-headline-lg">Ready to Transform Your Commute?</h2>
            <p className="text-body-lg opacity-90">
              Join thousands of smart commuters who never wait blindly for their bus anymore.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/track">
                <Button 
                  size="lg" 
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  Start Tracking Now
                </Button>
              </Link>
              <Link to="/lite">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="w-full sm:w-auto border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  Try Lite Mode
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;