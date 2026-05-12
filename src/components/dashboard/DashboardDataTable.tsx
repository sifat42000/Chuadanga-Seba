import React from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/src/components/ui/table";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import EmptyState from "@/src/components/common/EmptyState";

interface Column {
  header: string;
  accessorKey: string;
  render?: (row: any) => React.ReactNode;
}

interface DashboardDataTableProps {
  title: string;
  description?: string;
  columns: Column[];
  data: any[];
  emptyTitle: string;
  emptyDescription: string;
  actionButton?: {
    text: string;
    link: string;
  };
}

export default function DashboardDataTable({ 
  title, 
  description, 
  columns, 
  data, 
  emptyTitle, 
  emptyDescription,
  actionButton
}: DashboardDataTableProps) {
  return (
    <Card className="border-slate-200 shadow-sm overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-slate-50">
        <div>
          <CardTitle className="text-lg">{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        {actionButton && (
          <Button variant="ghost" size="sm" asChild className="text-primary hover:text-primary hover:bg-primary/5">
            <Link to={actionButton.link} className="flex items-center">
              সব দেখুন
              <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </Button>
        )}
      </CardHeader>
      <CardContent className="p-0">
        {data.length > 0 ? (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  {columns.map((col, i) => (
                    <TableHead key={i} className="text-xs font-bold uppercase tracking-wider h-10 px-6">
                      {col.header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((row, i) => (
                  <TableRow key={i} className="hover:bg-slate-50/50">
                    {columns.map((col, j) => (
                      <TableCell key={j} className="px-6 py-4">
                        {col.render ? col.render(row) : row[col.accessorKey]}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="py-12">
            <EmptyState 
              title={emptyTitle} 
              description={emptyDescription}
              actionLabel={actionButton?.text}
              actionLink={actionButton?.link}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
