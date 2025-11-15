"use client";

import React from "react";
import { Form, InputGroup, Button } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";

interface SearchInputProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void; // callback when search is submitted
}

const SearchInput: React.FC<SearchInputProps> = ({
  placeholder = "Search...",
  value,
  onChange,
  onSearch,
}) => {
  return (
    <Form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
    >
      <InputGroup size="sm">
        <Form.Control
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />

        <Button type="submit" variant="outline-secondary" size="sm">
          <IconifyIcon icon="solar:magnifer-linear" />
        </Button>
      </InputGroup>
    </Form>
  );
};

export default SearchInput;
