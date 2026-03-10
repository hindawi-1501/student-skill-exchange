import React from "react";
import { UserPlus, Search, CalendarCheck, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function HowExchangeWorks() {

  const steps = [
    {
      id: "01",
      title: "Create Profile",
      description:
        "Sign up and build your student profile. List the skills you can teach and the ones you want to learn.",
      icon: <UserPlus className="w-8 h-8 text-white" />,
      color: "bg-blue-600",
    },
    {
      id: "02",
      title: "Search Expertise",
      description:
        "Browse the skill directory. Use smart search to find peers offering the help you need.",
      icon: <Search className="w-8 h-8 text-white" />,
      color: "bg-purple-600",
    },
    {
      id: "03",
      title: "Book Session",
      description:
        "Connect and schedule a session. Learn 1-on-1 and rate the experience afterwards.",
      icon: <CalendarCheck className="w-8 h-8 text-white" />,
      color: "bg-green-600",
    },
  ];

  return (
    <section className="py-24 bg-black text-white">

      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <div className="text-center mb-16">

          <h2 className="text-sm uppercase text-blue-400 font-semibold mb-2">
            Simple Process
          </h2>

          <h3 className="text-4xl font-bold mb-4">
            Start Swapping Skills in Minutes
          </h3>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Join the SkillSwap community and unlock a world of peer-to-peer
            learning with just three simple steps.
          </p>

        </div>


        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-10">

          {steps.map((step) => (

            <Card key={step.id} className="relative bg-zinc-900 border border-zinc-800">

              {/* Step Number */}
              <span className="absolute right-4 top-4 text-6xl text-zinc-800 font-bold">
                {step.id}
              </span>

              <CardHeader>

                <div className={`w-16 h-16 flex items-center justify-center rounded-xl mb-6 ${step.color}`}>
                  {step.icon}
                </div>

                <CardTitle className="text-xl text-white">
                  {step.title}
                </CardTitle>

              </CardHeader>

              <CardContent>

                <CardDescription className="text-gray-400">
                  {step.description}
                </CardDescription>

              </CardContent>

            </Card>

          ))}

        </div>


        {/* Button */}
        <div className="text-center mt-16">

          <Button className="px-8 py-6 text-lg flex items-center gap-2 mx-auto">
            Get Started Now
            <ArrowRight size={20}/>
          </Button>

        </div>

      </div>

    </section>
  );
}