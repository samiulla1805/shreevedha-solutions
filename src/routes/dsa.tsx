import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Code2, CheckCircle2, Circle, Star, ArrowRight, ExternalLink,
  ChevronDown, ChevronRight, Terminal, Sparkles, Filter, Play
} from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export const Route = createFileRoute("/dsa")({
  head: () => ({
    meta: [
      { title: "Structured 450+ DSA Sheet & Roadmap – Shreevedha Solutions" },
      { name: "description", content: "Master Data Structures & Algorithms with our step-by-step 450 problem roadmap: Arrays, Trees, Dynamic Programming, and Graph Algorithms." },
    ],
  }),
  component: DSARoadmapPage,
});

interface Problem {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  topic: string;
  companyTags: string[];
  solved: boolean;
}

const PROBLEMS: Problem[] = [
  { id: 1, title: "Two Sum (Array Hashing)", difficulty: "Easy", topic: "Arrays", companyTags: ["TCS", "Accenture", "Amazon"], solved: true },
  { id: 2, title: "Maximum Subarray Sum (Kadane's)", difficulty: "Medium", topic: "Arrays", companyTags: ["Infosys", "Cognizant", "Microsoft"], solved: true },
  { id: 3, title: "Trapping Rainwater", difficulty: "Hard", topic: "Arrays", companyTags: ["Amazon", "Google"], solved: false },
  { id: 4, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", topic: "Sliding Window", companyTags: ["Accenture", "TCS Prime"], solved: true },
  { id: 5, title: "Search in Rotated Sorted Array", difficulty: "Medium", topic: "Binary Search", companyTags: ["Infosys SP", "Amazon"], solved: false },
  { id: 6, title: "Reverse a Linked List", difficulty: "Easy", topic: "Linked List", companyTags: ["Wipro", "TCS", "Capgemini"], solved: true },
  { id: 7, title: "Detect Loop in Linked List (Floyd's)", difficulty: "Easy", topic: "Linked List", companyTags: ["Accenture", "Cognizant"], solved: true },
  { id: 8, title: "Lowest Common Ancestor in Binary Tree", difficulty: "Medium", topic: "Trees", companyTags: ["Amazon", "Infosys SP"], solved: false },
  { id: 9, title: "Diameter of Binary Tree", difficulty: "Easy", topic: "Trees", companyTags: ["TCS", "Wipro"], solved: false },
  { id: 10, title: "0/1 Knapsack Problem", difficulty: "Medium", topic: "Dynamic Programming", companyTags: ["Infosys SP", "Accenture FSE"], solved: false },
  { id: 11, title: "Longest Increasing Subsequence (LIS)", difficulty: "Medium", topic: "Dynamic Programming", companyTags: ["Amazon", "Google"], solved: false },
  { id: 12, title: "Dijkstra's Shortest Path Algorithm", difficulty: "Hard", topic: "Graphs", companyTags: ["Amazon", "Infosys SP"], solved: false },
];

function DSARoadmapPage() {
  const [filterTopic, setFilterTopic] = useState("All");
  const [problemsList, setProblemsList] = useState(PROBLEMS);

  const toggleSolved = (id: number) => {
    setProblemsList((prev) =>
      prev.map((p) => (p.id === id ? { ...p, solved: !p.solved } : p))
    );
  };

  const solvedCount = problemsList.filter((p) => p.solved).length;
  const progressPercent = Math.round((solvedCount / problemsList.length) * 100);

  const filtered = problemsList.filter(
    (p) => filterTopic === "All" || p.topic === filterTopic
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-800 antialiased selection:bg-orange-500 selection:text-white">
      <Navbar />

      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white to-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="rounded-full bg-emerald-100 border border-emerald-200 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
            Algorithmic Mastery Roadmap
          </span>
          <h1 className="mt-4 font-display text-3xl font-black text-slate-900 md:text-5xl lg:text-6xl">
            Step-by-Step 450+ DSA Ladder
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600 md:text-base">
            No random tutorials. Follow a proven, topic-by-topic curriculum from Arrays to Dynamic Programming with live company frequency tags.
          </p>

          {/* Progress Banner */}
          <div className="mx-auto mt-8 max-w-md rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Your Progress: {solvedCount} of {problemsList.length} Solved</span>
              <span className="text-emerald-600 font-extrabold">{progressPercent}%</span>
            </div>
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-orange-500 transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Roadmap & Problems Table */}
      <main className="mx-auto max-w-7xl px-6 py-12">
        {/* Topic Filters */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-6">
          {["All", "Arrays", "Sliding Window", "Binary Search", "Linked List", "Trees", "Dynamic Programming", "Graphs"].map((t) => (
            <button
              key={t}
              onClick={() => setFilterTopic(t)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                filterTopic === t
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                  : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Problems Table */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6">Problem Title</th>
                  <th className="py-4 px-6">Difficulty</th>
                  <th className="py-4 px-6">Topic</th>
                  <th className="py-4 px-6">Company Tags</th>
                  <th className="py-4 px-6 text-right">Practice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((prob) => (
                  <tr key={prob.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-4 px-6">
                      <button
                        onClick={() => toggleSolved(prob.id)}
                        className="cursor-pointer"
                      >
                        {prob.solved ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                        ) : (
                          <Circle className="h-5 w-5 text-slate-300 hover:text-slate-500" />
                        )}
                      </button>
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-900">
                      {prob.title}
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          prob.difficulty === "Easy"
                            ? "bg-emerald-100 text-emerald-800"
                            : prob.difficulty === "Medium"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {prob.difficulty}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-600 font-medium">{prob.topic}</td>
                    <td className="py-4 px-6">
                      <div className="flex flex-wrap gap-1.5">
                        {prob.companyTags.map((c) => (
                          <span
                            key={c}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] text-slate-600 font-semibold"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <Link
                        to="/courses"
                        className="inline-flex items-center gap-1 rounded-lg bg-orange-50 border border-orange-200 px-3 py-1.5 text-xs font-bold text-orange-600 hover:bg-orange-100 transition"
                      >
                        Solve <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
