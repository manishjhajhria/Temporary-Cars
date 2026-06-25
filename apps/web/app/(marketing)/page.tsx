import Link from "next/link";
import {
  Car,
  Shield,
  MapPin,
  Clock,
  Star,
  ArrowRight,
  Users,
  Key,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const FEATURES = [
  {
    icon: Key,
    title: "Self-Drive Freedom",
    description: "Pick up the car, drive it yourself. No driver, no restrictions. Your trip, your way.",
  },
  {
    icon: Shield,
    title: "Verified & Insured",
    description: "Every car and owner is verified. Drive with confidence knowing you're protected.",
  },
  {
    icon: MapPin,
    title: "Cars Near You",
    description: "Find available cars in your city. 10+ cities across India and growing.",
  },
  {
    icon: Clock,
    title: "Flexible Rentals",
    description: "Rent by the hour or by the day. Extend anytime. Cancel with ease.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Search & Select",
    description: "Browse available cars in your city. Filter by type, price, and features.",
  },
  {
    step: "02",
    title: "Book & Pay",
    description: "Choose your dates, confirm the booking, and pay securely online.",
  },
  {
    step: "03",
    title: "Pick Up & Drive",
    description: "Meet the owner, pick up the car, and hit the road!",
  },
];

const STATS = [
  { value: "10+", label: "Cities" },
  { value: "500+", label: "Cars Listed" },
  { value: "10K+", label: "Happy Riders" },
  { value: "4.8", label: "Avg Rating" },
];

export default function HomePage() {
  return (
    <div className="animate-fade-in">
      {/* ============================================ */}
      {/* HERO SECTION                                */}
      {/* ============================================ */}
      <section className="relative overflow-hidden">
        {/* Background gradient orbs */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 -left-40 h-[500px] w-[500px] rounded-full bg-primary-500/10 blur-[120px]" />
          <div className="absolute top-20 right-0 h-[400px] w-[400px] rounded-full bg-cyan-400/10 blur-[120px]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-200 dark:border-primary-800 bg-primary-50 dark:bg-primary-950 px-4 py-1.5 text-sm font-medium text-primary-600 dark:text-primary-400 mb-8 animate-slide-down">
              <Car className="h-4 w-4" />
              Now available in 10+ cities across India
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6">
              Drive Any Car,{" "}
              <span className="text-gradient">Anytime</span>
              <br />
              <span className="text-gradient">Anywhere</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10">
              India&apos;s trusted peer-to-peer self-drive car rental marketplace.
              Rent from verified owners in your city, starting at just ₹999/day.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="xl" asChild>
                <Link href="/cars">
                  Browse Cars
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="secondary" size="xl" asChild>
                <Link href="/register?role=owner">
                  <Users className="h-5 w-5" />
                  List Your Car
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* STATS SECTION                               */}
      {/* ============================================ */}
      <section className="border-y border-light-border dark:border-dark-border bg-light-card/50 dark:bg-dark-card/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-gradient mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FEATURES SECTION                            */}
      {/* ============================================ */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Why Choose <span className="text-gradient">TC</span>?
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              We connect car owners with people who need wheels. Simple, safe, and affordable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature) => (
              <Card key={feature.title} className="group hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary/10 text-primary-500 group-hover:bg-gradient-primary group-hover:text-white transition-all duration-300">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* HOW IT WORKS                                */}
      {/* ============================================ */}
      <section id="how-it-works" className="py-20 lg:py-28 bg-light-card/50 dark:bg-dark-card/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How It <span className="text-gradient">Works</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Three simple steps to get behind the wheel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {HOW_IT_WORKS.map((step, index) => (
              <div key={step.step} className="relative text-center">
                {/* Connector line */}
                {index < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-primary-300 to-cyan-300 dark:from-primary-700 dark:to-cyan-700" />
                )}
                <div className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary text-white text-2xl font-bold mb-6 shadow-lg">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* OWNER CTA SECTION                           */}
      {/* ============================================ */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-primary p-8 sm:p-12 lg:p-16">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 -mb-16 -ml-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Own a Car? Start Earning Today
              </h2>
              <p className="text-lg text-white/80 mb-8">
                List your car on TC and earn up to ₹50,000/month. We handle the bookings, you handle the keys.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8">
                {[
                  "Free to list",
                  "You set the price",
                  "Verified renters only",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-white">
                    <CheckCircle className="h-5 w-5 text-cyan-300" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <Button
                size="xl"
                className="bg-white text-primary-600 hover:bg-white/90 shadow-xl"
                asChild
              >
                <Link href="/register?role=owner">
                  List Your Car Now
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* CITIES SECTION                              */}
      {/* ============================================ */}
      <section className="py-20 lg:py-28 bg-light-card/50 dark:bg-dark-card/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Available in <span className="text-gradient">Your City</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              And expanding to more cities every month.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              "Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai",
              "Pune", "Kolkata", "Ahmedabad", "Jaipur", "Chandigarh",
              "Noida", "Gurgaon", "Navi Mumbai", "Thane", "Faridabad", "Ghaziabad",
            ].map((city) => (
              <Link
                key={city}
                href={`/cars?city=${city.toLowerCase()}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card px-4 py-2 text-sm font-medium hover:border-primary-300 dark:hover:border-primary-700 hover:text-primary-500 transition-all duration-200"
              >
                <MapPin className="h-3.5 w-3.5" />
                {city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FINAL CTA                                   */}
      {/* ============================================ */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to <span className="text-gradient">Hit the Road</span>?
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto mb-8">
            Join thousands of happy drivers across India. Your perfect ride is just a click away.
          </p>
          <Button size="xl" asChild>
            <Link href="/register">
              Get Started — It&apos;s Free
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
