"use client";

import React from "react";
import EmptyState from "@/components/EmptyState";

export default function MessageEmptyState() {
  return (
    <div>
      <EmptyState
        title="No Messages Found"
        message="You have no contact messages yet. New messages will appear here."
        icon="solar:letter-linear"
        height={320}
      />
    </div>
  );
}
