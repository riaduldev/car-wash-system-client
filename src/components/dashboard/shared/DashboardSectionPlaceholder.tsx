import type { LucideIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type DashboardSectionPlaceholderProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export default function DashboardSectionPlaceholder({
  title,
  description,
  icon: Icon,
}: DashboardSectionPlaceholderProps) {
  return (
    <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Icon className="size-4" aria-hidden />
            </span>
            {title}
          </CardTitle>
          <CardDescription>
            This section is scaffolded and protected by role. Build the
            feature here when you are ready.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Coming soon.</p>
        </CardContent>
      </Card>
    </div>
  );
}
