import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import {
  Search, BookOpen, Star, Clock, Award, CheckCircle2, X,
  GraduationCap, ArrowLeft, Filter, Sparkles, User, ShieldCheck,
} from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses & Internship Programs – Shreevedha Solutions" },
      { name: "description", content: "Explore industry-oriented courses, internship tracks, programming bootcamps, and campus placement training by Shreevedha Solutions." },
      { property: "og:title", content: "Courses & Internship Programs – Shreevedha Solutions" },
      { property: "og:description", content: "Browse our complete catalog of technical training, CRT, and certified internship tracks." },
    ],
  }),
  component: CoursesPage,
});

interface Course {
  id: number;
  name: string;
  category: "INTERNSHIP TRACKS" | "PROGRAMMING" | "COMPANY SPECIFIC" | "GENERAL APTITUDE";
  img_url: string;
  cost: number;
  striked_cost: number;
  rating: number;
  num_of_rating: number;
  duration: string;
  level: string;
  description: string;
  highlights: string[];
}

const COURSES_DATA: Course[] = [
  {
    id: 79914,
    name: "Generative AI with LLM",
    category: "INTERNSHIP TRACKS",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(91337725)/CourseBundles(79914)/21243200-Generative_AI_with_LLM.jpeg?Expires=1825940642&Signature=BIPw3FC~jSwTzi5spaBzDEFz~bvBw8OSMKaxuzfiqf5E8LGEMZVNbGqINsW-AOUw6evFVMYyQGH6Tqse8-b2leOAneccSjnEUsRINs7aNSiwZHP9gffWlWxoMu68h-8QO5rD2RIXbhepL-15KWx4zfinkUXz3W9XwMt~lZqx2XaKzt7l7C3FqtHo~Gaz7IaTdtVtGKculy7H-UzAnSTYdkGBDEhpxkg4cDqofJrZ1zI0v2QqbcHaxnkQlRjAKTbLlFQ~fbNU3E-IcIIO3T8zLygBvI3N2Cz8KquEiIA9lRjN-eYPApgpBfMGlZ2U01VFGrdCMN6Wi76Z7fS5hVXwvw__&Key-Pair-Id=APKAIIFZDCEANAVU",
    cost: 885,
    striked_cost: 1999,
    rating: 4.9,
    num_of_rating: 142,
    duration: "6 Weeks",
    level: "Intermediate",
    description: "Master Large Language Models, prompt engineering, RAG architectures, LangChain, and build production-grade AI systems with hands-on internship projects.",
    highlights: ["Transformers & Attention Mechanisms", "LangChain & Vector Databases", "Fine-tuning & Open-Source LLMs", "Real-World Capstone Project", "Verified Internship Certificate"],
  },
  {
    id: 79952,
    name: "Cyber Security and Ethical Hacking",
    category: "INTERNSHIP TRACKS",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(91337725)/CourseBundles(79952)/21268990-Cyber_Security_and_Ethical_Hacking.png?Expires=1826086799&Signature=ofvdZeC7F7~Rj1WJEU8iaOgWE4VhZwHqqMaradaY~RMNYpGOALDpnjo9Jw8ezQqUtE19NA8kSFRTPsMKW11j1A3M2KSgtYDF6IOuGQBjnmtuKf0BpmK893wEt4NMJ5iZ2hqfK6kAoyFRBQl6raOwVQV9Fp4tYDz0ut-HuHCB0ZV-RQw1-7lh-N56JDPGFHSiHo2H0ky7-ro1ul9RCgpsBJz9lc7qpVgT1kxLL7ua567l6DCuQPIIftFTTNWlbDc943kfg3fkpkhh8SzXZI6~hPFsC5vRx2BtdIgQ73bRAt~zWFe9NhnbdRdZdnv5HlNg2vlWqWq8PQp-Bnyvf2nDMw__&Key-Pair-Id=APKAI",
    cost: 885,
    striked_cost: 1999,
    rating: 4.8,
    num_of_rating: 118,
    duration: "6 Weeks",
    level: "All Levels",
    description: "Hands-on vulnerability assessment, penetration testing, network security, OWASP Top 10 vulnerabilities, and certified defensive methodologies.",
    highlights: ["Kali Linux & Network Scanning", "Web Application Penetration Testing", "Malware Analysis Fundamentals", "Incident Response & Defense", "Live Cyber Range Labs"],
  },
  {
    id: 79954,
    name: "Cloud Web Development",
    category: "INTERNSHIP TRACKS",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(91337725)/CourseBundles(79954)/21251729-Cloud_Web_Development.jpeg?Expires=1825999954&Signature=ABJ4-7qmu1mjNLDYrUvYvuUQYqi3VbMG1hAy5-llnQnhZ2VLg5z5ITXZrZA-fvBSwZfl1Rp-aWCsOPsDISk5DBM1aP0xmMJLGBpphmQMh2DRsyEnniScj2X-MiHgnExdSRkoWUMlS5uHY0IJ0EXM09PeBXJjDOatdqoSi7nZBhB5MbRV3RLC8Zc7VRaEhYjpZepdN26g6z5Bh0NxtCNJd8zG6~8nZb0p82k-qvOxOeTAXIfsGFk0g0XJWC-BvZETGET5k4REm-0BChT63lQmEWh-e6ZZlWE7F0kF71sM0RCfjwZSUK1tcr6ZK~RtoD0hUXWol5LhSvCXR81WhhJaDQ__&Key-Pair-Id=APKAIIFZDCEANAVU2",
    cost: 885,
    striked_cost: 1999,
    rating: 4.9,
    num_of_rating: 95,
    duration: "6 Weeks",
    level: "Intermediate",
    description: "Build and deploy scalable full-stack web applications on cloud infrastructure using modern frameworks, Docker, CI/CD, and serverless workflows.",
    highlights: ["Full-Stack Architecture (React & Node)", "Docker & Containerization", "AWS & GCP Cloud Deployment", "CI/CD & Serverless Functions", "Industry Capstone Project"],
  },
  {
    id: 79956,
    name: "VLSI Systems and RTL Design",
    category: "INTERNSHIP TRACKS",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(91337725)/CourseBundles(79956)/21251797-VLSI_Systems_and_RTL_Design.jpeg?Expires=1826000146&Signature=eGYRlj0JL0bXDT1aPIoIZsqaKeNIgE7RIgKBoEBQg0tFu-VQbkgHFt9RXYc2-gBK9kBZfT~sKjevVCbuDdW3yGh2SR~iEXgbGRnB4NJEgOa-idMAiBesuIHBMn1PMMDpb9QBXUoz9mX8kMHklk7VAF7bot4WSQC~7EvWgKCENYFXLImq3lTaxLN9gDRLhnFUr2onsrA0Nx0Rj1dDBwFNT8oziyIRCC9xfdi-G4SxQDKt682MaATqwuofZ21pvFVcwzmL7UjXHDVlLF1Phviys3jY4-dAYidT1HgrHQVvmkgO0SvaFkgfO8LhNvb0AC8RWlPdPAzCr1kmkh~twGJ6Mw__&Key-Pair-Id=APKAIIFZDCE",
    cost: 885,
    striked_cost: 1999,
    rating: 4.7,
    num_of_rating: 76,
    duration: "6 Weeks",
    level: "Advanced",
    description: "Digital design using Verilog HDL, RTL synthesis, FPGA prototyping, and industry-standard ASIC frontend verification methodologies.",
    highlights: ["Verilog HDL & Testbench Creation", "Combinational & Sequential Circuits", "Synthesis & Timing Constraints", "FPGA Implementation Flow", "RTL Verification Project"],
  },
  {
    id: 79957,
    name: "Data Analytics",
    category: "INTERNSHIP TRACKS",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(91337725)/CourseBundles(79957)/21251837-Data_Analytics.jpeg?Expires=1826000272&Signature=Qfyi2A0MWaXhSbxkCH6fwArpKnuCbCN9GQBOujunlueETdFCX6LqtYCbBh8rYVDNhQWwCJdaBHNQ0dXxwlo28vob8vUIITe9kqdsXBpwiJrhnMYSLBYjZ7NWrJ-BJ~wyp3TbjkcYwAMOiMlVv1zk9L4tz2ERnL4gFFbVuFIGoe7YcVFaeq5vvAFtaF0oCmHyyVqC6XiPqs~RV09jWnOKlHm-hPjGLkt7xaMqA43yUAxY7Axn~INoxZa8Ou0I6jorrmgW~KVWPEa77l1ZM9anxbbLTEFTrID1XXHfKyi0~vwHmR5WTCy2tuzBZpu~MYL4nRXkialvmNgeS~JgDJRvfA__&Key-Pair-Id=APKAIIFZDCEANAVU2VTA",
    cost: 885,
    striked_cost: 1999,
    rating: 4.8,
    num_of_rating: 130,
    duration: "6 Weeks",
    level: "All Levels",
    description: "Master modern data analysis with advanced SQL, Python Pandas, interactive Power BI business dashboards, and predictive reporting.",
    highlights: ["Advanced SQL & Data Modeling", "Python Pandas, NumPy & Seaborn", "Power BI Interactive Dashboards", "Statistical Hypothesis Testing", "Business Case Studies"],
  },
  {
    id: 79958,
    name: "AI and Machine Learning",
    category: "INTERNSHIP TRACKS",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(91337725)/CourseBundles(79958)/21251865-AI_and_Machine_Learning.jpeg?Expires=1826000356&Signature=O8ssD2GDK6WMcvvVexqqfCg~~wCOrtaOafGxzubVWNc1pP1rnjRs5VQdbEjOgImxa4HQD-opEOIqVKv1Py-EDXIaKU56RXLW8gGbDR4W7Sv0s4e44srn4CFRGLvo9yG4BibgTFZBjB9sFsT0Q-FHXTdSa4Jzg9tbvb2ygIQpG8AHDjGV-9vRh9IolVhJeGNqqmcpBXgSVbdjbzjmmhJCVdi7WV1JPjFtG8lpPn8m4L2lvbNFRhpaei94DI6-y-iSxyTDfZnpe8CclSPN5Vz7q620s59cE~yOtPLRobDEWLLZfzO7TS9kvJOt6NCDQZ1WF1lbo3eyJgRjXN2-7XU7xA__&Key-Pair-Id=APKAIIFZDCEANAV",
    cost: 885,
    striked_cost: 1999,
    rating: 4.9,
    num_of_rating: 160,
    duration: "6 Weeks",
    level: "Intermediate",
    description: "Supervised and unsupervised machine learning algorithms, deep neural networks, computer vision, and hands-on Scikit-Learn/PyTorch projects.",
    highlights: ["Regression & Classification Algorithms", "Neural Networks & Deep Learning", "Model Evaluation & Hyperparameter Tuning", "End-to-End ML Deployment", "Industry Certificate"],
  },
  {
    id: 47948,
    name: "Quantitative Aptitude",
    category: "GENERAL APTITUDE",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(90672133)/CourseBundles(47948)/4226112-QUANT_1.jpg",
    cost: 0,
    striked_cost: 0,
    rating: 4.9,
    num_of_rating: 420,
    duration: "4 Weeks",
    level: "Foundational",
    description: "Master mental math, fast calculation shortcuts, arithmetic, algebra, percentages, time & work, and speed problem solving for campus recruitment.",
    highlights: ["Speed Math & Short-Cut Techniques", "Percentages, Profit & Loss", "Time, Speed & Work Problems", "Full-Length Mock Aptitude Tests"],
  },
  {
    id: 48482,
    name: "Reasoning Ability",
    category: "GENERAL APTITUDE",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(90672133)/CourseBundles(48482)/4226118-reasoning_1.jpg",
    cost: 0,
    striked_cost: 0,
    rating: 4.8,
    num_of_rating: 380,
    duration: "4 Weeks",
    level: "Foundational",
    description: "Sharpen logical deduction, syllogisms, seating arrangements, complex puzzles, blood relations, and critical reasoning required for IT placement tests.",
    highlights: ["Analytical & Logical Reasoning", "Complex Seating Arrangements", "Syllogisms & Blood Relations", "Speed Tactics for Competitive Tests"],
  },
  {
    id: 48483,
    name: "Verbal Ability",
    category: "GENERAL APTITUDE",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(90672133)/CourseBundles(48483)/4226119-Verbal_ability_1.jpg",
    cost: 0,
    striked_cost: 0,
    rating: 4.7,
    num_of_rating: 290,
    duration: "3 Weeks",
    level: "Foundational",
    description: "Improve reading comprehension, grammar precision, sentence correction, para jumbles, and professional corporate vocabulary.",
    highlights: ["Reading Comprehension Strategies", "Error Spotting & Sentence Correction", "Vocabulary Building & Idioms", "Placement Interview English"],
  },
  {
    id: 48484,
    name: "Soft Skills",
    category: "GENERAL APTITUDE",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(90672133)/CourseBundles(48484)/4226121-Soft_skills_1.jpg",
    cost: 0,
    striked_cost: 0,
    rating: 4.9,
    num_of_rating: 310,
    duration: "2 Weeks",
    level: "All Levels",
    description: "Master professional interview etiquette, corporate email writing, group discussion techniques, presentation skills, and confident body language.",
    highlights: ["Group Discussion (GD) Simulations", "HR Interview Etiquette", "Professional Body Language", "Public Speaking Confidence"],
  },
  {
    id: 48485,
    name: "C Programming",
    category: "PROGRAMMING",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(90672133)/CourseBundles(48485)/4243079-C-PROGRAMMING.jpg",
    cost: 0,
    striked_cost: 0,
    rating: 4.8,
    num_of_rating: 510,
    duration: "4 Weeks",
    level: "Beginner",
    description: "Foundational concepts of structured programming, pointers, memory allocation, arrays, strings, and problem solving in C.",
    highlights: ["Control Flow & Loops", "Pointers & Memory Architecture", "Structures, Unions & File I/O", "100+ Coding Practice Problems"],
  },
  {
    id: 48486,
    name: "Python",
    category: "PROGRAMMING",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(90672133)/CourseBundles(48486)/4243082-PYTHON_PROGRAMMING.jpg",
    cost: 0,
    striked_cost: 0,
    rating: 4.9,
    num_of_rating: 640,
    duration: "4 Weeks",
    level: "Beginner to Intermediate",
    description: "Complete Python programming covering object-oriented programming (OOP), data structures, functional paradigms, and algorithm challenges.",
    highlights: ["Object-Oriented Programming (OOP)", "Built-in Data Structures & Comprehensions", "Exception Handling & File Operations", "Algorithmic Problem Solving"],
  },
  {
    id: 48487,
    name: "JAVA",
    category: "PROGRAMMING",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(90672133)/CourseBundles(48487)/4243083-JAVA_PROGRAMMING.jpg",
    cost: 0,
    striked_cost: 0,
    rating: 4.8,
    num_of_rating: 490,
    duration: "5 Weeks",
    level: "Intermediate",
    description: "In-depth Java core concepts, JVM internals, Collections Framework, multithreading, exception handling, and robust object-oriented software design.",
    highlights: ["Core Java & JVM Architecture", "Java Collections Framework", "Multithreading & Concurrency", "Design Patterns & Best Practices"],
  },
  {
    id: 48488,
    name: "DSA (Data Structures & Algorithms)",
    category: "PROGRAMMING",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(90672133)/CourseBundles(48488)/4243086-DSA_PROGRAMMING.jpg",
    cost: 0,
    striked_cost: 0,
    rating: 4.9,
    num_of_rating: 780,
    duration: "6 Weeks",
    level: "Intermediate to Advanced",
    description: "Comprehensive preparation covering Arrays, Linked Lists, Stacks, Queues, Binary Trees, Graphs, Dynamic Programming, and Big-O analysis.",
    highlights: ["Time & Space Complexity (Big-O)", "Linear Data Structures & Recursion", "Binary Trees, BSTs & Graphs", "Dynamic Programming & Greedy Algorithms"],
  },
  {
    id: 45188,
    name: "Accenture - 2025",
    category: "COMPANY SPECIFIC",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(90672133)/CourseBundles(45188)/4226106-accentre_test.jpg",
    cost: 499,
    striked_cost: 1299,
    rating: 4.9,
    num_of_rating: 210,
    duration: "3 Weeks",
    level: "Placement Preparation",
    description: "Targeted training module for Accenture Cognitive & Technical assessment, coding round, pseudocode questions, and communication tests.",
    highlights: ["Accenture Pattern Question Bank", "Pseudocode & Technical MCQs", "Communication Assessment Prep", "Full-Length Proctored Mocks"],
  },
  {
    id: 52460,
    name: "INFOSYS - 2025",
    category: "COMPANY SPECIFIC",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(90672133)/CourseBundles(45188)/4226106-accentre_test.jpg",
    cost: 499,
    striked_cost: 1299,
    rating: 4.8,
    num_of_rating: 190,
    duration: "3 Weeks",
    level: "Placement Preparation",
    description: "Specialized training for Infosys recruitment drive: mathematical ability, reasoning, verbal, pseudocode, and cryptarithmetic puzzles.",
    highlights: ["Infosys Latest Test Pattern", "Cryptarithmetic & Puzzle Solving", "Pseudocode & Numerical Ability", "Sectional Time Strategy"],
  },
  {
    id: 61336,
    name: "Hack with Infy",
    category: "COMPANY SPECIFIC",
    img_url: "https://dme2wmiz2suov.cloudfront.net/User(90672133)/CourseBundles(48486)/4243082-PYTHON_PROGRAMMING.jpg",
    cost: 0,
    striked_cost: 0,
    rating: 4.9,
    num_of_rating: 340,
    duration: "4 Weeks",
    level: "Advanced Coding",
    description: "Competitive programming and advanced problem solving curated specifically to clear HackWithInfy and earn Specialist Programmer (SP) roles.",
    highlights: ["Advanced Graph & Tree Algorithms", "Dynamic Programming Mastery", "Bit Manipulation & Math Tricks", "Live Hackathon Problem Sets"],
  },
];

const CATEGORIES = [
  "ALL COURSES",
  "INTERNSHIP TRACKS",
  "PROGRAMMING",
  "COMPANY SPECIFIC",
  "GENERAL APTITUDE",
] as const;

function CoursesPage() {
  const [activeCategory, setActiveCategory] = useState<string>("ALL COURSES");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [priceFilter, setPriceFilter] = useState<"all" | "free" | "paid">("all");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [enrolledSuccess, setEnrolledSuccess] = useState(false);

  const filteredCourses = useMemo(() => {
    return COURSES_DATA.filter((course) => {
      const matchesCategory =
        activeCategory === "ALL COURSES" || course.category === activeCategory;
      const matchesSearch =
        course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice =
        priceFilter === "all" ||
        (priceFilter === "free" && course.cost === 0) ||
        (priceFilter === "paid" && course.cost > 0);

      return matchesCategory && matchesSearch && matchesPrice;
    });
  }, [activeCategory, searchQuery, priceFilter]);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Shared Navigation Bar */}
      <Navbar onOpenLogin={() => setIsLoginModalOpen(true)} />

      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-navy pb-16 pt-12 text-navy-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-2 text-xs font-medium text-primary">
            <Link to="/" className="hover:underline flex items-center gap-1">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
            </Link>
            <span>/</span>
            <span className="text-navy-foreground/70">All Courses</span>
          </div>

          <div className="mt-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" /> Industry-Aligned Learning
              </div>
              <h1 className="mt-3 font-display text-3xl font-extrabold md:text-5xl">
                Explore All Courses & Tracks
              </h1>
              <p className="mt-2 max-w-2xl text-sm md:text-base text-navy-foreground/80">
                Sharpen your technical, analytical, and placement readiness with comprehensive internship tracks, coding bootcamps, and mock assessments.
              </p>
            </div>

            {/* Quick Search */}
            <div className="relative w-full max-w-md">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search courses, skills, or subjects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl border border-white/20 bg-white/10 py-3.5 pl-12 pr-10 text-sm text-white placeholder:text-white/60 focus:border-primary focus:bg-white/15 focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Control Bar */}
      <section className="sticky top-[69px] z-30 border-b border-border bg-card/90 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Pricing filter */}
          <div className="flex items-center gap-3 text-xs font-medium">
            <span className="flex items-center gap-1 text-muted-foreground">
              <Filter className="h-3.5 w-3.5" /> Price:
            </span>
            <div className="flex rounded-lg border border-border bg-muted/50 p-1">
              {(["all", "free", "paid"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPriceFilter(p)}
                  className={`rounded-md px-2.5 py-1 text-xs capitalize transition cursor-pointer ${
                    priceFilter === p
                      ? "bg-card font-semibold text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
              {filteredCourses.length} {filteredCourses.length === 1 ? "Course" : "Courses"}
            </span>
          </div>
        </div>
      </section>

      {/* Course Grid Section */}
      <main className="mx-auto max-w-7xl px-6 py-12">
        {filteredCourses.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border p-12 text-center">
            <BookOpen className="mx-auto h-12 w-12 text-muted-foreground/60" />
            <h3 className="mt-4 font-display text-lg font-bold">No courses found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Try adjusting your search query or switching categories.
            </p>
            <button
              onClick={() => {
                setActiveCategory("ALL COURSES");
                setSearchQuery("");
                setPriceFilter("all");
              }}
              className="mt-6 rounded-full bg-primary px-6 py-2.5 text-xs font-semibold uppercase text-primary-foreground hover:brightness-110"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCourses.map((c) => (
              <div
                key={c.id}
                onClick={() => setSelectedCourse(c)}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-border/60 bg-card shadow-sm transition hover:-translate-y-1.5 hover:shadow-xl cursor-pointer"
              >
                <div>
                  {/* Thumbnail Container */}
                  <div className="relative aspect-video w-full overflow-hidden bg-muted">
                    <img
                      src={c.img_url}
                      alt={c.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://i0.wp.com/talentshineindia.com/wp-content/uploads/2025/12/2150038861-e1765463926288.jpg?fit=450%2C301&ssl=1";
                      }}
                    />
                    <div className="absolute left-3 top-3 rounded-full bg-navy/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow backdrop-blur-xs">
                      {c.category}
                    </div>
                    {c.cost === 0 ? (
                      <div className="absolute right-3 top-3 rounded-full bg-emerald-500 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white shadow">
                        FREE
                      </div>
                    ) : (
                      <div className="absolute right-3 top-3 rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-bold text-primary-foreground shadow">
                        ₹{c.cost}
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-1.5 text-xs text-amber-500">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                      <span className="font-bold">{c.rating}</span>
                      <span className="text-muted-foreground">({c.num_of_rating})</span>
                      <span className="mx-1 text-muted-foreground/40">•</span>
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-3 w-3" /> {c.duration}
                      </span>
                    </div>

                    <h3 className="mt-2.5 line-clamp-2 font-display text-base font-bold leading-snug transition group-hover:text-primary">
                      {c.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                      {c.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="border-t border-border/50 bg-muted/20 px-5 py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-muted-foreground">
                        Fee
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display text-lg font-extrabold text-foreground">
                          {c.cost === 0 ? "FREE" : `₹${c.cost}`}
                        </span>
                        {c.striked_cost > 0 && (
                          <span className="text-xs text-muted-foreground line-through">
                            ₹{c.striked_cost}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCourse(c);
                      }}
                      className="rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-foreground transition hover:brightness-110 shadow-xs cursor-pointer"
                    >
                      {c.cost === 0 ? "Enroll Free" : "Enroll Now"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Course Details Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-card p-6 md:p-8 shadow-2xl">
            <button
              onClick={() => {
                setSelectedCourse(null);
                setEnrolledSuccess(false);
              }}
              className="absolute right-5 top-5 rounded-full bg-muted p-2 text-muted-foreground transition hover:bg-muted/80 hover:text-foreground cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {enrolledSuccess ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-500">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold">
                  Enrollment Successful!
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  You have successfully registered for <strong>{selectedCourse.name}</strong>. Our academic counselor will reach out to you with portal access and schedule details.
                </p>
                <button
                  onClick={() => {
                    setSelectedCourse(null);
                    setEnrolledSuccess(false);
                  }}
                  className="mt-6 rounded-full bg-primary px-8 py-3 text-sm font-semibold uppercase text-primary-foreground hover:brightness-110"
                >
                  Close & Continue
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {selectedCourse.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-amber-500">
                    <Star className="h-3.5 w-3.5 fill-amber-500" /> {selectedCourse.rating} ({selectedCourse.num_of_rating} ratings)
                  </span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-extrabold md:text-3xl">
                  {selectedCourse.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {selectedCourse.description}
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl bg-muted/50 p-4 text-center">
                  <div>
                    <span className="text-[11px] uppercase text-muted-foreground">Duration</span>
                    <p className="font-semibold">{selectedCourse.duration}</p>
                  </div>
                  <div>
                    <span className="text-[11px] uppercase text-muted-foreground">Level</span>
                    <p className="font-semibold">{selectedCourse.level}</p>
                  </div>
                  <div>
                    <span className="text-[11px] uppercase text-muted-foreground">Certificate</span>
                    <p className="font-semibold text-emerald-500">Included</p>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-muted-foreground">
                    What You Will Learn
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedCourse.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 rounded-2xl border border-border bg-muted/30 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs uppercase font-medium text-muted-foreground">
                        Enrollment Fee
                      </span>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-2xl font-extrabold text-foreground">
                          {selectedCourse.cost === 0 ? "FREE" : `₹${selectedCourse.cost}`}
                        </span>
                        {selectedCourse.striked_cost > 0 && (
                          <span className="text-sm text-muted-foreground line-through">
                            ₹{selectedCourse.striked_cost}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => setEnrolledSuccess(true)}
                      className="rounded-full bg-primary px-8 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-lg transition hover:brightness-110 cursor-pointer"
                    >
                      {selectedCourse.cost === 0 ? "Instant Free Enroll" : "Confirm Enrollment"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Student Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-md rounded-3xl bg-card p-8 shadow-2xl">
            <button
              onClick={() => setIsLoginModalOpen(false)}
              className="absolute right-5 top-5 rounded-full bg-muted p-2 text-muted-foreground transition hover:bg-muted/80 hover:text-foreground cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 text-primary">
                <User className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold">Student Portal Login</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Access your enrolled courses, assessments & certificates
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Login successful! Redirecting to student dashboard...");
                setIsLoginModalOpen(false);
              }}
              className="mt-6 space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-muted-foreground">Email / Roll Number</label>
                <input
                  type="text"
                  required
                  placeholder="student@example.com"
                  className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="font-semibold text-primary hover:underline">
                  Forgot Password?
                </a>
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-primary py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow transition hover:brightness-110 cursor-pointer"
              >
                Sign In
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Shared Footer */}
      <Footer />
    </div>
  );
}