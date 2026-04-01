import headerLogo from "../../assets/images/rk-logo-white.jpeg";
import mobileLogo from "../../assets/images/rk-logo.png";
import siteIcon from "../../assets/images/rk-eng-icon.png";
import footerBackground from "../../assets/images/background/bg2.png";
import statsBackground from "../../assets/images/background/test.jpg";
import homeTestingBackground from "../../assets/images/background/test2.jpeg";
import leadershipBanner from "../../assets/images/banner/bn_5.jpg";
import contactBanner from "../../assets/images/banner/bn_5.png";
import aboutBanner from "../../assets/final-images/home/aboutWhite.jpeg";
import homeWireImage from "../../assets/final-images/home/wire.jpeg";
import infrastructureOne from "../../assets/final-images/all/1.jpeg";
import infrastructureTwo from "../../assets/final-images/all/2.jpeg";
import infrastructureThree from "../../assets/final-images/all/3.jpeg";
import infrastructureFour from "../../assets/final-images/all/4.jpeg";
import infrastructureFive from "../../assets/final-images/all/5.jpeg";
import infrastructureCover from "../../assets/final-images/infra/6.jpeg";
import infrastructureAboutImage from "../../assets/final-images/all/4.jpeg";
import timelineImageOne from "../../assets/images/rk-custom/rk1.png";
import timelineImageTwo from "../../assets/images/rk-custom/rk2.png";
import freeCuttingSteel from "../../assets/final-images/products/blue.jpeg";
import semiFreeCuttingSteel from "../../assets/final-images/products/white.png";
import mediumCarbonSteel from "../../assets/final-images/products/yellow.jpeg";
import lowCarbonSteel from "../../assets/final-images/products/pink.jpg";
import alloySteel from "../../assets/final-images/products/red2.jpeg";
import ballBearingSteel from "../../assets/final-images/products/natural.jpeg";
import productCover from "../../assets/final-images/products/cover3.jpeg";
import productTypeDrawnBars from "../../assets/final-images/products/top/1.jpeg";
import productTypeGroundBars from "../../assets/final-images/products/top/2.png";
import productTypeWires from "../../assets/final-images/products/top/3.jpg";
import leaderRavinder from "../../assets/final-images/leadership/rk1.jpg";
import leaderRajan from "../../assets/final-images/leadership/rk2.jpg";
import leaderRaghav from "../../assets/final-images/leadership/rk3.jpeg";
import clientHero from "../../assets/rk-clinet-logos/hero.png";
import clientBajaj from "../../assets/rk-clinet-logos/bajaj.png";
import clientEscorts from "../../assets/rk-clinet-logos/escorts.png";
import clientHonda from "../../assets/rk-clinet-logos/honda.png";
import clientHondaSiel from "../../assets/rk-clinet-logos/honda_siel.png";
import clientMaruti from "../../assets/rk-clinet-logos/maruti.png";
import clientTata from "../../assets/rk-clinet-logos/tata.jpeg";
import clientTvs from "../../assets/rk-clinet-logos/tvs.png";
import clientMunjal from "../../assets/rk-clinet-logos/ms.jpeg";
import clientYamaha from "../../assets/rk-clinet-logos/yahmaha.png";
import clientKubota from "../../assets/rk-clinet-logos/kubota.png";
import testingCarbonSulphur from "../../assets/images/rk-testing/Carbon-Sulphur-Apparatus.jpg";
import testingEddyCurrent from "../../assets/images/rk-testing/Eddy-Current-Metal-Sorter.png";
import testingHardness from "../../assets/images/rk-testing/hardness-tester.jpg";
import testingMagnaflux from "../../assets/images/rk-testing/magnaflux.jpg";
import testingMicroStructure from "../../assets/images/rk-testing/micro-tester.jpg";
import testingUts from "../../assets/images/rk-testing/uts.jpg";
import homeVideo from "../../assets/video/homeVideo3.mp4";

export const siteAssets = {
  headerLogo,
  mobileLogo,
  siteIcon,
  footerBackground,
  statsBackground,
  homeTestingBackground,
  leadershipBanner,
  contactBanner,
  aboutBanner,
  homeWireImage,
  infrastructureCover,
  infrastructureAboutImage,
  timelineImageOne,
  timelineImageTwo,
  productCover,
  homeVideo,
};

export const navigationItems = [
  { label: "About", path: "/about-2" },
  { label: "Infrastructure", path: "/testing" },
  { label: "Products", path: "/products" },
  { label: "Leadership", path: "/leadership" },
  { label: "Contact", path: "/contact-main" },
];

export const homeHighlights = [
  {
    id: 1,
    iconClassName: "fa fa-university",
    text: "Building on over 60 years of legacy and trust in the bright steel bar industry.",
  },
  {
    id: 2,
    iconClassName: "fa fa-wrench",
    text: "Producing high-quality steel relied upon by leading automobile and engineering companies across the country.",
  },
  {
    id: 3,
    iconClassName: "fa fa-industry",
    text: "Operating a state-of-the-art plant with combined drawing and modern shot blasting machines.",
  },
  {
    id: 4,
    iconClassName: "fa fa-database",
    text: "Manufacturing a wide range of grades and sizes to meet diverse application requirements.",
  },
  {
    id: 5,
    iconClassName: "fa fa-check-square",
    text: "Maintaining stringent quality control at every stage with in-house testing facilities.",
  },
];

export const infrastructureGallery = [
  infrastructureOne,
  infrastructureTwo,
  infrastructureThree,
  infrastructureFour,
  infrastructureFive,
];

export const productCategories = [
  {
    image: freeCuttingSteel,
    title: "Free Cutting Steel",
    shortDescription: "High-machinability grades for high-speed precision machining applications.",
    details:
      "<p><b>Sizes (mm):</b> 3 - 40<br><b>Profile:</b> Round, Hexagon, Special Sections<br><b>Standard Tolerance:</b> h11<br><b>Grades:</b> SAE 12L14, EN1A(P)</p><p>Designed for excellent machinability, this grade supports higher productivity and reduced tool wear in precision-driven applications.</p>",
  },
  {
    image: semiFreeCuttingSteel,
    title: "Semi Free Cutting Steel",
    shortDescription: "Balanced machinability with dependable strength and toughness.",
    details:
      "<p><b>Sizes (mm):</b> 3 - 40<br><b>Profile:</b> Round, Hexagon<br><b>Standard Tolerance:</b> h11<br><b>Grades:</b> EN8M, EN15AM</p><p>A versatile grade used across automotive and machinery components where machinability and strength must work together.</p>",
  },
  {
    image: mediumCarbonSteel,
    title: "Medium Carbon Steel",
    shortDescription: "A strong, wear-resistant option for shafts, gears, and structural parts.",
    details:
      "<p><b>Sizes (mm):</b> 5 - 40<br><b>Profile:</b> Round, Hexagon<br><b>Standard Tolerance:</b> h11<br><b>Grades:</b> EN8A, EN8D, S45C, S48C, CK45, EN9</p><p>Offers a dependable balance of hardness, toughness, and wear resistance for demanding engineering applications.</p>",
  },
  {
    image: lowCarbonSteel,
    title: "Low Carbon / Mild Steel",
    shortDescription: "Excellent ductility and weldability for general engineering uses.",
    details:
      "<p><b>Sizes (mm):</b> 3 - 40<br><b>Profile:</b> Round, Hexagon<br><b>Standard Tolerance:</b> h11<br><b>Grades:</b> SAE 1008, SAE 1010, SAE 1015, SAE 1018, EN32B</p><p>A dependable solution for automotive, construction, and fabrication work requiring formability and consistency.</p>",
  },
  {
    image: alloySteel,
    title: "Alloy Steel",
    shortDescription: "Enhanced toughness and wear resistance for demanding industrial parts.",
    details:
      "<p><b>Sizes (mm):</b> 5 - 40<br><b>Profile:</b> Round<br><b>Standard Tolerance:</b> h11<br><b>Grades:</b> 16MnCr5, 20MnCr5, SAE 8620, SAE 4135, SAE 4140, SAE 4320</p><p>Carefully alloyed for applications that need better strength, fatigue resistance, and durability under load.</p>",
  },
  {
    image: ballBearingSteel,
    title: "Ball Bearing Steel",
    shortDescription: "High-hardness steel designed for bearing components and similar uses.",
    details:
      "<p><b>Sizes (mm):</b> 5 - 20<br><b>Profile:</b> Round<br><b>Standard Tolerance:</b> h11<br><b>Grades:</b> EN31, SAE 52100</p><p>Delivers the hardness, wear resistance, and fatigue strength needed for bearing races, rollers, and other high-stress parts.</p>",
  },
];

export const productTypes = [
  {
    image: productTypeDrawnBars,
    title: "Bright Steel Drawn Bars",
    subtitle: "Cold Drawn Precision Steel",
    description:
      "Cold drawn from hot rolled steel to deliver enhanced strength, dimensional accuracy, and superior surface finish for automotive and engineering applications.",
  },
  {
    image: productTypeGroundBars,
    title: "Bright Steel Ground Bars",
    subtitle: "High-Precision Ground Bars",
    description:
      "Precision ground to achieve tight tolerances and excellent roundness for CNC machining, hydraulic shafts, bearings, and other critical components.",
  },
  {
    image: productTypeWires,
    title: "Bright Steel Wires",
    subtitle: "Uniform and Flexible Steel Wires",
    description:
      "Manufactured using controlled drawing processes to ensure uniform diameter, flexibility, and reliable performance across industrial uses.",
  },
];

export const testingFacilities = [
  {
    image: testingCarbonSulphur,
    title: "Carbon Sulphur Apparatus",
    shortDescription: "Confirms chemical composition for carbon and sulphur content.",
    details:
      "<p>Used for determining the carbon and sulphur content in steel so material chemistry consistently meets specification.</p>",
  },
  {
    image: testingEddyCurrent,
    title: "Eddy Current Metal Sorter",
    shortDescription: "Separates and identifies metal grades quickly and accurately.",
    details:
      "<p>Helps distinguish metal grades based on conductivity, improving traceability and preventing material mix-ups.</p>",
  },
  {
    image: testingHardness,
    title: "Hardness Tester",
    shortDescription: "Verifies resistance to indentation and strength consistency.",
    details:
      "<p>Measures hardness so bars meet required performance, wear, and process control standards.</p>",
  },
  {
    image: testingMagnaflux,
    title: "Magnaflux",
    shortDescription: "Detects surface and near-surface discontinuities in steel.",
    details:
      "<p>Magnetic particle inspection helps ensure a defect-free product before dispatch to customers.</p>",
  },
  {
    image: testingMicroStructure,
    title: "Micro Structure Tester",
    shortDescription: "Analyzes internal grain structure and metallurgical consistency.",
    details:
      "<p>Used to examine microstructure quality, heat treatment effectiveness, and material uniformity.</p>",
  },
  {
    image: testingUts,
    title: "UTS Machine",
    shortDescription: "Checks tensile strength and load-bearing performance.",
    details:
      "<p>Measures tensile performance so the final material satisfies customer and application requirements.</p>",
  },
];

export const whyChooseUs = [
  {
    title: "Production Capacity",
    iconClassName: "flaticon-robot-arm",
    animationClassName: "fadeInLeft",
    description:
      "With an installed capacity of 6,000 tonnes annually, we manufacture high-quality bright steel bars across diverse grades and sizes.",
  },
  {
    title: "Experience You Can Trust",
    iconClassName: "flaticon-factory-1",
    animationClassName: "fadeInDown",
    description:
      "Backed by over 60 years in steel and 35 years in bright steel manufacturing, we deliver consistent quality and reliability.",
  },
  {
    title: "Industry Focus",
    iconClassName: "flaticon-fuel-station",
    animationClassName: "fadeInRight",
    description:
      "We serve automobile, heavy engineering, electrical, and allied industries with precision-engineered bright steel bar solutions.",
  },
  {
    title: "Advanced Infrastructure",
    iconClassName: "flaticon-fuel-truck",
    animationClassName: "fadeInLeft",
    description:
      "Modern processing lines with combined drawing machines, shot blasting, and finishing facilities support efficient, high-quality production.",
  },
  {
    title: "Strong Supply Network",
    iconClassName: "flaticon-conveyor-1",
    animationClassName: "fadeInUp",
    description:
      "A strong presence across Noida, Greater Noida, Manesar, and Ghaziabad helps us maintain timely deliveries and dependable service.",
  },
  {
    title: "Commitment to Quality",
    iconClassName: "flaticon-engineer-1",
    animationClassName: "fadeInRight",
    description:
      "From our ISO 9001:2015 certified unit, we deliver bright steel products that meet strict standards of precision and reliability.",
  },
];

export const clientLogos = [
  { image: clientHero, name: "Hero MotoCorp" },
  { image: clientBajaj, name: "Bajaj Auto" },
  { image: clientEscorts, name: "Escorts Group" },
  { image: clientHonda, name: "Honda Scooter India" },
  { image: clientHondaSiel, name: "Honda Siel Cars India" },
  { image: clientMaruti, name: "Maruti Suzuki" },
  { image: clientTata, name: "Tata Motors" },
  { image: clientTvs, name: "TVS Motor Company" },
  { image: clientMunjal, name: "Munjal Showa" },
  { image: clientYamaha, name: "Yamaha" },
  { image: clientKubota, name: "Kubota" },
];

export const leadershipMembers = [
  {
    image: leaderRavinder,
    name: "Ravinder Kumar",
    role: "Founder and Managing Partner",
    description:
      "Ravinder Kumar is a veteran of the industry with over five decades of experience in the automotive and manufacturing sectors. He co-founded the organization alongside his father, the late Shri Rajinder Nath Kumar, and has been instrumental in shaping its vision, values, and growth from the very beginning.<br><br>With a strong engineering-led mindset, he laid the foundation for the company's core principles: technical excellence, integrity, and an unwavering commitment to quality. His deep industry knowledge and hands-on leadership have been central to building the company's reputation for reliability and manufacturing excellence.<br><br>As Founder and Managing Partner, he continues to provide strategic direction while ensuring the organization remains anchored in the values on which it was built.",
  },
  {
    image: leaderRajan,
    name: "Rajan Kumar",
    role: "Partner, Manufacturing Operations",
    description:
      "Rajan Kumar brings over 30 years of rich experience in the automotive industry, with a strong focus on manufacturing operations and process excellence. He has played a pivotal role in maintaining high standards of quality, operational efficiency, and continuous improvement across the organization.<br><br>A graduate in Commerce (Honours) from Shri Ram College of Commerce, Rajan combines business acumen with practical manufacturing insight. His steady leadership continues to strengthen the execution discipline that supports the company’s growth.",
  },
  {
    image: leaderRaghav,
    name: "Raghav Kumar",
    role: "Head, Sales and Strategy",
    description:
      "Raghav Kumar leads systems implementation and strategic process improvement across the business. Bringing experience from a leading US-based management consulting firm, he focuses on market research, analytics, and performance improvement initiatives that help the company stay aligned with evolving industry best practices.<br><br>His data-driven approach has supported stronger decision-making, operational efficiency, and structured growth. With a strong eye on future trends, he helps ensure the organization remains agile and competitive.",
  },
];
