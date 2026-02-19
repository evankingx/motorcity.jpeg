/*THIS IS MY FILE IMPORTS*/
import {bmw,toyota,vw,audi,hyundai,nissan,mercedes,kia,ford,suzuki,mazda,volvo,rover,garage,} from "../assets";

/*THESE ARE MY NAVIGATION LINKS*/
export const navLinks = [
  {
    id: "about",
    title: "ABOUT",
  },
  {
    id: "location",
    title: "Location",
  },
  {
    id: "contact",
    title: "CONTACT",
  },
];

//THIS IS FOR CAR BRANDS
const carbrands = [
  {
    name: "BMW",
    icon: bmw,
  },
  {
    name: "VW",
    icon: vw,
  },
  {
    name: "AUDI",
    icon: audi,
  },
  {
    name: "toyota",
    icon: toyota,
  },
  {
    name: "HYUNDAI",
    icon: hyundai,
  },
  {
    name: "NISSAN",
    icon: nissan,
  },
  {
    name: "MERCEDES",
    icon: mercedes,
  },
  {
    name: "KIA",
    icon: kia,
  },
  {
    name: "FORD",
    icon: ford,
  },
  {
    name: "SUZUKI",
    icon: suzuki,
  },
  {
    name: "MAZDA",
    icon: mazda,
  },
  {
    name: "VOLVO",
    icon: volvo,
  },
  {
    name: "ROVER",
     icon: rover,
  },
];


const prices = [
  {
    package: "BASIC PACKAGE",
    package_price: "PRICE : R500",
    icon: garage,
    iconBg: "#000000",
    date: "1 MONTH SUBSCRIPTION",
    offers: [
      " 1 - 3 QUALITY SIGNALS DAILY FOR ONE MONTH",
      "SMALL ACCOUNT GROWTH",
      "SYNTHETICS AND GOLD SIGNALS",
      "COMMUNITY GROUP ACCESS WITH SUPPORT",
      "PRECISE ENTRIES"
    ],
  },
  {
    package: "INTERMEDIATE PACKAGE",
    package_price: "PRICE : R800",
    icon: garage,
    iconBg: "#000000",
    date: "2 MONTH SUBSCRIPTION",
    offers: [
      "1 - 3 QUALITY SIGNALS DAILY FOR TWO MONTHS",
      "SMALL ACCOUNT GROWTH",
      "SYNTHETICS AND GOLD SIGNALS",
      "VIP COMMUNITY GROUP ACCESS WITH SUPPORT",
      "CHART BREAKDOWNS AND ANALYSIS"
    ],
  },
  {
    package: "PRO PACKAGE",
    package_price: "PRICE : R1000",
    icon: garage,
    iconBg: "#000000",
    date: "3 MONTH SUBSCRIPTION",
    offers: [
      "1 - 3 QUALITY SIGNALS DAILY FOR THREE MONTHS",
      "SMALL ACCOUNT GROWTH",
      "SYNTHETICS AND GOLD SIGNALS",
      "VIP COMMUNITY GROUP ACCESS WITH SUPPORT",
      "CHART BREAKDOWNS AND ANALYSIS",
      "ACCESS TO ASK THE TEAM QUESTIONS AS TO WHY A TRADE WAS EXECUTED (STRATEGY INSIGHTS)"
    ],
  },
];

export { prices, carbrands };
