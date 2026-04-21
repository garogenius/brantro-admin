/**
 * =========================================================
 * SERVICE COVERAGE CONSTANTS
 * =========================================================
 */

/**
 * ---------------------------------------------------------
 * LABEL FORMATTER
 * ---------------------------------------------------------
 */
const formatLabel = (value?: string) => {
  if (!value) return "";
  return value
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (l) => l.toUpperCase());
};

/**
 * ---------------------------------------------------------
 * COVERAGE ENUM (OPTIONAL BUT RECOMMENDED)
 * ---------------------------------------------------------
 */
export enum ServiceCoverage {
  // GLOBAL / DIGITAL
  ONLINE = "ONLINE",
  GLOBAL = "GLOBAL",

  // NATIONAL
  NATIONWIDE = "NATIONWIDE",

  // REGIONAL
  WEST_AFRICA = "WEST_AFRICA",
  AFRICA = "AFRICA",

  // STATES
  ABIA = "ABIA",
  ADAMAWA = "ADAMAWA",
  AKWA_IBOM = "AKWA_IBOM",
  ANAMBRA = "ANAMBRA",
  BAUCHI = "BAUCHI",
  BAYELSA = "BAYELSA",
  BENUE = "BENUE",
  BORNO = "BORNO",
  CROSS_RIVER = "CROSS_RIVER",
  DELTA = "DELTA",
  EBONYI = "EBONYI",
  EDO = "EDO",
  EKITI = "EKITI",
  ENUGU = "ENUGU",
  GOMBE = "GOMBE",
  IMO = "IMO",
  JIGAWA = "JIGAWA",
  KADUNA = "KADUNA",
  KANO = "KANO",
  KATSINA = "KATSINA",
  KEBBI = "KEBBI",
  KOGI = "KOGI",
  KWARA = "KWARA",
  LAGOS = "LAGOS",
  NASARAWA = "NASARAWA",
  NIGER = "NIGER",
  OGUN = "OGUN",
  ONDO = "ONDO",
  OSUN = "OSUN",
  OYO = "OYO",
  PLATEAU = "PLATEAU",
  RIVERS = "RIVERS",
  SOKOTO = "SOKOTO",
  TARABA = "TARABA",
  YOBE = "YOBE",
  ZAMFARA = "ZAMFARA",
  FCT_ABUJA = "FCT_ABUJA",
}

/**
 * ---------------------------------------------------------
 * GROUPED COVERAGE
 * ---------------------------------------------------------
 */
export const SERVICE_COVERAGE_GROUPS = {
  GLOBAL: [ServiceCoverage.ONLINE, ServiceCoverage.GLOBAL],

  NATIONAL: [ServiceCoverage.NATIONWIDE],

  REGIONAL: [ServiceCoverage.WEST_AFRICA, ServiceCoverage.AFRICA],

  STATES: [
    ServiceCoverage.ABIA,
    ServiceCoverage.ADAMAWA,
    ServiceCoverage.AKWA_IBOM,
    ServiceCoverage.ANAMBRA,
    ServiceCoverage.BAUCHI,
    ServiceCoverage.BAYELSA,
    ServiceCoverage.BENUE,
    ServiceCoverage.BORNO,
    ServiceCoverage.CROSS_RIVER,
    ServiceCoverage.DELTA,
    ServiceCoverage.EBONYI,
    ServiceCoverage.EDO,
    ServiceCoverage.EKITI,
    ServiceCoverage.ENUGU,
    ServiceCoverage.GOMBE,
    ServiceCoverage.IMO,
    ServiceCoverage.JIGAWA,
    ServiceCoverage.KADUNA,
    ServiceCoverage.KANO,
    ServiceCoverage.KATSINA,
    ServiceCoverage.KEBBI,
    ServiceCoverage.KOGI,
    ServiceCoverage.KWARA,
    ServiceCoverage.LAGOS,
    ServiceCoverage.NASARAWA,
    ServiceCoverage.NIGER,
    ServiceCoverage.OGUN,
    ServiceCoverage.ONDO,
    ServiceCoverage.OSUN,
    ServiceCoverage.OYO,
    ServiceCoverage.PLATEAU,
    ServiceCoverage.RIVERS,
    ServiceCoverage.SOKOTO,
    ServiceCoverage.TARABA,
    ServiceCoverage.YOBE,
    ServiceCoverage.ZAMFARA,
    ServiceCoverage.FCT_ABUJA,
  ],
};

/**
 * ---------------------------------------------------------
 * GROUPED OPTIONS (BEST FOR UI)
 * ---------------------------------------------------------
 */
export const SERVICE_COVERAGE_GROUPED_OPTIONS = Object.entries(
  SERVICE_COVERAGE_GROUPS,
).map(([group, values]) => ({
  label: formatLabel(group),
  options: values.map((value) => ({
    value,
    label: formatLabel(value),
  })),
}));

/**
 * ---------------------------------------------------------
 * FLAT OPTIONS (IF NEEDED)
 * ---------------------------------------------------------
 */
export const SERVICE_COVERAGE_OPTIONS = Object.values(ServiceCoverage).map(
  (value) => ({
    value,
    label: formatLabel(value),
  }),
);

/**
 * ---------------------------------------------------------
 * HELPERS
 * ---------------------------------------------------------
 */
export const getCoverageLabel = (value?: ServiceCoverage | string) =>
  formatLabel(value);
