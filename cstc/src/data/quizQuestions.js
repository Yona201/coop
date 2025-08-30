export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // index of correct answer
  difficulty: 'easy' | 'medium' | 'hard' | 'extreme';
  explanation?: string;
}

export interface SubjectQuestions {
  [unit: string]: QuizQuestion[];
}

export interface GradeQuestions {
  [subject: string]: SubjectQuestions;
}

export const quizDatabase: { [grade: string]: GradeQuestions } = {
  "10": {
    "BIOLOGY": {
      "Sub-fields of Biology": [
        // Easy Questions (from official curriculum)
        {
          id: 1,
          question: "Which branch of biology studies animals?",
          options: ["Botany", "Zoology", "Microbiology", "Anatomy"],
          correctAnswer: 1,
          difficulty: "easy",
          explanation: "Zoology is the scientific study of animals, including their behavior, structure, physiology, classification, and distribution."
        },
        {
          id: 2,
          question: "Which branch studies plants?",
          options: ["Zoology", "Botany", "Ecology", "Genetics"],
          correctAnswer: 1,
          difficulty: "easy",
          explanation: "Botany is the scientific study of plants, including their structure, growth, reproduction, metabolism, development, diseases, chemical properties, and evolutionary relationships."
        },
        {
          id: 3,
          question: "What do plants release during photosynthesis?",
          options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Glucose"],
          correctAnswer: 1,
          difficulty: "easy",
          explanation: "During photosynthesis, plants convert carbon dioxide and water into glucose using sunlight, and oxygen is released as a byproduct."
        },
        {
          id: 4,
          question: "Which branch studies microscopic organisms?",
          options: ["Anatomy", "Botany", "Microbiology", "Physiology"],
          correctAnswer: 2,
          difficulty: "easy",
          explanation: "Microbiology is the study of microorganisms, including bacteria, viruses, fungi, and other microscopic life forms."
        },
        {
          id: 5,
          question: "Which branch classifies organisms?",
          options: ["Anatomy", "Evolution", "Taxonomy", "Genetics"],
          correctAnswer: 2,
          difficulty: "easy",
          explanation: "Taxonomy is the science of classification of living organisms, organizing them into hierarchical groups based on their characteristics."
        },
        {
          id: 6,
          question: "What is the study of how life functions in nature?",
          options: ["Pure biology", "Applied Biology", "Microbiology", "Anatomy"],
          correctAnswer: 0,
          difficulty: "easy",
          explanation: "Pure biology focuses on understanding how life functions in nature without immediate practical applications."
        },
        {
          id: 7,
          question: "Which of the following studies is a type of applied biology?",
          options: ["Taxonomy", "Agriculture", "Zoology", "Microbiology"],
          correctAnswer: 1,
          difficulty: "easy",
          explanation: "Agriculture is applied biology as it uses biological knowledge for practical purposes like crop production and animal husbandry."
        },

        // Medium Questions
        {
          id: 8,
          question: "What does Histology study?",
          options: ["Organs", "Tissues", "Cells", "Molecules"],
          correctAnswer: 1,
          difficulty: "medium",
          explanation: "Histology is the study of tissues, examining their structure and function under microscopes."
        },
        {
          id: 9,
          question: "Which sub-branch studies cells?",
          options: ["Cytology", "Anatomy", "Morphology", "Ecology"],
          correctAnswer: 0,
          difficulty: "medium",
          explanation: "Cytology is the branch of biology that studies cells, their structure, function, and life processes."
        },
        {
          id: 10,
          question: "Which molecules are studied in Molecular Biology?",
          options: ["DNA and RNA", "Glucose and starch", "ATP and ADP", "Proteins and lipids"],
          correctAnswer: 0,
          difficulty: "medium",
          explanation: "Molecular biology primarily studies DNA and RNA, the fundamental molecules that carry genetic information."
        },
        {
          id: 11,
          question: "Which structure is studied in Anatomy?",
          options: ["Leaf texture", "Heart", "DNA", "Mitochondrion"],
          correctAnswer: 1,
          difficulty: "medium",
          explanation: "Anatomy studies the structure of organisms and their parts, including organs like the heart."
        },
        {
          id: 12,
          question: "Which sub-branch studies external form and structure?",
          options: ["Histology", "Morphology", "Ecology", "Cell Biology"],
          correctAnswer: 1,
          difficulty: "medium",
          explanation: "Morphology is the study of the form and structure of organisms, particularly their external features."
        },
        {
          id: 13,
          question: "_______ is the study of living organisms or their products for the welfare of humanity",
          options: ["Ecology", "Genetics", "Anatomy", "Biotechnology"],
          correctAnswer: 3,
          difficulty: "medium",
          explanation: "Biotechnology uses living organisms or their products to benefit humanity through applications in medicine, agriculture, and industry."
        },
        {
          id: 14,
          question: "Which one of the following is pure biology?",
          options: ["Pathology", "Physiology", "Evolution", "Apiculture"],
          correctAnswer: 2,
          difficulty: "medium",
          explanation: "Evolution is pure biology as it studies natural processes without immediate practical applications, unlike applied fields like pathology or apiculture."
        },

        // Hard Questions
        {
          id: 15,
          question: "Which branch studies interactions between organisms and their environment?",
          options: ["Embryology", "Ecology", "Genetics", "Taxonomy"],
          correctAnswer: 1,
          difficulty: "hard",
          explanation: "Ecology studies the relationships between organisms and their environment, including interactions with other organisms and physical factors."
        },
        {
          id: 16,
          question: "Which branch studies development from fertilization to birth?",
          options: ["Physiology", "Embryology", "Paleontology", "Exobiology"],
          correctAnswer: 1,
          difficulty: "hard",
          explanation: "Embryology is the study of embryonic development from fertilization through the formation of body structures until birth."
        }
      ],
      
      "Plants": [
        {
          id: 17,
          question: "What is the main function of chlorophyll in plants?",
          options: ["Water absorption", "Photosynthesis", "Respiration", "Reproduction"],
          correctAnswer: 1,
          difficulty: "easy",
          explanation: "Chlorophyll is the green pigment that captures light energy for photosynthesis."
        },
        {
          id: 18,
          question: "Which part of the plant is responsible for water absorption?",
          options: ["Leaves", "Stem", "Roots", "Flowers"],
          correctAnswer: 2,
          difficulty: "easy",
          explanation: "Roots are specialized for absorbing water and nutrients from the soil."
        },
        {
          id: 19,
          question: "What is the process by which plants lose water through their leaves?",
          options: ["Photosynthesis", "Respiration", "Transpiration", "Germination"],
          correctAnswer: 2,
          difficulty: "medium",
          explanation: "Transpiration is the process of water movement through plants and its evaporation from aerial parts, mainly leaves."
        },
        {
          id: 20,
          question: "Which tissue is responsible for transporting water in plants?",
          options: ["Phloem", "Xylem", "Cambium", "Epidermis"],
          correctAnswer: 1,
          difficulty: "hard",
          explanation: "Xylem is the vascular tissue that transports water and dissolved minerals from roots to leaves."
        }
      ],

      "Biochemical molecules": [
        {
          id: 21,
          question: "Which biomolecule is the primary source of energy for cells?",
          options: ["Proteins", "Lipids", "Carbohydrates", "Nucleic acids"],
          correctAnswer: 2,
          difficulty: "easy",
          explanation: "Carbohydrates, especially glucose, are the primary source of energy for cellular processes."
        },
        {
          id: 22,
          question: "What is the basic unit of proteins?",
          options: ["Nucleotides", "Amino acids", "Fatty acids", "Monosaccharides"],
          correctAnswer: 1,
          difficulty: "medium",
          explanation: "Proteins are made up of amino acids linked together by peptide bonds."
        },
        {
          id: 23,
          question: "Which biomolecule stores genetic information?",
          options: ["Carbohydrates", "Proteins", "Lipids", "DNA"],
          correctAnswer: 3,
          difficulty: "medium",
          explanation: "DNA (Deoxyribonucleic acid) stores genetic information in its nucleotide sequence."
        },
        {
          id: 24,
          question: "What is the primary function of enzymes?",
          options: ["Energy storage", "Catalyzing reactions", "Structural support", "Information storage"],
          correctAnswer: 1,
          difficulty: "hard",
          explanation: "Enzymes are proteins that act as biological catalysts, speeding up chemical reactions in living organisms."
        }
      ],

      "Cell reproduction": [
        {
          id: 25,
          question: "What is the process by which cells divide to produce identical copies?",
          options: ["Meiosis", "Mitosis", "Fertilization", "Differentiation"],
          correctAnswer: 1,
          difficulty: "easy",
          explanation: "Mitosis is the process of cell division that produces two identical diploid cells."
        },
        {
          id: 26,
          question: "Which type of cell division produces gametes?",
          options: ["Mitosis", "Meiosis", "Binary fission", "Budding"],
          correctAnswer: 1,
          difficulty: "medium",
          explanation: "Meiosis is the type of cell division that produces gametes (sex cells) with half the chromosome number."
        },
        {
          id: 27,
          question: "What happens during the S phase of the cell cycle?",
          options: ["Cell division", "DNA replication", "Protein synthesis", "Cell growth"],
          correctAnswer: 1,
          difficulty: "hard",
          explanation: "During the S (synthesis) phase, DNA replication occurs, duplicating the cell's genetic material."
        }
      ],

      "Human Biology": [
        {
          id: 28,
          question: "Which organ system is responsible for transporting nutrients and oxygen?",
          options: ["Digestive system", "Respiratory system", "Circulatory system", "Nervous system"],
          correctAnswer: 2,
          difficulty: "easy",
          explanation: "The circulatory system transports nutrients, oxygen, and waste products throughout the body."
        },
        {
          id: 29,
          question: "What is the main function of the kidneys?",
          options: ["Oxygen exchange", "Blood filtration", "Hormone production", "Digestion"],
          correctAnswer: 1,
          difficulty: "medium",
          explanation: "The kidneys filter blood to remove waste products and excess water, forming urine."
        },
        {
          id: 30,
          question: "Which part of the brain controls balance and coordination?",
          options: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus"],
          correctAnswer: 1,
          difficulty: "hard",
          explanation: "The cerebellum is responsible for balance, coordination, and fine motor control."
        }
      ],

      "Ecological interaction": [
        {
          id: 31,
          question: "What is a food chain?",
          options: ["A group of similar organisms", "The flow of energy through organisms", "A habitat", "A population"],
          correctAnswer: 1,
          difficulty: "easy",
          explanation: "A food chain shows the flow of energy from one organism to another in an ecosystem."
        },
        {
          id: 32,
          question: "What type of relationship exists between a parasite and its host?",
          options: ["Mutualism", "Commensalism", "Parasitism", "Competition"],
          correctAnswer: 2,
          difficulty: "medium",
          explanation: "Parasitism is a relationship where one organism (parasite) benefits while the other (host) is harmed."
        },
        {
          id: 33,
          question: "What is the role of decomposers in an ecosystem?",
          options: ["Primary production", "Energy consumption", "Nutrient recycling", "Predation"],
          correctAnswer: 2,
          difficulty: "hard",
          explanation: "Decomposers break down dead organic matter and recycle nutrients back into the ecosystem."
        }
      ]
    }
  },
  
  "9": {
    "BIOLOGY": {
      "Introduction to Biology": [
        {
          id: 34,
          question: "What is biology?",
          options: ["Study of rocks", "Study of life", "Study of stars", "Study of chemicals"],
          correctAnswer: 1,
          difficulty: "easy",
          explanation: "Biology is the scientific study of life and living organisms."
        },
        {
          id: 35,
          question: "Who is considered the father of biology?",
          options: ["Darwin", "Mendel", "Aristotle", "Watson"],
          correctAnswer: 2,
          difficulty: "medium",
          explanation: "Aristotle is often called the father of biology for his systematic study of living things."
        }
      ]
    }
  }
};

// Helper function to get questions by criteria
export const getQuestionsByDifficultyAndUnit = (
  grade: string,
  subject: string,
  unit: string,
  difficulty: string,
  count: number
): QuizQuestion[] => {
  const gradeData = quizDatabase[grade];
  if (!gradeData || !gradeData[subject] || !gradeData[subject][unit]) {
    return [];
  }

  const allQuestions = gradeData[subject][unit];
  const filteredQuestions = allQuestions.filter(q => q.difficulty === difficulty);
  
  // Shuffle and return requested count
  const shuffled = filteredQuestions.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

// Helper function to get mixed difficulty questions
export const getMixedDifficultyQuestions = (
  grade: string,
  subject: string,
  unit: string,
  totalCount: number
): QuizQuestion[] => {
  const gradeData = quizDatabase[grade];
  if (!gradeData || !gradeData[subject] || !gradeData[subject][unit]) {
    return [];
  }

  const allQuestions = gradeData[subject][unit];
  const shuffled = allQuestions.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, totalCount);
};