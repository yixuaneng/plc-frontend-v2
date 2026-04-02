export const inventoryRows = [
  {
    id: 1,
    sku: "TRG-09-BLK",
    name: "Tactical Response Glove",
    category: "Protection",
    price: "24.99",
    stock: "450",
    validation: "Ready",
    severity: "success",
  },
  {
    id: 2,
    sku: "NFS-ALPHA-01",
    name: "Nomex Flight Suit",
    category: "Apparel",
    price: "189.50",
    stock: "12",
    validation: "Duplicate SKU Found",
    severity: "warning",
  },
  {
    id: 3,
    sku: "HV-MAX-L",
    name: "Enter product name",
    category: "Safety",
    price: "15.00",
    stock: "1200",
    validation: "Name is required",
    severity: "error",
  },
  {
    id: 4,
    sku: "ERR-X",
    name: "Broken Logic Unit",
    category: "Repair",
    price: "abc",
    stock: "-5",
    validation: "Price must be numeric",
    severity: "error",
  },
  {
    id: 5,
    sku: "KNP-PRO-1",
    name: "Heavy Duty Knee Pad",
    category: "Protection",
    price: "45.00",
    stock: "85",
    validation: "Ready",
    severity: "success",
  },
];

export const dashboardStats = [
  { label: "Products queued", value: "128" },
  { label: "Valid rows", value: "112" },
  { label: "Warnings", value: "12" },
  { label: "Errors", value: "4" },
];

export const recentActions = [
  "CSV inventory_q4_final.xlsx scanned and mapped successfully.",
  "17 product rows still require manufacturer selection.",
  "Broadcast newsletter draft ready for internal review.",
  "2 approvals are pending for pricing changes.",
];
