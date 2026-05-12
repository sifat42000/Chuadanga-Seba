import { Badge } from "@/src/components/ui/badge";

interface ServiceProfileSkillsProps {
  provider: any;
}

export default function ServiceProfileSkills({ provider }: ServiceProfileSkillsProps) {
  return (
    <div className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-slate-100 shadow-sm mb-8">
      <div className="mb-10">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-6 border-l-4 border-teal-500 pl-4">
          দক্ষতা ও সার্ভিস
        </h2>
        <div className="flex flex-wrap gap-3">
          {provider.skills.map((skill: string) => (
            <Badge 
              key={skill} 
              variant="secondary" 
              className="bg-slate-100 text-slate-700 hover:bg-teal-100 hover:text-teal-700 transition-colors px-4 py-2 rounded-xl text-sm font-bold border-none"
            >
              {skill}
            </Badge>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-extrabold text-slate-900 mb-4">কাজের বিবরণ</h2>
        <p className="text-lg text-slate-600 font-medium leading-relaxed whitespace-pre-line">
          {provider.fullDescription || provider.description}
        </p>
      </div>
    </div>
  );
}
