"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Activity, 
  TrendingUp, 
  Users, 
  Zap, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Play,
  Pause,
  Settings,
  Plus,
  MoreHorizontal
} from "lucide-react";

const stats = [
  {
    title: "Active Workflows",
    value: "24",
    change: "+12%",
    trend: "up",
    icon: Activity,
    color: "text-green-500"
  },
  {
    title: "Total Executions",
    value: "1,247",
    change: "+23%",
    trend: "up",
    icon: TrendingUp,
    color: "text-blue-500"
  },
  {
    title: "Success Rate",
    value: "99.2%",
    change: "+0.3%",
    trend: "up",
    icon: CheckCircle,
    color: "text-emerald-500"
  },
  {
    title: "Avg Response Time",
    value: "142ms",
    change: "-8ms",
    trend: "down",
    icon: Clock,
    color: "text-purple-500"
  }
];

const recentWorkflows = [
  {
    id: 1,
    name: "User Registration Flow",
    status: "active",
    lastRun: "2 minutes ago",
    executions: 45,
    success: 98.2
  },
  {
    id: 2,
    name: "Payment Processing",
    status: "active",
    lastRun: "5 minutes ago",
    executions: 23,
    success: 100
  },
  {
    id: 3,
    name: "Email Notifications",
    status: "paused",
    lastRun: "1 hour ago",
    executions: 156,
    success: 97.8
  },
  {
    id: 4,
    name: "Data Sync Pipeline",
    status: "error",
    lastRun: "3 hours ago",
    executions: 12,
    success: 85.4
  }
];

const recentActivity = [
  {
    id: 1,
    type: "success",
    workflow: "User Registration Flow",
    message: "Workflow executed successfully",
    time: "2 minutes ago"
  },
  {
    id: 2,
    type: "success",
    workflow: "Payment Processing",
    message: "Payment webhook processed",
    time: "5 minutes ago"
  },
  {
    id: 3,
    type: "error",
    workflow: "Data Sync Pipeline",
    message: "Connection timeout error",
    time: "15 minutes ago"
  },
  {
    id: 4,
    type: "success",
    workflow: "Email Notifications",
    message: "Batch email sent successfully",
    time: "1 hour ago"
  }
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
              <p className="text-muted-foreground">
                Monitor and manage your automation workflows
              </p>
            </div>
            <div className="mt-4 sm:mt-0 flex gap-3">
              <Button variant="outline" className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Settings
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 flex items-center gap-2">
                <Plus className="w-4 h-4" />
                New Workflow
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-border transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className={`text-sm flex items-center gap-1 mt-1 ${
                        stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                      }`}>
                        <TrendingUp className={`w-3 h-3 ${
                          stat.trend === 'down' ? 'rotate-180' : ''
                        }`} />
                        {stat.change}
                      </p>
                    </div>
                    <div className={`p-3 rounded-lg bg-muted/50 ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Workflows */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Recent Workflows</span>
                  <Button variant="ghost" size="sm">
                    View All
                  </Button>
                </CardTitle>
                <CardDescription>
                  Your most recently active automation workflows
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentWorkflows.map((workflow) => (
                  <motion.div
                    key={workflow.id}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        workflow.status === 'active' ? 'bg-green-500' :
                        workflow.status === 'paused' ? 'bg-yellow-500' : 'bg-red-500'
                      }`} />
                      <div>
                        <p className="font-medium">{workflow.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {workflow.executions} executions • {workflow.success}% success
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">
                        {workflow.lastRun}
                      </span>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        {workflow.status === 'active' ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4" />
                        )}
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Activity Feed */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Latest workflow executions and events
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: activity.id * 0.1 }}
                    className="flex items-start gap-3 p-4 rounded-lg bg-muted/30"
                  >
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.type === 'success' ? 'bg-green-500' : 'bg-red-500'
                    }`} />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{activity.workflow}</p>
                      <p className="text-sm text-muted-foreground mb-1">
                        {activity.message}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {activity.time}
                      </p>
                    </div>
                    {activity.type === 'success' ? (
                      <CheckCircle className="w-4 h-4 text-green-500 mt-1" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-500 mt-1" />
                    )}
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8"
        >
          <Card className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
            <CardContent className="p-8">
              <div className="text-center">
                <Zap className="w-12 h-12 mx-auto mb-4 text-blue-400" />
                <h3 className="text-xl font-semibold mb-2">
                  Ready to create your first automation?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Get started with our pre-built templates or create a custom workflow
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Browse Templates
                  </Button>
                  <Button variant="outline">
                    Create Custom Workflow
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}