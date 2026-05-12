import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import { Input } from "@/src/components/ui/input";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator
} from "@/src/components/ui/dropdown-menu";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Search, MoreVertical, Filter, Download } from "lucide-react";
import EmptyState from "../common/EmptyState";

interface Column {
  header: string;
  accessorKey: string;
  render?: (row: any) => React.ReactNode;
}

interface AdminDataTableProps {
  title: string;
  description?: string;
  columns: Column[];
  data: any[];
  searchPlaceholder?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  onSearch?: (term: string) => void;
}

export default function AdminDataTable({
  title,
  description,
  columns,
  data,
  searchPlaceholder = "খুঁজুন...",
  emptyTitle = "কোনো তথ্য পাওয়া যায়নি",
  emptyDescription = "আপনার সার্চ বা ফিল্টার পরিবর্তন করে দেখুন।",
  onSearch
}: AdminDataTableProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch?.(value);
  };

  return (
    <Card className="border-slate-200 shadow-sm rounded-[2.5rem] overflow-hidden">
      <CardHeader className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <CardTitle className="text-xl font-black text-slate-900">{title}</CardTitle>
          {description && <p className="text-sm text-slate-500 font-medium mt-1">{description}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input 
              placeholder={searchPlaceholder} 
              value={searchTerm}
              onChange={handleSearch}
              className="pl-10 h-11 rounded-2xl border-slate-200 outline-none focus:ring-2 focus:ring-teal-500 transition-all font-medium"
            />
          </div>
          <Button variant="outline" className="h-11 rounded-2xl gap-2 border-slate-200 hover:bg-slate-50 font-bold">
            <Filter className="h-4 w-4" />
            ফিল্টার
          </Button>
          <Button variant="outline" className="h-11 w-11 p-0 rounded-2xl border-slate-200 hover:bg-slate-50">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="border-slate-100 hover:bg-transparent">
                {columns.map((col, i) => (
                  <TableHead key={i} className="text-slate-500 font-black text-xs uppercase tracking-wider py-5 px-6">
                    {col.header}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.length > 0 ? (
                data.map((row, rowIndex) => (
                  <TableRow key={row.id || rowIndex} className="border-slate-100 hover:bg-slate-50/50 transition-colors group">
                    {columns.map((col, colIndex) => (
                      <TableCell key={colIndex} className="py-4 px-6 text-sm text-slate-700 font-medium">
                        {col.render ? col.render(row) : row[col.accessorKey]}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-96">
                    <EmptyState 
                      title={emptyTitle} 
                      description={emptyDescription}
                    />
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
