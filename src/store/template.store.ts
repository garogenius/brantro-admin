import { create } from "zustand";
import { Template } from "@/types/template.model";
import { Filter } from "@/types/filter.model";

interface TemplateStore {
  templates: Template[];
  template?: Template;
  loading: boolean;
  fetching: boolean;
  currentPage: number;
  totalPages: number;
  search: string;
  filter?: Filter;

  setTemplates: (data: Template[]) => void;
  setTemplate: (data?: Template) => void;
  setFetching: (v: boolean) => void;
  setLoading: (v: boolean) => void;
  setCurrentPage: (page: number) => void;
  setTotalPages: (total: number) => void;
  setSearch: (q: string) => void;
  setFilter: (f?: Filter) => void;
}

export const useTemplateStore = create<TemplateStore>((set) => ({
  templates: [],
  template: undefined,
  loading: false,
  fetching: false,
  currentPage: 0,
  totalPages: 1,
  search: "",
  filter: undefined,

  setTemplates: (data) => set({ templates: data }),
  setTemplate: (data) => set({ template: data }),
  setFetching: (v) => set({ fetching: v }),
  setLoading: (v) => set({ loading: v }),
  setCurrentPage: (page) => set({ currentPage: page }),
  setTotalPages: (t) => set({ totalPages: t }),
  setSearch: (q) => set({ search: q }),
  setFilter: (f) => set({ filter: f }),
}));
