"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Zap, 
  Shield, 
  Globe, 
  BarChart3, 
  Clock, 
  Workflow,
  Database,
  Smartphone,
  Lock
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Execute automations in milliseconds with our optimized webhook processing engine.",
    gradient: "from-yellow-400 to-orange-500"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level security with end-to-end encryption and compliance certifications.",
    gradient: "from-green-400 to-blue-500"
  },
  {
    icon: Globe,
    title: "Global Scale",
    description: "Deploy worldwide with our distributed infrastructure and edge computing.",
    gradient: "from-blue-400 to-purple-500"
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description: "Monitor performance with detailed insights and comprehensive reporting.",
    gradient: "from-purple-400 to-pink-500"
  },
  {
    icon: Clock,
    title: "24/7 Monitoring",
    description: "Continuous uptime monitoring with instant alerts and automatic failover.",
    gradient: "from-pink-400 to-red-500"
  },
  {
    icon: Workflow,
    title: "Visual Workflows",
    description: "Design complex automations with our intuitive drag-and-drop interface.",
    gradient: "from-indigo-400 to-cyan-500"
  },
  {
    icon: Database,
    title: "Data Integration",
    description: "Connect to 500+ services and databases with pre-built connectors.",
    gradient: "from-cyan-400 to-teal-500"
  },
  {
    icon: Smartphone,
    title: "Mobile Ready",
    description: "Manage automations on-the-go with our responsive mobile interface.",
    gradient: "from-teal-400 to-green-500"
  },
  {
    icon: Lock,
    title: "Secure Webhooks",
    description: "Protected endpoints with authentication, rate limiting, and validation.",
    gradient: "from-red-400 to-yellow-500"
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
              Powerful Features
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to build, deploy, and scale your automation workflows
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-border transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.gradient} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl font-semibold group-hover:text-blue-400 transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Card className="max-w-4xl mx-auto bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
            <CardContent className="p-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Transform Your Workflow?
              </h3>
              <p className="text-muted-foreground mb-8 text-lg">
                Join thousands of businesses already automating with SenBot
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Start Free Trial
              </motion.button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}