
export const adminStats = [
  { id: 1, title: "মোট ব্যবহারকারী", value: "১,২৫০", description: "গত মাসে +১২%", icon: "Users", trend: "up" },
  { id: 2, title: "মোট সার্ভিস প্রোভাইডার", value: "৪৫০", description: "গত মাসে +৫%", icon: "Wrench", trend: "up" },
  { id: 3, title: "মোট চাকরির পোস্ট", value: "৩২০", description: "গত মাসে +৮%", icon: "Briefcase", trend: "up" },
  { id: 4, title: "মোট সার্ভিস অনুরোধ", value: "৮৯০", description: "গত মাসে +১৫%", icon: "Calendar", trend: "up" },
  { id: 5, title: "অপেক্ষমাণ অনুমোদন", value: "১৫", description: "জরুরি যাচাই প্রয়োজন", icon: "Clock", trend: "neutral" },
  { id: 6, title: "আজকের রিপোর্ট", value: "৩", description: "তদন্তাধীন", icon: "AlertTriangle", trend: "down" },
  { id: 7, title: "ফিচার্ড লিস্টিং", value: "২৫", description: "সক্রিয় প্যাকেজ", icon: "Star", trend: "neutral" },
  { id: 8, title: "মাসিক আয়", value: "৳১২,৫০০", description: "গত মাসে +১০%", icon: "Banknote", trend: "up" },
];

export const adminUsers = [
  { id: 1, name: "হাসান মাহমুদ", phone: "০১৭১১-২২২৩৩৩", email: "hasan@example.com", role: "সাধারণ ব্যবহারকারী", location: "চুয়াডাঙ্গা সদর", status: "সক্রিয়", joinedAt: "১২ মে ২০২৪" },
  { id: 2, name: "রহিম উদ্দিন", phone: "০১৭১২-৩৩৩৪৪৪", email: "rahim@example.com", role: "সার্ভিস প্রোভাইডার", location: "চুয়াডাঙ্গা সদর", status: "সক্রিয়", joinedAt: "১০ মে ২০২৪" },
  { id: 3, name: "করিম হোসেন", phone: "০১৭১৩-৪৪৪৫৫৫", email: "karim@example.com", role: "নিয়োগদাতা", location: "আলমডাঙ্গা", status: "ব্লকড", joinedAt: "০৫ মে ২০২৪" },
  { id: 4, name: "মোসাঃ লিপি খাতুন", phone: "০১৭১৪-৫৫৫৬৬৬", email: "lipi@example.com", role: "সাধারণ ব্যবহারকারী", location: "দামুড়হুদা", status: "সক্রিয়", joinedAt: "০১ মে ২০২৪" },
  { id: 5, name: "জাকির হোসেন", phone: "০১৭১৫-৬৬৬৭৭৭", email: "zakir@example.com", role: "সার্ভিস প্রোভাইডার", location: "জীবননগর", status: "অপেক্ষমাণ", joinedAt: "২৮ এপ্রিল ২০২৪" },
];

export const adminWorkers = [
  { id: 1, name: "রহিম উদ্দিন", category: "ইলেকট্রিশিয়ান", location: "চুয়াডাঙ্গা সদর", phone: "০১৭১১-২২২৩৩৩", rating: "৪.৮", verification: "ভেরিফায়েড", status: "অনুমোদিত" },
  { id: 2, name: "আব্দুল আজিজ", category: "প্লাম্বার", location: "চুয়াডাঙ্গা শহর", phone: "০১৭১২-৪৪৪৫৫৫", rating: "৪.৫", verification: "ফোন যাচাই", status: "অপেক্ষমাণ" },
  { id: 3, name: "মো: রফিক", category: "রাজমিস্ত্রী", location: "আলমডাঙ্গা", phone: "০১৭১৩-৬৬৬৭৭৭", rating: "৪.৯", verification: "ভেরিফায়েড", status: "অনুমোদিত" },
  { id: 4, name: "সেলিম মিয়া", category: "কাঠমিস্ত্রী", location: "দামুড়হুদা", phone: "০১৭১৪-৮৮৮৯৯৯", rating: "৪.২", verification: "অপেক্ষমাণ", status: "অপেক্ষমাণ" },
];

export const adminJobs = [
  { id: 1, title: "দোকানের সেলসম্যান প্রয়োজন", companyName: "রহমান ফ্যাশন হাউস", category: "সেলসম্যান", location: "চুয়াডাঙ্গা সদর", salary: "৳১০,০০০ - ৳১৫,০০০", deadline: "৩০ মে ২০২৪", status: "প্রকাশিত" },
  { id: 2, title: "হিসাব সহকারী", companyName: "গ্রিন ট্রেডার্স", category: "অ্যাকাউন্টিং", location: "দামুড়হুদা", salary: "৳১২,০০০ - ৳১৮,০০০", deadline: "২৫ মে ২০২৪", status: "অপেক্ষমাণ" },
  { id: 3, title: "ডেলিভারি রাইডার", companyName: "চ্যানেল এক্সপ্রেস", category: "ডেলিভারি", location: "সব উপজেলা", salary: "৳৮,০০০ + কমিশন", deadline: "২০ মে ২০২৪", status: "প্রকাশিত" },
];

export const adminServiceRequests = [
  { id: 1, title: "ফ্যান মেরামতের জন্য লোক চাই", category: "ইলেকট্রনিক্স", customer: "জারিফ হোসেন", location: "চুয়াডাঙ্গা শহর", budget: "৳৫০০", urgency: "জরুরি", status: "অনুমোদিত" },
  { id: 2, title: "বেসিন লিক ঠিক করতে হবে", category: "প্লাম্বিং", customer: "মোছাঃ ফাতেমা", location: "আলমডাঙ্গা", budget: "৳৩০০", urgency: "স্বাভাবিক", status: "অপেক্ষমাণ" },
  { id: 3, title: "দেয়াল প্লাস্টার ও রং করা", category: "নির্মাণ", customer: "আব্দুস সামাদ", location: "চুয়াডাঙ্গা সদর", budget: "৳৫০০০", urgency: "স্বাভাবিক", status: "চলমান" },
];

export const adminCategories = [
  { id: 1, name: "ইলেকট্রিশিয়ান", type: "সার্ভিস", icon: "Zap", totalPosts: 120, status: "সক্রিয়" },
  { id: 2, name: "প্লাম্বার", type: "সার্ভিস", icon: "Droplets", totalPosts: 85, status: "সক্রিয়" },
  { id: 3, name: "সেলসম্যান", type: "চাকরি", icon: "ShoppingBag", totalPosts: 45, status: "সক্রিয়" },
  { id: 4, name: "ডেলিভারি", type: "চাকরি", icon: "Truck", totalPosts: 30, status: "সক্রিয়" },
];

export const adminLocations = [
  { id: 1, name: "চুয়াডাঙ্গা সদর", type: "উপজেলা", parent: "চুয়াডাঙ্গা", totalPosts: 450, status: "সক্রিয়" },
  { id: 2, name: "আলমডাঙ্গা", type: "উপজেলা", parent: "চুয়াডাঙ্গা", totalPosts: 320, status: "সক্রিয়" },
  { id: 3, name: "দামুড়হুদা", type: "উপজেলা", parent: "চুয়াডাঙ্গা", totalPosts: 210, status: "সক্রিয়" },
  { id: 4, name: "জীবননগর", type: "উপজেলা", parent: "চুয়াডাঙ্গা", totalPosts: 180, status: "সক্রিয়" },
  { id: 5, name: "চুয়াডাঙ্গা শহর", type: "শহর", parent: "চুয়াডাঙ্গা সদর", totalPosts: 280, status: "সক্রিয়" },
];

export const adminReviews = [
  { id: 1, reviewer: "জারিফ হোসেন", target: "রহিম উদ্দিন (ইলেকট্রিশিয়ান)", rating: 5, text: "খুব ভালো কাজ করেছেন। ব্যবহারও খুব সুন্দর ছিল।", date: "১০ মে ২০২৪", status: "প্রকাশিত" },
  { id: 2, reviewer: "মোছাঃ ফাতেমা", target: "আব্দুল আজিজ (প্লাম্বার)", rating: 4, text: "দ্রুত সমাধান করে দিয়েছেন। দাম একটু বেশি কিন্তু সন্তোষজনক।", date: "০৮ মে ২০২৪", status: "প্রকাশিত" },
];

export const adminReports = [
  { id: 1, type: "প্রোফাইল রিপোর্ট", target: "করিম হোসেন", reporter: "জারিফ হোসেন", reason: "ভুল তথ্য", date: "১২ মে ২০২৪", status: "নতুন" },
  { id: 2, type: "চাকরি রিপোর্ট", target: "সেলসম্যান নিয়োগ", reporter: "রফিক আহমেদ", reason: "স্প্যাম", date: "১০ মে ২০২৪", status: "রিভিউ চলছে" },
];

export const adminPayments = [
  { id: 1, customer: "রহিম উদ্দিন", package: "ভেরিফায়েড প্রোফাইল প্যাকেজ", amount: "৳৫০০", method: "বিকাশ", date: "১১ মে ২০২৪", status: "সফল" },
  { id: 2, customer: "রহমান ফ্যাশন হাউস", package: "ফিচার্ড চাকরি প্যাকেজ", amount: "৳১০০০", method: "নগদ", date: "০৯ মে ২০২৪", status: "অপেক্ষমাণ" },
];

export const adminFeaturedListings = [
  { id: 1, name: "রফিক (রাজমিস্ত্রী)", type: "সার্ভিস প্রোভাইডার", package: "গোল্ড প্লাস", start: "০১ মে ২০২৪", end: "০১ জুন ২০২৪", status: "চলমান" },
  { id: 2, name: "সেলসম্যান প্রয়োজন", type: "চাকরির পোস্ট", package: "সিলভার", start: "০৫ মে ২০২৪", end: "০৫ জুন ২০২৪", status: "চলমান" },
];

export const adminActivities = [
  { id: 1, action: "প্রোফাইল অনুমোদন", target: "রহিম উদ্দিন", time: "২ ঘণ্টা আগে", admin: "মুসা আমান" },
  { id: 2, action: "নতুন ক্যাটাগরি যোগ", target: "মেকানিক", time: "৪ ঘণ্টা আগে", admin: "মুসা আমান" },
  { id: 3, action: "রিপোর্ট সমাধান", target: "রিপোর্ট #১২৩৪", time: "১ দিন আগে", admin: "মুসা আমান" },
];

export const moderationQueue = [
  { id: 1, type: "সার্ভিস প্রোফাইল", title: "আব্দুল আজিজ (প্লাম্বার)", time: "৫ ঘণ্টা আগে", status: "অপেক্ষমাণ" },
  { id: 2, type: "চাকরির পোস্ট", title: "হিসাব সহকারী নিয়োগ", time: "৮ ঘণ্টা আগে", status: "অপেক্ষমাণ" },
  { id: 3, type: "নতুন রিপোর্ট", title: "ভুয়া প্রোফাইল অভিযোগ", time: "১০ ঘণ্টা আগে", status: "নতুন" },
];
