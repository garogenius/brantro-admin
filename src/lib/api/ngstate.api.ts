import axios from "axios";
import naija from "naija-state-local-government";
import { NIGERIA_STATES } from "@/types/location.model";
import { NIGERIA_LGAS } from "@/types/nigeria-lgas";

export const NGStateAPI = {
  listCountries: async (): Promise<{ label: string; value: string }[]> => {
    try {
      const res = await axios.get("https://restcountries.com/v3.1/all?fields=name");
      const data = res.data || [];
      return (data as any[])
        .map((c: any) => ({ label: c?.name?.common as string, value: c?.name?.common as string }))
        .filter((c) => c.label && c.value)
        .sort((a, b) => a.label.localeCompare(b.label));
    } catch (e) {
      return [{ label: "Nigeria", value: "Nigeria" }];
    }
  },

  listStates: async (country: string): Promise<{ label: string; value: string }[]> => {
    try {
      if (country === "Nigeria") {
        const states: string[] = (naija?.states?.() as string[]) || [];
        const opts = states.map((s) => ({ label: s, value: s })).sort((a, b) => a.label.localeCompare(b.label));
        if (opts.length) return opts;
      }
      const res = await axios.post("https://countriesnow.space/api/v0.1/countries/states", { country });
      const states = (res?.data?.data?.states ?? []) as any[];
      const opts = states
        .map((s: any) => ({ label: s?.name as string, value: s?.name as string }))
        .filter((s) => s.label && s.value)
        .sort((a, b) => a.label.localeCompare(b.label));
      if ((!opts || opts.length === 0) && country === "Nigeria") {
        return NIGERIA_STATES.map((n) => ({ label: n, value: n }));
      }
      return opts;
    } catch (e) {
      if (country === "Nigeria") {
        const states: string[] = (naija?.states?.() as string[]) || [];
        if (states.length) return states.map((s) => ({ label: s, value: s }));
        return NIGERIA_STATES.map((n) => ({ label: n, value: n }));
      }
      return [];
    }
  },

  listCities: async (country: string, state: string): Promise<{ label: string; value: string }[]> => {
    try {
      if (country === "Nigeria") {
        const allStates: string[] = (naija?.states?.() as string[]) || [];
        const normalized = state?.trim();
        const lower = normalized?.toLowerCase();
        const aliasMap: Record<string, string[]> = {
          fct: ["fct", "abuja", "federal capital territory"],
          abuja: ["abuja", "fct", "federal capital territory"],
        };
        const aliases = aliasMap[lower || ""] || [];
        const candidates = [normalized, ...aliases].filter(Boolean) as string[];

        const match = allStates.find((s) => s?.toLowerCase() === lower)
          || allStates.find((s) => s?.toLowerCase().includes(lower || ""))
          || candidates.map((c) => allStates.find((s) => s?.toLowerCase() === c.toLowerCase())).find(Boolean)
          || candidates.map((c) => allStates.find((s) => s?.toLowerCase().includes(c.toLowerCase()))).find(Boolean)
          || normalized;

        const fromLib: any = (naija as any)?.lgas?.(match);
        const toArray = (v: any): string[] => Array.isArray(v) ? v : (v && Array.isArray(v.lgas) ? v.lgas : []);
        const lgasTryMatch: string[] = toArray(fromLib);
        if (lgasTryMatch?.length) {
          return lgasTryMatch.map((n) => ({ label: n, value: n })).sort((a, b) => a.label.localeCompare(b.label));
        }
      }
      const res = await axios.post("https://countriesnow.space/api/v0.1/countries/state/cities", { country, state });
      const cities = (res?.data?.data ?? []) as any[];
      const opts = cities
        .map((c: any) => ({ label: String(c), value: String(c) }))
        .filter((c) => c.label && c.value)
        .sort((a, b) => a.label.localeCompare(b.label));
      if ((!opts || opts.length === 0) && country === "Nigeria") {
        const normalized = state?.trim();
        const fromLocal: any = NIGERIA_LGAS[normalized as string];
        const toArray = (v: any): string[] => Array.isArray(v) ? v : (v && Array.isArray(v.lgas) ? v.lgas : []);
        const fallback = toArray(fromLocal);
        return fallback.map((n) => ({ label: n, value: n }));
      }
      return opts;
    } catch (e) {
      if (country === "Nigeria") {
        const normalized = state?.trim();
        const fromLocal: any = NIGERIA_LGAS[normalized as string];
        const toArray = (v: any): string[] => Array.isArray(v) ? v : (v && Array.isArray(v.lgas) ? v.lgas : []);
        const fallback = toArray(fromLocal);
        return fallback.map((n) => ({ label: n, value: n }));
      }
      return [];
    }
  },
};
