import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Container from "../../components/common/Container";
import PageHeader from "../../components/common/PageHeader";
import ServiceSearchHeader from "../../components/services/ServiceSearchHeader";
import ServiceFilterSidebar from "../../components/services/ServiceFilterSidebar";
import ServiceSortBar from "../../components/services/ServiceSortBar";
import ServiceProviderGrid from "../../components/services/ServiceProviderGrid";
import MobileServiceFilterSheet from "../../components/services/MobileServiceFilterSheet";
import ServiceRequestCTA from "../../components/services/ServiceRequestCTA";
import SafetyNotice from "../../components/services/SafetyNotice";
import { serviceProviders } from "../../data/mockData";

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // States
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "all",
    location: searchParams.get("location") || "all",
    availability: "all",
    verifiedOnly: false,
    phoneVerifiedOnly: false,
    rating: "0",
    experience: "0",
    price: "all",
    serviceType: "all",
  });
  const [sortOption, setSortOption] = useState("all");

  // Sync state with URL params on mount
  useEffect(() => {
    const category = searchParams.get("category");
    const location = searchParams.get("location");
    if (category || location) {
      setFilters(prev => ({
        ...prev,
        category: category || prev.category,
        location: location || prev.location
      }));
    }
  }, [searchParams]);

  const handleSearch = (newSearch: { query: string; category: string; location: string }) => {
    setSearchQuery(newSearch.query);
    setFilters(prev => ({
      ...prev,
      category: newSearch.category === "all" ? "all" : newSearch.category,
      location: newSearch.location === "all" ? "all" : newSearch.location
    }));
  };

  const handleQuickCategory = (cat: string) => {
    setFilters(prev => ({ ...prev, category: cat }));
  };

  const resetFilters = () => {
    setSearchQuery("");
    setFilters({
      category: "all",
      location: "all",
      availability: "all",
      verifiedOnly: false,
      phoneVerifiedOnly: false,
      rating: "0",
      experience: "0",
      price: "all",
      serviceType: "all",
    });
    setSortOption("all");
    setSearchParams({});
  };

  // Filter and Sort Logic
  const filteredProviders = useMemo(() => {
    let result = [...serviceProviders];

    // Search Query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.skills.some(s => s.toLowerCase().includes(q))
      );
    }

    // Category
    if (filters.category !== "all") {
      result = result.filter(p => p.category === filters.category);
    }

    // Location
    if (filters.location !== "all") {
      result = result.filter(p => p.location.includes(filters.location));
    }

    // Availability
    if (filters.availability !== "all") {
      result = result.filter(p => p.availability === filters.availability);
    }

    // Verified
    if (filters.verifiedOnly) {
      result = result.filter(p => p.isVerified);
    }

    // Phone Verified
    if (filters.phoneVerifiedOnly) {
      result = result.filter(p => p.isPhoneVerified);
    }

    // Rating
    if (filters.rating !== "0") {
      result = result.filter(p => p.rating >= parseFloat(filters.rating));
    }

    // Experience
    if (filters.experience !== "0") {
      result = result.filter(p => p.experienceYears >= parseInt(filters.experience));
    }

    // Service Type
    if (filters.serviceType !== "all") {
      result = result.filter(p => p.serviceType === filters.serviceType);
    }

    // Price (Simple range check)
    if (filters.price !== "all") {
      const [min, max] = filters.price.split("-").map(Number);
      result = result.filter(p => p.startingPrice >= min && p.startingPrice <= max);
    }

    // Sorting
    result.sort((a, b) => {
      // Featured always first unless sorting explicitly
      if (sortOption === "all") {
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        return 0;
      }

      if (sortOption === "rating") return b.rating - a.rating;
      if (sortOption === "experience") return b.experienceYears - a.experienceYears;
      if (sortOption === "price_low") return a.startingPrice - b.startingPrice;
      if (sortOption === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortOption === "verified") {
        if (a.isVerified && !b.isVerified) return -1;
        if (!a.isVerified && b.isVerified) return 1;
        return 0;
      }
      return 0;
    });

    return result;
  }, [searchQuery, filters, sortOption]);

  const stats = {
    total: filteredProviders.length,
    verified: filteredProviders.filter(p => p.isVerified).length,
    available: filteredProviders.filter(p => p.availability === 'available').length
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <PageHeader 
        title="সার্ভিস প্রোভাইডার খুঁজুন"
        description="চুয়াডাঙ্গার আপনার এলাকার বিশ্বস্ত সার্ভিস প্রোভাইডার, দক্ষ কর্মী ও জরুরি সেবা সহজেই খুঁজে নিন।"
        breadcrumb="হোম / সার্ভিস খুঁজুন"
      />

      <ServiceSearchHeader 
        onSearch={handleSearch}
        onQuickCategory={handleQuickCategory}
      />

      <Container className="py-12 flex-1">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-80 shrink-0">
            <ServiceFilterSidebar 
              onFilterChange={setFilters}
              activeFilters={filters}
              onReset={resetFilters}
            />
            <div className="mt-8">
              <ServiceRequestCTA />
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="mb-6 lg:hidden flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200">
               <p className="text-sm font-bold text-slate-500">
                 ফলফল: <span className="text-slate-900">{stats.total} জন</span>
               </p>
               <MobileServiceFilterSheet 
                 onFilterChange={setFilters}
                 activeFilters={filters}
                 onReset={resetFilters}
                 resultsCount={stats.total}
               />
            </div>

            <ServiceSortBar 
              onSortChange={setSortOption}
              resultCount={stats.total}
              verifiedCount={stats.verified}
              availableCount={stats.available}
            />

            <ServiceProviderGrid 
              providers={filteredProviders}
              onReset={resetFilters}
            />

            <div className="mt-12">
              <SafetyNotice />
            </div>

            <div className="mt-12 lg:hidden">
              <ServiceRequestCTA />
            </div>
          </main>
        </div>
      </Container>
    </div>
  );
}
