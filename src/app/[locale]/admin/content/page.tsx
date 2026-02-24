"use client";

import { useState, useEffect } from "react";
import { DataTable } from "@/components/data/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { createColumnHelper } from "@tanstack/react-table";
import { Plus, Pencil, Loader2 } from "lucide-react";

/* ─── Types ─── */

interface ContentBlock {
  id: string;
  page: string;
  section: string;
  type: string;
  contentEn: string;
  isPublished: boolean;
}

/* ─── Columns ─── */

const columnHelper = createColumnHelper<ContentBlock>();

const columns = [
  columnHelper.accessor("page", {
    header: "Page",
    cell: (info) => (
      <span className="font-medium capitalize text-noir">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("section", {
    header: "Section",
    cell: (info) => (
      <span className="capitalize text-charcoal-600">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("type", {
    header: "Type",
    cell: (info) => (
      <Badge variant="default">{info.getValue()}</Badge>
    ),
  }),
  columnHelper.accessor("contentEn", {
    header: "Content Preview",
    cell: (info) => (
      <span className="max-w-xs truncate text-sm text-charcoal-600">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("isPublished", {
    header: "Published",
    cell: (info) =>
      info.getValue() ? (
        <Badge variant="success">Published</Badge>
      ) : (
        <Badge variant="warning">Draft</Badge>
      ),
  }),
  columnHelper.display({
    id: "actions",
    header: "Actions",
    cell: () => (
      <Button variant="ghost" size="sm">
        <Pencil className="h-3.5 w-3.5" />
        Edit
      </Button>
    ),
  }),
];

export default function ContentPage() {
  const [blocks, setBlocks] = useState<ContentBlock[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((data: ContentBlock[]) => {
        setBlocks(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="size-8 animate-spin text-gold-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-noir">
            Content Management
          </h1>
          <p className="mt-1 font-body text-sm text-charcoal-500">
            Manage all text content, media, and translations across the platform
          </p>
        </div>
        <Button variant="primary" size="md">
          <Plus className="h-4 w-4" />
          Add Content Block
        </Button>
      </div>

      {/* Data Table */}
      <DataTable columns={columns} data={blocks} />
    </div>
  );
}
