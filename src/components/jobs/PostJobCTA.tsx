import { Link } from "react-router-dom";
import { PlusCircle, Building2 } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";

export default function PostJobCTA() {
  return (
    <Card className="bg-teal-600 border-none text-white overflow-hidden relative">
      {/* Decorative circle */}
      <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
      <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
      
      <CardContent className="p-8 text-center relative z-10">
        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
          <Building2 className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold mb-3">আপনার প্রতিষ্ঠানের জন্য কর্মী দরকার?</h2>
        <p className="text-teal-50 mb-8 max-w-lg mx-auto">
          চাকরির বিজ্ঞপ্তি পোস্ট করুন এবং চুয়াডাঙ্গার হাজার হাজার লোকাল আবেদনকারীদের কাছে আপনার সুযোগটি পৌঁছে দিন।
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="bg-white text-teal-600 hover:bg-teal-50 font-bold h-12 px-8">
            <Link to="/post-job">
              <PlusCircle className="mr-2 h-5 w-5" />
              চাকরি পোস্ট করুন
            </Link>
          </Button>
          <Button variant="outline" asChild className="border-white/30 hover:bg-white/10 text-white h-12 px-8">
            <Link to="/employer-register">নিয়োগদাতা হিসেবে যুক্ত হোন</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
