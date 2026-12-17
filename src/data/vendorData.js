export const vendorProfile = {
  cartId: "EC001",
  vendorName: "Ravi's Dosa Cart",
  operator: "Ravi Kumar",
  location: "Infopark Phase 1, Kochi",
  shiftStart: "07:00 AM",
};

export const initialOrders = [
  {
    id: "EC1031",
    items: ["Ghee Roast Dosa x1", "Filter Coffee x2"],
    total: 115,
    status: "pending",
    time: "11:18 AM",
    payment: "UPI Paid",
    note: "Extra crisp dosa, less sugar in coffee",
  },
  {
    id: "EC1030",
    items: ["Masala Dosa x2", "Masala Chai x1"],
    total: 95,
    status: "pending",
    time: "11:12 AM",
    payment: "UPI Paid",
    note: "Pack chutney separately",
  },
  {
    id: "EC1029",
    items: ["Paneer Kathi Roll x1", "Sulaimani Mint Tea x1"],
    total: 90,
    status: "pending",
    time: "11:06 AM",
    payment: "UPI Paid",
    note: "No pickled onions",
  },
  {
    id: "EC1028",
    items: ["Vada Pav x3", "Masala Chai x2"],
    total: 105,
    status: "pending",
    time: "10:58 AM",
    payment: "UPI Paid",
    note: "Extra green chutney",
  },
  {
    id: "EC1027",
    items: ["Eco Millet Bowl x1", "Filter Coffee x1"],
    total: 85,
    status: "completed",
    time: "10:49 AM",
    payment: "UPI Paid",
    note: "Dine at cart counter",
  },
  {
    id: "EC1026",
    items: ["Masala Dosa x2", "Chai x1"],
    total: 95,
    status: "completed",
    time: "10:42 AM",
    payment: "UPI Paid",
    note: "Standard leaf wrap",
  },
  {
    id: "EC1025",
    items: ["Idli Sambar x2", "Filter Coffee x2"],
    total: 110,
    status: "completed",
    time: "10:25 AM",
    payment: "UPI Paid",
    note: "Hot sambar on the side",
  },
  {
    id: "EC1024",
    items: ["Pazham Pori x2", "Sulaimani Mint Tea x2"],
    total: 100,
    status: "completed",
    time: "10:08 AM",
    payment: "Cash",
    note: "Fresh batch",
  },
  {
    id: "EC1023",
    items: ["Appam & Veg Stew x2", "Masala Chai x2"],
    total: 130,
    status: "completed",
    time: "09:44 AM",
    payment: "UPI Paid",
    note: "Delivered at cart",
  },
];

export const sensorData = {
  beforeSmoke: 420,
  afterSmoke: 95,
  unit: "AQI",
  beforeTemp: 42,
  afterTemp: 29,
  unit2: "°C",
  waterLevel: 68, // percentage
  wasteLevel: 34, // percentage
  fanStatus: "ON",
  barrierTemp: 38,
};

export const hourlyOrders = [
  { hour: "7 AM", orders: 4 },
  { hour: "8 AM", orders: 9 },
  { hour: "9 AM", orders: 14 },
  { hour: "10 AM", orders: 12 },
  { hour: "11 AM", orders: 8 },
  { hour: "12 PM", orders: 11 },
  { hour: "1 PM", orders: 15 },
  { hour: "2 PM", orders: 7 },
];

export const initialMaintenance = [
  {
    id: "m1",
    task: "Rinse grease filter",
    detail: "last done 4 days ago",
    priority: "due",
    done: false,
  },
  {
    id: "m2",
    task: "Wipe air-curtain intake nozzle",
    detail: "last done 2 days ago",
    priority: "upcoming",
    done: false,
  },
  {
    id: "m3",
    task: "Sanitize organic waste bin",
    detail: "last done yesterday",
    priority: "ok",
    done: false,
  },
  {
    id: "m4",
    task: "Calibrate AQI optical sensor",
    detail: "checked 7 days ago",
    priority: "ok",
    done: true,
  },
];
