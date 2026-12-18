import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/components/ui/shared/site-navigation";
import { BRANCHES, type Branch } from "@/lib/branches";

/**
 * Branch filter chips.
 * Plain links -> no client JavaScript, and the URL stays shareable.
 */
export default function BranchFilter({
  activeBranch,
}: {
  activeBranch: Branch | null;
}) {
  return (
    <nav aria-label="Filter services by branch" className="flex flex-wrap gap-2">
      <Button
        size="sm"
        variant={activeBranch ? "outline" : "default"}
        nativeButton={false}
        render={<Link href={ROUTES.services} />}
      >
        All branches
      </Button>

      {BRANCHES.map((branch) => (
        <Button
          key={branch}
          size="sm"
          variant={activeBranch === branch ? "default" : "outline"}
          nativeButton={false}
          render={<Link href={`${ROUTES.services}?branch=${branch}`} />}
        >
          {branch}
        </Button>
      ))}
    </nav>
  );
}
