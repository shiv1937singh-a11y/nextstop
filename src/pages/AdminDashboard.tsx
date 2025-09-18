import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart3, Bus, Users, AlertTriangle, TrendingUp, Clock, MapPin, Download, RefreshCw } from 'lucide-react';

// Mock admin data
const dashboardStats = {
  activeBuses: 42,
  totalRoutes: 15,
  dailyRiders: 8450,
  onTimePerformance: 87,
  alerts: 3
};

const liveAlerts = [
  { id: 1, type: 'delay', route: '101', message: 'Bus 101-A delayed by 15 minutes due to traffic', severity: 'medium' },
  { id: 2, type: 'breakdown', route: '205', message: 'Bus 205-C out of service - mechanical issue', severity: 'high' },
  { id: 3, type: 'crowding', route: '308', message: 'High passenger volume on Route 308', severity: 'low' }
];

const routePerformance = [
  { route: '101', onTime: 92, avgDelay: 3, ridership: 1250 },
  { route: '205', onTime: 78, avgDelay: 8, ridership: 980 },
  { route: '308', onTime: 95, avgDelay: 2, ridership: 1420 },
  { route: '142', onTime: 84, avgDelay: 6, ridership: 760 }
];

const AdminDashboard = () => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-success bg-success/10 border-success/20';
      default: return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'delay': return Clock;
      case 'breakdown': return AlertTriangle;
      case 'crowding': return Users;
      default: return AlertTriangle;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-headline-lg mb-2">Authority Dashboard</h1>
            <p className="text-body-lg text-muted-foreground">
              Real-time insights and analytics for public transport management
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <Bus className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{dashboardStats.activeBuses}</div>
              <div className="text-body-sm text-muted-foreground">Active Buses</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <MapPin className="w-8 h-8 text-success mx-auto mb-2" />
              <div className="text-2xl font-bold text-success">{dashboardStats.totalRoutes}</div>
              <div className="text-body-sm text-muted-foreground">Total Routes</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="w-8 h-8 text-secondary-foreground mx-auto mb-2" />
              <div className="text-2xl font-bold text-secondary-foreground">{dashboardStats.dailyRiders.toLocaleString()}</div>
              <div className="text-body-sm text-muted-foreground">Daily Riders</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <TrendingUp className="w-8 h-8 text-success mx-auto mb-2" />
              <div className="text-2xl font-bold text-success">{dashboardStats.onTimePerformance}%</div>
              <div className="text-body-sm text-muted-foreground">On-Time</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <AlertTriangle className="w-8 h-8 text-warning mx-auto mb-2" />
              <div className="text-2xl font-bold text-warning">{dashboardStats.alerts}</div>
              <div className="text-body-sm text-muted-foreground">Active Alerts</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="routes">Routes</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Live Alerts */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Live Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {liveAlerts.map((alert) => {
                      const AlertIcon = getAlertIcon(alert.type);
                      return (
                        <div key={alert.id} className={`p-3 rounded-lg border ${getSeverityColor(alert.severity)}`}>
                          <div className="flex items-start gap-3">
                            <AlertIcon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <Badge variant="secondary" className="text-xs">Route {alert.route}</Badge>
                                <span className="text-xs capitalize">{alert.severity}</span>
                              </div>
                              <p className="text-body-sm">{alert.message}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Peak Hours */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Peak Hours Today
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-body-sm">Morning Peak</span>
                      <div className="text-right">
                        <div className="font-bold">8:00 - 10:00 AM</div>
                        <div className="text-body-sm text-muted-foreground">2,400 riders</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-body-sm">Evening Peak</span>
                      <div className="text-right">
                        <div className="font-bold">5:00 - 7:00 PM</div>
                        <div className="text-body-sm text-muted-foreground">2,800 riders</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-body-sm">Off-Peak</span>
                      <div className="text-right">
                        <div className="font-bold">Rest of day</div>
                        <div className="text-body-sm text-muted-foreground">3,250 riders</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="routes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Route Performance Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {routePerformance.map((route) => (
                    <div key={route.route} className="p-4 border border-border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-headline-sm">Route {route.route}</h3>
                        <Badge variant={route.onTime >= 90 ? "default" : route.onTime >= 80 ? "secondary" : "destructive"}>
                          {route.onTime}% On-Time
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-success">{route.onTime}%</div>
                          <div className="text-body-sm text-muted-foreground">On-Time Rate</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-warning">{route.avgDelay}min</div>
                          <div className="text-body-sm text-muted-foreground">Avg Delay</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-primary">{route.ridership}</div>
                          <div className="text-body-sm text-muted-foreground">Daily Riders</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Alert Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {liveAlerts.map((alert) => {
                    const AlertIcon = getAlertIcon(alert.type);
                    return (
                      <div key={alert.id} className="flex items-start justify-between p-4 border border-border rounded-lg">
                        <div className="flex items-start gap-3">
                          <AlertIcon className="w-5 h-5 mt-1 text-muted-foreground" />
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline">Route {alert.route}</Badge>
                              <Badge variant={alert.severity === 'high' ? 'destructive' : alert.severity === 'medium' ? 'secondary' : 'default'}>
                                {alert.severity}
                              </Badge>
                            </div>
                            <p className="text-body-md">{alert.message}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">Resolve</Button>
                          <Button size="sm" variant="outline">Details</Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Generate Reports</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Daily Operations Summary
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Weekly Performance Report
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Users className="w-4 h-4 mr-2" />
                    Monthly Ridership Analysis
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Route Optimization Report
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start" variant="outline">
                    <Bus className="w-4 h-4 mr-2" />
                    Add New Bus
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <MapPin className="w-4 h-4 mr-2" />
                    Update Route Info
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Broadcast Alert
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Clock className="w-4 h-4 mr-2" />
                    Adjust Schedule
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;