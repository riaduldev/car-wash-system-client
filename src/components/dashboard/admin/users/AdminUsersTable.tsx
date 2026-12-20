"use client";

import { format } from "date-fns";
import { UserRound } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { UserRecord } from "@/lib/api/users";
import { getInitials } from "@/lib/initials";
import { getUserRoleLabel } from "@/lib/roles";
import ChangeRoleDialog from "./ChangeRoleDialog";

type AdminUsersTableProps = {
  users: UserRecord[];
  /** The signed-in admin - their own row cannot be changed. */
  currentUserId: string;
};

/** All users, with a role-change action per row. */
export default function AdminUsersTable({
  users,
  currentUserId,
}: AdminUsersTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>All users</CardTitle>
        <CardDescription>
          {users.length === 0
            ? "Registered users will be listed here."
            : `${users.length} registered user${users.length === 1 ? "" : "s"}.`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {users.length === 0 ? (
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <UserRound aria-hidden />
              </EmptyMedia>
              <EmptyTitle>No users found</EmptyTitle>
              <EmptyDescription>
                Users appear here as soon as they create an account.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead className="hidden sm:table-cell">Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="hidden md:table-cell">Branch</TableHead>
                <TableHead className="hidden lg:table-cell">Joined</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => {
                const isSelf = user.id === currentUserId;

                return (
                  <TableRow key={user.id}>
                    <TableCell>
                      <span className="flex items-center gap-3">
                        <Avatar>
                          {user.image && <AvatarImage src={user.image} alt="" />}
                          <AvatarFallback>
                            {getInitials(user.name) ?? (
                              <UserRound className="size-4" aria-hidden />
                            )}
                          </AvatarFallback>
                        </Avatar>
                        <span className="min-w-0">
                          <span className="block max-w-40 truncate font-medium">
                            {user.name}
                          </span>
                          <span className="block max-w-40 truncate text-xs text-muted-foreground sm:hidden">
                            {user.email}
                          </span>
                        </span>
                      </span>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground sm:table-cell">
                      {user.email}
                    </TableCell>
                    <TableCell>
                      <RoleBadge role={user.role} />
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {user.branch ?? "—"}
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground lg:table-cell">
                      {user.createdAt
                        ? format(new Date(user.createdAt), "d MMM yyyy")
                        : "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      {isSelf ? (
                        <span className="text-xs text-muted-foreground">
                          This is you
                        </span>
                      ) : (
                        <ChangeRoleDialog user={user} />
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}

function RoleBadge({ role }: { role: UserRecord["role"] }) {
  const variant =
    role === "admin"
      ? "default"
      : role === "branchManager"
        ? "secondary"
        : "outline";

  return <Badge variant={variant}>{getUserRoleLabel(role)}</Badge>;
}
