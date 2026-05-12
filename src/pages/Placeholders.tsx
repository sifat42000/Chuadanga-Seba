import React from 'react';

interface PagePlaceholderProps {
  title: string;
  description: string;
}

const PagePlaceholder: React.FC<PagePlaceholderProps> = ({ title, description }) => {
  return (
    <div className="p-8">
      <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm text-center">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">{title}</h1>
        <p className="text-slate-500 font-medium">{description}</p>
        <div className="mt-8 p-12 border-2 border-dashed border-slate-100 rounded-2xl text-slate-400 font-bold">
          পেজটি শীঘ্রই কাজ শুরু করবে...
        </div>
      </div>
    </div>
  );
};

// Public Pages
export const AboutPage = () => <PagePlaceholder title="আমাদের সম্পর্কে" description="আমাদের লক্ষ্য ও উদ্দেশ্য সম্পর্কে জানুন।" />;
export const ContactPage = () => <PagePlaceholder title="যোগাযোগ" description="যেকোনো প্রয়োজনে আমাদের সাথে যোগাযোগ করুন।" />;
export const BlogPage = () => <PagePlaceholder title="ব্লগ ও টিপস" description="কাজের টিপস ও বিভিন্ন খবর পড়ুন।" />;
export const PrivacyPage = () => <PagePlaceholder title="প্রাইভেসি পলিসি" description="আপনার তথ্যের নিরাপত্তা সম্পর্কে জানুন।" />;
export const TermsPage = () => <PagePlaceholder title="শর্তাবলি" description="প্ল্যাটফর্ম ব্যবহারের নিয়ম ও শর্তাবলি।" />;

// Listings
export const ServicesPage = () => <PagePlaceholder title="সার্ভিস খুঁজুন" description="আপনার এলাকার বিশ্বস্ত সার্ভিস প্রোভাইডার খুঁজে নিন।" />;
export const WorkersPage = () => <PagePlaceholder title="কর্মী খুঁজুন" description="দক্ষ ও অভিজ্ঞ কর্মীদের তালিকা দেখুন।" />;

// Details (Dynamic placeholders)
export const ServiceDetailsPage = () => <PagePlaceholder title="সার্ভিস ডিটেইলস" description="সার্ভিস প্রোভাইডারের বিস্তারিত তথ্য।" />;

// Forms
export const PostJobPage = () => <PagePlaceholder title="চাকরির বিজ্ঞপ্তি দিন" description="আপনার ব্যবসার জন্য সেরা কর্মী খুঁজে নিতে বিজ্ঞপ্তি দিন।" />;
export const PostServiceNeedPage = () => <PagePlaceholder title="সার্ভিস অনুরোধ করুন" description="আপনার যে সার্ভিস প্রয়োজন তা পোস্ট করুন।" />;
export const CreateWorkerProfilePage = () => <PagePlaceholder title="সার্ভিস প্রোফাইল" description="আপনার দক্ষতাকে সবার সামনে তুলে ধরুন।" />;

// Dashboards
export const UserDashboardHome = () => <PagePlaceholder title="ব্যবহারকারী ড্যাশবোর্ড" description="আপনার একাউন্টের সাম্প্রতিক কর্মকাণ্ড দেখুন।" />;
export const WorkerDashboardHome = () => <PagePlaceholder title="কর্মী ড্যাশবোর্ড" description="আপনার সার্ভিস ও বুকিং অনুরোধ পরিচালনা করুন।" />;
export const EmployerDashboardHome = () => <PagePlaceholder title="নিয়োগদাতা ড্যাশবোর্ড" description="আপনার চাকরির বিজ্ঞপ্তি ও আবেদনসমূহ দেখুন।" />;
export const AdminDashboardHome = () => <PagePlaceholder title="অ্যাডমিন প্যানেল" description="পুরো প্ল্যাটফর্মের পরিসংখ্যান ও ব্যবস্থাপনা।" />;

// Admin Pages
export const AdminUsersPage = () => <PagePlaceholder title="ব্যবহারকারী ব্যবস্থাপনা" description="প্ল্যাটফর্মের সকল ব্যবহারকারী দেখুন ও পরিচালনা করুন।" />;
export const AdminWorkersPage = () => <PagePlaceholder title="কর্মী ভেরিফিকেশন" description="কর্মী প্রোফাইল যাচাই ও অনুমোদন করুন।" />;

// 404
export const NotFoundPage = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
    <h1 className="text-6xl font-bold text-teal-600 mb-4">৪০৪</h1>
    <h2 className="text-2xl font-bold text-slate-800 mb-2">পৃষ্ঠা পাওয়া যায়নি</h2>
    <p className="text-slate-500 mb-8">আপনি যে পৃষ্ঠাটি খুঁজছেন সেটি পাওয়া যায়নি অথবা সরানো হয়েছে।</p>
    <a href="/" className="px-8 py-3 bg-teal-600 text-white rounded-xl font-bold shadow-lg">হোমে ফিরে যান</a>
  </div>
);
