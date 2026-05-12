import React, { useState, useMemo } from "react";
import { PublicLayout } from "@/src/layouts/Layouts";
import Container from "@/src/components/common/Container";
import PageHeader from "@/src/components/common/PageHeader";
import JobSearchHeader from "@/src/components/jobs/JobSearchHeader";
import JobFilterSidebar from "@/src/components/jobs/JobFilterSidebar";
import MobileJobFilterSheet from "@/src/components/jobs/MobileJobFilterSheet";
import JobSortBar from "@/src/components/jobs/JobSortBar";
import JobGrid from "@/src/components/jobs/JobGrid";
import JobSafetyNotice from "@/src/components/jobs/JobSafetyNotice";
import PostJobCTA from "@/src/components/jobs/PostJobCTA";
import { jobPosts } from "@/src/data/mockData";
import { Shield, FastForward, CheckCircle, MapPin, Briefcase } from "lucide-react";

export default function JobsPage() {
  // State for search and filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("সব এলাকা");
  const [selectedJobType, setSelectedJobType] = useState("all");
  const [selectedSalaryRange, setSelectedSalaryRange] = useState("all");
  const [selectedExperience, setSelectedExperience] = useState("all");
  const [urgentOnly, setUrgentOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortOption, setSortOption] = useState("newest");

  // Filter logic
  const filteredJobs = useMemo(() => {
    return jobPosts.filter(job => {
      // Keyword search
      const matchesSearch = 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.shortDescription?.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Category filter
      const matchesCategory = selectedCategory === "all" || job.category === selectedCategory;
      
      // Location filter
      const matchesLocation = selectedLocation === "সব এলাকা" || job.location.includes(selectedLocation);
      
      // Job Type filter
      const matchesType = selectedJobType === "all" || job.jobType === selectedJobType;
      
      // Urgent filter
      const matchesUrgent = !urgentOnly || job.isUrgent;
      
      // Featured filter
      const matchesFeatured = !featuredOnly || job.isFeatured;

      // Salary Filter (Simplistic for dummy data)
      let matchesSalary = true;
      if (selectedSalaryRange === "5-8") matchesSalary = job.salaryMin >= 5000 && job.salaryMax <= 8000;
      if (selectedSalaryRange === "8-12") matchesSalary = job.salaryMin >= 8000 && job.salaryMax <= 12000;
      if (selectedSalaryRange === "12-18") matchesSalary = job.salaryMin >= 12000 && job.salaryMax <= 18000;
      if (selectedSalaryRange === "18+") matchesSalary = job.salaryMin >= 18000;

      // Experience Filter (Simplistic for dummy data)
      let matchesExp = true;
      if (selectedExperience === "none") matchesExp = job.experience.includes("লাগবে না");
      if (selectedExperience === "1y") matchesExp = job.experience.includes("১ বছর") || job.experience.includes("২ বছর") || job.experience.includes("৩ বছর") || job.experience.includes("৫ বছর");

      return matchesSearch && matchesCategory && matchesLocation && matchesType && matchesUrgent && matchesFeatured && matchesSalary && matchesExp;
    }).sort((a, b) => {
      // Sorting logic
      if (sortOption === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortOption === "deadline") {
        // Simplified sorting by string date for demo
        return a.deadline.localeCompare(b.deadline);
      }
      if (sortOption === "salary-desc") {
        return b.salaryMax - a.salaryMax;
      }
      if (sortOption === "urgent") {
        return (b.isUrgent ? 1 : 0) - (a.isUrgent ? 1 : 0);
      }
      return 0;
    });
  }, [searchQuery, selectedCategory, selectedLocation, selectedJobType, selectedSalaryRange, selectedExperience, urgentOnly, featuredOnly, sortOption]);

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedLocation("সব এলাকা");
    setSelectedJobType("all");
    setSelectedSalaryRange("all");
    setSelectedExperience("all");
    setUrgentOnly(false);
    setFeaturedOnly(false);
    setSortOption("newest");
  };

  const urgentCount = filteredJobs.filter(j => j.isUrgent).length;
  const featuredCount = filteredJobs.filter(j => j.isFeatured).length;

  const trustBadges = [
    { icon: <Briefcase className="w-4 h-4" />, label: "লোকাল চাকরি" },
    { icon: <FastForward className="w-4 h-4" />, label: "দ্রুত আবেদন" },
    { icon: <Shield className="w-4 h-4" />, label: "যাচাইকৃত পোস্ট" },
    { icon: <MapPin className="w-4 h-4" />, label: "চুয়াডাঙ্গা কেন্দ্রিক" },
  ];

  return (
    <div className="bg-slate-50 pt-8 pb-16 min-h-screen">
      <Container>
        <PageHeader
          title="কাজ খুঁজুন"
          description="চুয়াডাঙ্গার দোকান, অফিস, রেস্টুরেন্ট, শোরুম ও প্রতিষ্ঠানের সর্বশেষ কাজের সুযোগ খুঁজে নিন।"
          breadcrumb="হোম / কাজ খুঁজুন"
        />

        <div className="flex flex-wrap gap-4 mb-8">
          {trustBadges.map((badge, i) => (
            <div key={i} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full text-slate-600 text-sm font-medium shadow-sm">
              <span className="text-teal-600">{badge.icon}</span>
              {badge.label}
            </div>
          ))}
        </div>

        <JobSearchHeader
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          handleSearch={() => {}} // useMemo handles it automatically
          handleReset={handleReset}
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-1 space-y-6">
            <JobFilterSidebar
              selectedJobType={selectedJobType}
              setSelectedJobType={setSelectedJobType}
              selectedSalaryRange={selectedSalaryRange}
              setSelectedSalaryRange={setSelectedSalaryRange}
              selectedExperience={selectedExperience}
              setSelectedExperience={setSelectedExperience}
              urgentOnly={urgentOnly}
              setUrgentOnly={setUrgentOnly}
              featuredOnly={featuredOnly}
              setFeaturedOnly={setFeaturedOnly}
              handleReset={handleReset}
            />
            <div className="bg-teal-50 border border-teal-100 rounded-xl p-5">
              <h4 className="font-bold text-teal-800 mb-2 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                সহজ আবেদন
              </h4>
              <p className="text-xs text-teal-700 leading-relaxed">
                আমাদের প্ল্যাটফর্মে আপনি সরাসরি প্রতিষ্ঠানের সাথে যোগাযোগ করতে পারেন অথবা জাস্ট ১ ক্লিকে তথ্য পাঠিয়ে আবেদন করতে পারেন।
              </p>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            <JobSafetyNotice />

            <div className="flex items-center justify-between lg:hidden mb-4">
              <MobileJobFilterSheet
                selectedJobType={selectedJobType}
                setSelectedJobType={setSelectedJobType}
                selectedSalaryRange={selectedSalaryRange}
                setSelectedSalaryRange={setSelectedSalaryRange}
                selectedExperience={selectedExperience}
                setSelectedExperience={setSelectedExperience}
                urgentOnly={urgentOnly}
                setUrgentOnly={setUrgentOnly}
                featuredOnly={featuredOnly}
                setFeaturedOnly={setFeaturedOnly}
                handleReset={handleReset}
              />
            </div>

            <JobSortBar
              totalJobs={filteredJobs.length}
              sortOption={sortOption}
              setSortOption={setSortOption}
              urgentCount={urgentCount}
              featuredCount={featuredCount}
            />

            <JobGrid 
              jobs={filteredJobs} 
              onResetFilters={handleReset}
            />

            <div className="mt-12">
              <PostJobCTA />
            </div>
          </main>
        </div>
      </Container>
    </div>
  );
}
