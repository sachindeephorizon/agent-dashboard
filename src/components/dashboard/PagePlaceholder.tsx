import { type LucideIcon } from "lucide-react";
import { BackButton } from "@/components/ui/BackButton";

interface PagePlaceholderProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function PagePlaceholder({ icon: Icon, title, description }: PagePlaceholderProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-center p-8">
      <div className="absolute top-4 left-6">
        <BackButton href="/dashboard" />
      </div>
      <div className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center">
        <Icon className="w-8 h-8 text-zinc-400" />
      </div>
      <div>
        <h2 className="text-xl font-semibold text-zinc-100">{title}</h2>
        <p className="text-sm text-zinc-500 mt-1 max-w-md">{description}</p>
      </div>
    </div>
  );
}
