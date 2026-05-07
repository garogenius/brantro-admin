"use client";

import React from "react";
import EmptyState from "@/components/EmptyState";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Button } from "react-bootstrap";

interface FAQEmptyStateProps {
  isAdmin?: boolean;
  onAdd: () => void;
}

export default function FAQEmptyState({ isAdmin = false, onAdd }: FAQEmptyStateProps) {
  return (
    <div>
      <EmptyState
        title="No FAQs Found"
        message={isAdmin ? "Start by creating your first FAQ to assist users." : "There are currently no FAQs available."}
        icon="solar:chat-round-dots-linear"
        height={320}
      />

      {isAdmin && (
        <div className="text-center mt-3">
          <Button 
            size="sm" 
            onClick={onAdd}
            style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
          >
            <IconifyIcon icon="solar:add-square-bold-duotone" className="me-1" />
            Add FAQ
          </Button>
        </div>
      )}
    </div>
  );
}
