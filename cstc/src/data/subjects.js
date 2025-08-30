export interface Unit {
  id: number;
  name: string;
}

export interface Subject {
  name: string;
  units: Unit[];
}

export interface GradeData {
  [key: string]: Subject;
}

export const subjectsData: { [grade: string]: GradeData } = {
  "9": {
    "AMHARIC": {
      name: "AMHARIC",
      units: [
        { id: 1, name: "ቋንቋ" },
        { id: 2, name: "ግብር" },
        { id: 3, name: "ማዕድን ማውጣት" },
        { id: 4, name: "ልቦለድ" },
        { id: 5, name: "ቃላዊ ስነፅሑፍ" },
        { id: 6, name: "ግጥም" },
        { id: 7, name: "ኮቪድ -19 (ኮሮና)" },
        { id: 8, name: "ተውኔት" },
        { id: 9, name: "ማህበራዊ መገናኛ ብዙኃን እና ተግባቦት" }
      ]
    },
    "BIOLOGY": {
      name: "BIOLOGY",
      units: [
        { id: 1, name: "Introduction to Biology" },
        { id: 2, name: "Characteristics and Classification of Organisms" },
        { id: 3, name: "Cells" },
        { id: 4, name: "Reproduction" },
        { id: 5, name: "Human Health, Nutrition, and Disease" },
        { id: 6, name: "Ecology" }
      ]
    },
    "CHEMISTRY": {
      name: "CHEMISTRY",
      units: [
        { id: 1, name: "CHEMISTRY AND ITS IMPORTANCE" },
        { id: 2, name: "MEASUREMENTS AND SCIENTIFIC METHODS" },
        { id: 3, name: "STRUCTURE OF THE ATOM" },
        { id: 4, name: "PERIODIC CLASSIFICATION OF ELEMENTS" },
        { id: 5, name: "CHEMICAL BONDING" }
      ]
    },
    "CITIZENSHIP": {
      name: "CITIZENSHIP",
      units: [
        { id: 1, name: "ETHICAL VALUES" },
        { id: 2, name: "THE CULTURE OF USING DIGITAL TECHNOLOGY" },
        { id: 3, name: "Constitution and Constitutionalism" },
        { id: 4, name: "UNDERSTANDING INDIGENOUS KNOWLEDGE" },
        { id: 5, name: "MULTICULTURALISM IN ETHIOPIA" },
        { id: 6, name: "NATIONAL UNITY THROUGH DIVERSITY" },
        { id: 7, name: "PROBLEM-SOLVING SKILLS" },
        { id: 8, name: "ETHIOPIA'S FOREIGN RELATIONS IN EAST AFRICA" }
      ]
    },
    "ECONOMICS": {
      name: "ECONOMICS",
      units: [
        { id: 1, name: "Introducing Economics" },
        { id: 2, name: "The Basic Economic Problems and Economic Systems" },
        { id: 3, name: "Economic Resources and Markets" },
        { id: 4, name: "Introduction to Demand and Supply" },
        { id: 5, name: "Introduction to Production and Cost" },
        { id: 6, name: "Introduction to Money" },
        { id: 7, name: "Introduction to Macroeconomics" },
        { id: 8, name: "Basic Entrepreneurship" }
      ]
    },
    "ENGLISH": {
      name: "ENGLISH",
      units: [
        { id: 1, name: "Living in Urban Areas" },
        { id: 2, name: "Study Skills" },
        { id: 3, name: "Traffic Accident" },
        { id: 4, name: "National Parks" },
        { id: 5, name: "Horticulture" },
        { id: 6, name: "Poverty in Ethiopia" },
        { id: 7, name: "Community Services" },
        { id: 8, name: "Communicable Diseases" },
        { id: 9, name: "Fairness and Equity" },
        { id: 10, name: "The Internet" }
      ]
    },
    "GEOGRAPHY": {
      name: "GEOGRAPHY",
      units: [
        { id: 1, name: "Geological History And Topography Of Ethiopia" },
        { id: 2, name: "Climate Of Ethiopia" },
        { id: 3, name: "NATURAL RESOURCE BASE OF ETHIOPIA" },
        { id: 4, name: "POPULATION AND DEMOGRAPHIC CHARACTERISTICS OF ETHIOPIA" },
        { id: 5, name: "MAJOR ECONOMIC AND CULTURAL ACTIVITIES IN ETHIOPIA" },
        { id: 6, name: "HUMAN – NATURAL ENVIRONMENT INTERACTIONS IN ETHIOPIA" },
        { id: 7, name: "CONTEMPORARY GEOGRAPHIC ISSUES AND PUBLIC CONCERNS IN ETHIOPIA" },
        { id: 8, name: "GEOGRAPHIC INQUIRY SKILLS AND TECHNIQUES" }
      ]
    },
    "HISTORY": {
      name: "HISTORY",
      units: [
        { id: 1, name: "The Discipline of History and Human Evolution" },
        { id: 2, name: "Ancient World Civilizations up to c. 500 AD" },
        { id: 3, name: "Peoples and States in Ethiopia and the Horn to the End of 13th Century" },
        { id: 4, name: "The Middle Ages and Early Modern World, C. 500 to 1750s" },
        { id: 5, name: "Peoples and States of Africa to 1500" },
        { id: 6, name: "Africa and the Outside World 1500- 1880s" },
        { id: 7, name: "States, Principalities, Population Movements &Interactions in Ethiopia 13th to Mid-16th C." },
        { id: 8, name: "Political, Social, and Economic Processes in Ethiopia Mid-16th to Mid-19th C." },
        { id: 9, name: "The Age of Revolutions 1750s to 1815" }
      ]
    },
    "IT": {
      name: "IT",
      units: [
        { id: 1, name: "ORGANIZATION OF FILES" },
        { id: 2, name: "COMPUTER NETWORK" },
        { id: 3, name: "APPLICATION SOFTWARE" },
        { id: 4, name: "IMAGE PROCESSING AND MULTIMEDIA" },
        { id: 5, name: "INFORMATION AND COMPUTER SECURITY" },
        { id: 6, name: "FUNDAMENTALS OF PROGRAMMING" }
      ]
    },
    "MATH": {
      name: "MATH",
      units: [
        { id: 1, name: "FURTHER ON SETS" },
        { id: 2, name: "THE NUMBER SYSTEM" },
        { id: 3, name: "SOLVING EQUATIONS" },
        { id: 4, name: "SOLVING INEQUALITIES" },
        { id: 5, name: "INTRODUCTION TO TRIGONOMETRY" },
        { id: 6, name: "REGULAR POLYGONS" },
        { id: 7, name: "CONGRUENCY AND SIMILARITY" },
        { id: 8, name: "VECTORS IN TWO DIMENSIONS" },
        { id: 9, name: "Statistics and Probability" }
      ]
    },
    "PHYSICS": {
      name: "PHYSICS",
      units: [
        { id: 1, name: "Physics and Human Society" },
        { id: 2, name: "Physical Quantities" },
        { id: 3, name: "Motion in a Straight Line" },
        { id: 4, name: "Force, Work, Energy, and Power" },
        { id: 5, name: "Simple Machines" },
        { id: 6, name: "Mechanical Oscillation and Sound Wave" },
        { id: 7, name: "Temperature and Thermometer" }
      ]
    }
  },
  "10": {
    "AMHARIC": {
      name: "AMHARIC",
      units: [
        { id: 1, name: "ቋንቋ" },
        { id: 2, name: "ግብር" },
        { id: 3, name: "ማዕድን ማውጣት" },
        { id: 4, name: "ልቦለድ" },
        { id: 5, name: "ቃላዊ ስነፅሑፍ" },
        { id: 6, name: "ግጥም" },
        { id: 7, name: "ኮቪድ -19 (ኮሮና)" },
        { id: 8, name: "ተውኔት" },
        { id: 9, name: "ማህበራዊ መገናኛ ብዙኃን እና ተግባቦት" }
      ]
    },
    "BIOLOGY": {
      name: "BIOLOGY",
      units: [
        { id: 1, name: "Sub-fields of Biology" },
        { id: 2, name: "Plants" },
        { id: 3, name: "Biochemical molecules" },
        { id: 4, name: "Cell reproduction" },
        { id: 5, name: "Human Biology" },
        { id: 6, name: "Ecological interaction" }
      ]
    },
    "CHEMISTRY": {
      name: "CHEMISTRY",
      units: [
        { id: 1, name: "CHEMICAL REACTIONS AND STOICHIOMETRY" },
        { id: 2, name: "SOLUTIONS" },
        { id: 3, name: "IMPORTANT INORGANIC COMPOUNDS" },
        { id: 4, name: "ENERGY CHANGES AND ELECTRO-CHEMISTRY" },
        { id: 5, name: "METALS AND NON METALS" },
        { id: 6, name: "HYDROCARBONS AND THEIR NATURAL SOURCES" }
      ]
    },
    "CITIZENSHIP": {
      name: "CITIZENSHIP",
      units: [
        { id: 1, name: "DEMOCRACY AND DEMOCRATIZATION" },
        { id: 2, name: "CITIZENS IN THE DIGITAL TECHNOLOGY AGE" },
        { id: 3, name: "UNDERSTANDING GOOD GOVERNANCE" },
        { id: 4, name: "PEACE AND INDIGENOUS CONFLICT RESOLUTION MECHANISMS" },
        { id: 5, name: "FEDERALISM IN ETHIOPIA" },
        { id: 6, name: "HUMAN RIGHTS" },
        { id: 7, name: "PATRIOTISM" },
        { id: 8, name: "GLOBALIZATION AND GLOBAL ISSUES" }
      ]
    },
    "ECONOMICS": {
      name: "ECONOMICS",
      units: [
        { id: 1, name: "Theory of Consumer Behaviour" },
        { id: 2, name: "Theories of Demand and Supply" },
        { id: 3, name: "Theories of Production and Cost" },
        { id: 4, name: "Market Structure" },
        { id: 5, name: "Banking and Finance" },
        { id: 6, name: "Economic Growth" },
        { id: 7, name: "The Ethiopian Economy" },
        { id: 8, name: "Business Startups and Innovation" }
      ]
    },
    "ENGLISH": {
      name: "ENGLISH",
      units: [
        { id: 1, name: "Population Growth" },
        { id: 2, name: "Travel Behaviors" },
        { id: 3, name: "Punctuality" },
        { id: 4, name: "Tourist Attractions" },
        { id: 5, name: "Honey Processing" },
        { id: 6, name: "Migration" },
        { id: 7, name: "Branding Ethiopia and National" },
        { id: 8, name: "The Healing Power of Plants" },
        { id: 9, name: "Multilingualism" },
        { id: 10, name: "Digital Vs Satellite Television" }
      ]
    },
    "GEOGRAPHY": {
      name: "GEOGRAPHY",
      units: [
        { id: 1, name: "Land-forms Of Africa" },
        { id: 2, name: "Climate Of Africa" },
        { id: 3, name: "Natural Resource Base Of Africa" },
        { id: 4, name: "Population of Africa" },
        { id: 5, name: "Major Economic and Cultural Activities of Africa" },
        { id: 6, name: "Human – Natural Environment Interactions" },
        { id: 7, name: "Geographic Issues And Public Concerns In Africa" },
        { id: 8, name: "Geospatial Information And Data Processing" }
      ]
    },
    "HISTORY": {
      name: "HISTORY",
      units: [
        { id: 1, name: "Development of Capitalism and Nationalism 1815-1914" },
        { id: 2, name: "Africa & the Colonial Experience(1880s -1960s)" },
        { id: 3, name: "Social, Economic & Political Developments in Ethiopia mid-19th C. to 1941" },
        { id: 4, name: "Society and Politics in the Age of World Wars 1914-1945" },
        { id: 5, name: "Global and Regional Developments Since 1945" },
        { id: 6, name: "Ethiopia: Internal Developments and External Influences from 1941 to 1991" },
        { id: 7, name: "Africa Since 1960" },
        { id: 8, name: "Post-1991 Developments in Ethiopia" },
        { id: 9, name: "Indigenous Knowledge and Heritages of Ethiopia" }
      ]
    },
    "IT": {
      name: "IT",
      units: [
        { id: 1, name: "ORGANIZATION OF FILES" },
        { id: 2, name: "COMPUTER NETWORK" },
        { id: 3, name: "APPLICATION SOFTWARE" },
        { id: 4, name: "IMAGE PROCESSING AND MULTIMEDIA" },
        { id: 5, name: "INFORMATION AND COMPUTER SECURITY" },
        { id: 6, name: "FUNDAMENTALS OF PROGRAMMING" }
      ]
    },
    "MATH": {
      name: "MATH",
      units: [
        { id: 1, name: "Relations and Functions" },
        { id: 2, name: "Polynomial Functions" },
        { id: 3, name: "Exponential and Logarithmic Functions" },
        { id: 4, name: "Trigonometric Functions" },
        { id: 5, name: "Circles" },
        { id: 6, name: "Solid Figures" },
        { id: 7, name: "Coordinate Geometry" }
      ]
    },
    "PHYSICS": {
      name: "PHYSICS",
      units: [
        { id: 1, name: "Vector Quantities" },
        { id: 2, name: "Uniformly Accelerated Motion" },
        { id: 3, name: "Elasticity and Static Equilibrium of Rigid Body" },
        { id: 4, name: "Static and Current Electricity" },
        { id: 5, name: "Magnetism" },
        { id: 6, name: "Electromagnetic Waves and Geometrical Optics" }
      ]
    }
  }
};

export const difficultyTimers = {
  easy: 600,    // 10 minutes
  medium: 900,  // 15 minutes
  hard: 1200,   // 20 minutes
  extreme: 1500 // 25 minutes
};