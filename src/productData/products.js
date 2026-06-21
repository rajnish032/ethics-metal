// import busbarMachine from "../assets/Hydromech/Hydraulic Busbar Processing machine.jpg";
// import clinchingMachine from "../assets/Hydromech/Hydraulic Clinching Machine.jpg";
// import rollingMachine from "../assets/Hydromech/Hydro-Mechanical Plate Rolling Machine.jpg";

// import bendingStation from "../assets/Hydromech/Bending Station.jpg";
// import clinchingStation from "../assets/Hydromech/Clinching Station.jpg";
// import busbarBending from "../assets/Hydromech/Hydraulic Busbar Bending.jpg";
// import busbarPunching from "../assets/Hydromech/Hydraulic Busbar Punching.jpg";
// import sectionBending from "../assets/Hydromech/Hydraulic Section Bending Machine.jpg";
// import punchingStation from "../assets/Hydromech/Punching Station.jpg";
// import shearingStation from "../assets/Hydromech/Shearing Station.jpg";

// export const products = [
//   {
//     id: "01",
//     title: "Busbar Processing Machine",
//     image: busbarMachine,
//     description:
//       "Integrated hydraulic machine for punching, bending and shearing busbars.",
//   },
//   {
//     id: "02",
//     title: "Busbar Bending Machine",
//     image: busbarBending,
//     description:
//       "Precision bending solutions for electrical busbar manufacturing.",
//   },
//   {
//     id: "03",
//     title: "Busbar Punching Machine",
//     image: busbarPunching,
//     description:
//       "Accurate punching operations with high productivity and durability.",
//   },
//   {
//     id: "04",
//     title: "Shearing Station",
//     image: shearingStation,
//     description:
//       "Clean and efficient shearing operations for industrial applications.",
//   },
//   {
//     id: "05",
//     title: "Bending Station",
//     image: bendingStation,
//     description:
//       "Reliable station designed for precise bending performance.",
//   },
//   {
//     id: "06",
//     title: "Punching Station",
//     image: punchingStation,
//     description:
//       "Heavy-duty punching station built for long-term operation.",
//   },
//   {
//     id: "07",
//     title: "Hydraulic Clinching Machine",
//     image: clinchingMachine,
//     description:
//       "Advanced sheet metal joining technology without welding.",
//   },
//   {
//     id: "08",
//     title: "Clinching Station",
//     image: clinchingStation,
//     description:
//       "Efficient and robust clinching solutions for fabrication industries.",
//   },
//   {
//     id: "09",
//     title: "Section Bending Machine",
//     image: sectionBending,
//     description:
//       "Engineered for accurate bending of structural sections and profiles.",
//   },
//   {
//     id: "10",
//     title: "Plate Rolling Machine",
//     image: rollingMachine,
//     description:
//       "Heavy-duty plate rolling machine for industrial forming applications.",
//   },
// ];


import busbarMachine from "../assets/Hydromech/Hydraulic Busbar Processing machine.jpg";
import clinchingMachine from "../assets/Hydromech/Hydraulic Clinching Machine.jpg";
import rollingMachine from "../assets/Hydromech/Hydro-Mechanical Plate Rolling Machine.jpg";

import bendingStation from "../assets/Hydromech/Bending Station.jpg";
import clinchingStation from "../assets/Hydromech/Clinching Station.jpg";
import busbarBending from "../assets/Hydromech/Hydraulic Busbar Bending.jpg";
import busbarPunching from "../assets/Hydromech/Hydraulic Busbar Punching.jpg";
import sectionBending from "../assets/Hydromech/Hydraulic Section Bending Machine.jpg";
import punchingStation from "../assets/Hydromech/Punching Station.jpg";
import shearingStation from "../assets/Hydromech/Shearing Station.jpg";

// slug: used for the /products/:slug route — stable, human-readable, won't
// shift if products get reordered the way a numeric array index would.
export const products = [
  {
    id: "01",
    slug: "busbar-processing-machine",
    title: "Busbar Processing Machine",
    image: busbarMachine,
    description:
      "Integrated hydraulic machine for punching, bending and shearing busbars.",
    details: {
      model: "HMB-303/303",
      tagline: "Punching, bending and shearing in one machine",
      overview:
        "Designed to give an effective solution for punching, bending and cutting of busbars. Each unit adjusts quickly to shorten cycle time and improve production efficiency, handling copper and aluminum busbar processing in a single footprint that's easy to move and maintain.",
      capacityNote: "Max 16T x W200 — punching, bending. Max 12T x W200 — cutting.",
      featureGroups: [
        {
          label: "HMB-303M",
          features: [
            "Squaring arm for shearing and bending station",
            "Fine stroke manual adjustment for bending station",
            "Manual gauge stopper for punching station with faster working speed",
          ],
        },
        {
          label: "HMB-303NC",
          features: [
            "Fine adjusting squaring arm for bending and shearing station",
            "Vertical axis based on busbar size (width)",
            "Bending angle numerically controlled by digital input unit (NC)",
          ],
        },
      ],
      specTables: [
        {
          label: "HMB-303M",
          columns: ["Operation", "Material", "Thickness x width", "Stroke", "Motor"],
          rows: [
            ["Punching", "Copper", "ø18 x 16T", "60 mm", "5 HP"],
            ["Punching", "Aluminum", "ø20 x 16T", "60 mm", "5 HP"],
            ["Bending", "Copper", "12T x W200mm", "80 mm", "5 HP"],
            ["Bending", "Aluminum", "16T x W200mm", "80 mm", "5 HP"],
            ["Shearing", "Copper", "12T x W200mm", "40 mm", "5 HP"],
            ["Shearing", "Aluminum", "16T x W200mm", "40 mm", "5 HP"],
          ],
        },
        {
          label: "HMB-303C",
          columns: ["Operation", "Material", "Thickness x width", "Stroke", "Motor"],
          rows: [
            ["Punching", "Copper", "ø20 x 16T", "60 mm", "5 HP"],
            ["Punching", "Aluminum", "ø20 x 16T", "60 mm", "5 HP"],
            ["Bending", "Copper", "16T x W200mm", "80 mm", "5 HP"],
            ["Bending", "Aluminum", "16T x W200mm", "80 mm", "5 HP"],
            ["Shearing", "Copper", "16T x W200mm", "40 mm", "5 HP"],
            ["Shearing", "Aluminum", "16T x W200mm", "40 mm", "5 HP"],
          ],
        },
      ],
    },
  },
  {
    id: "02",
    slug: "busbar-bending-machine",
    title: "Busbar Bending Machine",
    image: busbarBending,
    description:
      "Precision bending solutions for electrical busbar manufacturing.",
    details: {
      model: "HM-BM20",
      tagline: "Compact, portable busbar bending",
      overview:
        "A compact and portable busbar bending machine designed for user-friendly operation with better controls — speedy, accurate bends with stroke control on punch movement for a pre-set degree of bend. Light enough to move and maintain easily, with low maintenance requirements.",
      capacityNote: "Max 16T x W200 — bending.",
      featureGroups: [
        {
          label: "Features",
          features: [
            "Speedy and accurate bends",
            "Inexpensive tooling",
            "Stroke control on punch movement for pre-set degree of bend",
            "Easy and simple to move and maintain due to compact, light weight",
            "Low maintenance requirement",
          ],
        },
      ],
      specTables: [
        {
          label: "HM-BM20",
          columns: ["Operation", "Material", "Thickness x width", "Cylinder stroke", "Motor"],
          rows: [
            ["Bending", "Copper", "10T x W200mm", "80 mm", "2 HP"],
            ["Bending", "Aluminum", "14T x W200mm", "80 mm", "2 HP"],
          ],
        },
      ],
    },
  },
  {
    id: "03",
    slug: "busbar-punching-machine",
    title: "Busbar Punching Machine",
    image: busbarPunching,
    description:
      "Accurate punching operations with high productivity and durability.",
    details: {
      model: "HM-PM20",
      tagline: "Compact, portable busbar punching",
      overview:
        "A compact and portable busbar punching machine designed for user-friendly operation with better controls — speedy, accurate punches with inexpensive tooling and manual gauge bar stoppers for positioning. Built for low maintenance, long-term use.",
      capacityNote: "Max 16T x ø16 — punching.",
      featureGroups: [
        {
          label: "Features",
          features: [
            "Speedy and accurate punch",
            "Inexpensive tooling",
            "Low maintenance requirement",
            "Manual gauge bar stoppers for positioning",
          ],
        },
      ],
      specTables: [
        {
          label: "HM-PM20",
          columns: ["Operation", "Material", "Diameter", "Cylinder stroke", "Motor"],
          rows: [
            ["Punching", "Copper", "ø14 x 12T", "60 mm", "2 HP"],
            ["Punching", "Aluminum", "ø16 x 14T", "60 mm", "2 HP"],
          ],
        },
      ],
    },
  },
  {
    id: "04",
    slug: "shearing-station",
    title: "Shearing Station",
    image: shearingStation,
    description:
      "Clean and efficient shearing operations for industrial applications.",
    details: {
      model: null,
      tagline: "Dedicated busbar shearing station",
      overview:
        "A shearing-stage configuration built around the same hydraulic platform as our Busbar Processing Machine, for facilities that need a dedicated cutting station for copper and aluminum busbar. Contact us for a specification sheet matched to your throughput and material requirements.",
      capacityNote: null,
      featureGroups: [
        {
          label: "Features",
          features: [
            "Clean, accurate cuts on copper and aluminum busbar",
            "Built on the same hydraulic platform as our integrated processing machines",
            "Low-maintenance, industrial-grade construction",
          ],
        },
      ],
      specTables: [],
    },
  },
  {
    id: "05",
    slug: "bending-station",
    title: "Bending Station",
    image: bendingStation,
    description:
      "Reliable station designed for precise bending performance.",
    details: {
      model: null,
      tagline: "Dedicated busbar bending station",
      overview:
        "A bending-stage configuration for production lines that need a standalone bending station, sharing the same hydraulic platform and build quality as our HM-BM20 bending machine. Contact us for a specification sheet matched to your throughput and material requirements.",
      capacityNote: null,
      featureGroups: [
        {
          label: "Features",
          features: [
            "Precise, repeatable bend angles",
            "Built on the same hydraulic platform as our integrated processing machines",
            "Low-maintenance, industrial-grade construction",
          ],
        },
      ],
      specTables: [],
    },
  },
  {
    id: "06",
    slug: "punching-station",
    title: "Punching Station",
    image: punchingStation,
    description:
      "Heavy-duty punching station built for long-term operation.",
    details: {
      model: null,
      tagline: "Dedicated busbar punching station",
      overview:
        "A punching-stage configuration for production lines that need a standalone punching station, sharing the same hydraulic platform and build quality as our HM-PM20 punching machine. Contact us for a specification sheet matched to your throughput and material requirements.",
      capacityNote: null,
      featureGroups: [
        {
          label: "Features",
          features: [
            "Heavy-duty construction for long-term operation",
            "Built on the same hydraulic platform as our integrated processing machines",
            "Low-maintenance, industrial-grade construction",
          ],
        },
      ],
      specTables: [],
    },
  },
  {
    id: "07",
    slug: "hydraulic-clinching-machine",
    title: "Hydraulic Clinching Machine",
    image: clinchingMachine,
    description:
      "Advanced sheet metal joining technology without welding.",
    details: {
      model: "HM-640",
      tagline: "Fastener insertion without welding",
      overview:
        "Hydraulic clinching for fastener insertion, built on a C-frame structure that is ultrasonically and tensile tested to IS:2062 grade steel for rigidity and to avoid deflection. Energy-efficient hydraulics keep force repeatability within ±2%, with a positive stop function standard on every machine.",
      capacityNote: "Max 6mm — fastener insertion.",
      featureGroups: [
        {
          label: "Features",
          features: [
            "Hydraulic force 53kN",
            "Force repeatability within ±2%",
            "Safety protection system",
            "Positive stop function standard",
            "Ultrasonically & tensile tested IS:2062 grade steel C-frame structure",
            "Fastener insertion capacity below M8 of steel",
          ],
        },
      ],
      specTables: [
        {
          label: "HM-640",
          columns: ["Spec", "Value"],
          rows: [
            ["Drive model", "Hydraulic"],
            ["Output pressure", "0.5–4T"],
            ["Throat depth", "400 mm"],
            ["Safety protection", "Yes"],
            ["Clinching capacity", "6mm nut"],
            ["Motor", "3 HP"],
            ["Holding time", "1–5s"],
            ["Open height", "250 mm"],
            ["Anti-rotation die", "Yes"],
            ["Dimensions (L x W x H)", "950mm x 950mm x 2000mm"],
          ],
        },
      ],
    },
  },
  {
    id: "08",
    slug: "clinching-station",
    title: "Clinching Station",
    image: clinchingStation,
    description:
      "Efficient and robust clinching solutions for fabrication industries.",
    details: {
      model: null,
      tagline: "Dedicated clinching station",
      overview:
        "A clinching-stage configuration for fabrication lines that need a standalone joining station, sharing the same hydraulic platform and build quality as our HM-640 clinching machine. Contact us for a specification sheet matched to your throughput and material requirements.",
      capacityNote: null,
      featureGroups: [
        {
          label: "Features",
          features: [
            "Welding-free sheet metal joining",
            "Built on the same hydraulic platform as our HM-640 clinching machine",
            "Low-maintenance, industrial-grade construction",
          ],
        },
      ],
      specTables: [],
    },
  },
  {
    id: "09",
    slug: "section-bending-machine",
    title: "Section Bending Machine",
    image: sectionBending,
    description:
      "Engineered for accurate bending of structural sections and profiles.",
    details: {
      model: "HM-SB50 / HM-SB75 / HM-SB50H",
      tagline: "Three-roll bending for pipe, tube and section",
      overview:
        "Hydraulic three-roll pipe and section rolling machines for round pipe, square pipe, rectangular pipe, angle and flat bar. The HM-SB50H model is built for thin steel sheet bending — motor-driven, with an adjustable upper roller for easy workpiece discharge and a three-roll asymmetrical design using high-strength steel rolls.",
      capacityNote: "Max ø50 x 3mm pipe (HM-SB50H). See table for full range by profile.",
      featureGroups: [
        {
          label: "HM-SB50H features",
          features: [
            "Easy to operate for thin steel sheet bending",
            "Motor driven for bending",
            "Upper roller moves up and down manually to discharge the workpiece",
            "Asymmetrical roll bending machine with 3 rolls",
            "High strength steel rolls",
            "Fixed top roller, adjustable lower and rear rollers",
            "Worm gear and motor for pre-bending",
            "Quick release top roller",
          ],
        },
      ],
      specTables: [
        {
          label: "Capacity by model",
          columns: ["Model", "Round pipe", "Square pipe", "Rectangular pipe", "Angle", "Flat bar", "Motor"],
          rows: [
            ["HM-SB50", "ø50 x 3mm", "50x50 x3mm", "60x40 x3mm", "50x5mm", "50x10mm", "3 HP"],
            ["HM-SB50", "ø50 x 3mm", "50x50 x3mm", "60x40 x3mm", "50x5mm", "50x10mm", "3 HP & 1 HP"],
            ["HM-SB75", "ø75 x 5mm", "75x75 x5mm", "80x60 x5mm", "50x6mm", "60x10mm", "5 HP & 1 HP"],
          ],
        },
      ],
    },
  },
  {
    id: "10",
    slug: "plate-rolling-machine",
    title: "Plate Rolling Machine",
    image: rollingMachine,
    description:
      "Heavy-duty plate rolling machine for industrial forming applications.",
    details: {
      model: "HM-SR212 / HM-SR312 / HM-SR315",
      tagline: "Electric slip rolling for sheet and plate",
      overview:
        "Asymmetrical roll bending machines with 3 rolls for sheet and plate rolling, available across three capacities. All shafts run on roller bearings with a welded-steel frame, and can be operated by semi-skilled or unskilled operators with foot-switch forward/reverse control.",
      capacityNote: "Max rolling thickness from 2mm to 3mm, width up to 1500mm depending on model.",
      featureGroups: [
        {
          label: "Features",
          features: [
            "Standard roll set with manual adjustment of upper roll",
            "Foot switch control, reverse/forward starter",
            "Hardened rolls for standard profile",
            "Easy and quick roll change",
            "Scale for clear adjustment of top roll",
            "Hardened and grinded shafts running in roller bearings",
            "Welded steel frame construction",
          ],
        },
      ],
      specTables: [
        {
          label: "Capacity by model",
          columns: ["Model", "Max rolling thick", "Max rolling width", "Roll diameter", "Min rolling diameter", "Motor"],
          rows: [
            ["HM-SR212", "2 mm", "1200 mm", "90 mm", "110 mm", "2 HP"],
            ["HM-SR312", "3 mm", "1200 mm", "100 mm", "120 mm", "3 HP"],
            ["HM-SR315", "3 mm", "1500 mm", "115 mm", "145 mm", "3 HP"],
          ],
        },
      ],
    },
  },
];