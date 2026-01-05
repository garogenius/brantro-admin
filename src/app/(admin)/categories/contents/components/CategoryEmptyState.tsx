"use client";

import React from "react";
import EmptyState from "@/components/EmptyState";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Button } from "react-bootstrap";

export default function CategoryEmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div>
      <EmptyState
        title="No Categories Found"
        message="Start by creating your first category to organize templates and locations."
        icon="solar:folder-open-linear"
        height={320}
      />

      <div className="text-center mt-3">
        <Button 
          size="sm" 
          onClick={onAdd}
          style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
        >
          <IconifyIcon icon="solar:add-square-bold-duotone" className="me-1" />
          Add Category
        </Button>
      </div>
    </div>
  );
}
