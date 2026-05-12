import React from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import ProfileSummaryCard from "@/src/components/dashboard/ProfileSummaryCard";
import ProfileEditForm from "@/src/components/dashboard/ProfileEditForm";

export default function ProfilePage() {
  const userData = {
    fullName: "হাসান মাহমুদ",
    phone: "০১৭১১-২২৩৩৪৪",
    email: "hasan@example.com",
    location: "চুয়াডাঙ্গা সদর",
    address: "কোর্টপাড়া, চুয়াডাঙ্গা সদর",
    role: "সাধারণ ব্যবহারকারী"
  };

  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="আমার প্রোফাইল" 
        description="আপনার ব্যক্তিগত তথ্য এবং যোগাযোগের ঠিকানা পরিচালনা করুন।"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1">
          <ProfileSummaryCard 
            name={userData.fullName}
            role={userData.role}
            location={userData.location}
            phone={userData.phone}
            email={userData.email}
            isVerified={true}
          />
          
          <div className="mt-6 p-6 rounded-2xl bg-indigo-50 border border-indigo-100 italic text-sm text-indigo-700">
            "আপনার সঠিক তথ্য সার্ভিস প্রোভাইডারদের সাথে যোগাযোগের সময় বিশ্বাস বাড়াতে সাহায্য করে।"
          </div>
        </div>

        <div className="lg:col-span-2">
          <ProfileEditForm initialData={userData} />
        </div>
      </div>
    </div>
  );
}
