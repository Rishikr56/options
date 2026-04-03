import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const typeConfig = {
  bank: {
    bg: "bg-[#0C447C]",
    badge: "bg-[#E6F1FB] text-[#0C447C]",
    label: "Bank",
    sub: "Credit Card Loan",
  },
  finance: {
    bg: "bg-[#185FA5]",
    badge: "bg-[#dbeeff] text-[#185FA5]",
    label: "Finance",
    sub: "Personal Finance",
  },
  loan: {
    bg: "bg-[#378ADD]",
    badge: "bg-[#cce4ff] text-[#1558a8]",
    label: "Loan",
    sub: "Instant Loan",
  },
};

const services = [
  {
    name: "HDFC Bank",
    sub: "Credit Card Loan",
    type: "bank",
    link: "/hdfc-bank-credit-card-loan",
  },
  {
    name: "SBI Bank",
    sub: "Credit Card Loan",
    type: "bank",
    link: "/sbi-bank-credit-card-loan",
  },
  {
    name: "InCred Finance",
    sub: "Personal Finance",
    type: "finance",
    link: "/inCred-finance",
  },
  { name: "Cashvia", sub: "Quick Finance", type: "finance", link: "/Cashvia" },
  {
    name: "BrightLoans",
    sub: "Instant Loan",
    type: "loan",
    link: "/BrightLoans",
  },
  { name: "Loan 112", sub: "Emergency Loan", type: "loan", link: "/Loan-112" },
  {
    name: "Emergency Paisa",
    sub: "Instant Loan",
    type: "loan",
    link: "/Emergency-Paisa",
  },
  {
    name: "Money Bazar",
    sub: "Loan Marketplace",
    type: "finance",
    link: "/Money-Bazar",
  },
  { name: "Kredito 24", sub: "Quick Loan", type: "loan", link: "/Kredito-24" },
  {
    name: "Tez Credit",
    sub: "Digital Loan",
    type: "loan",
    link: "/Tez-Credit",
  },
  { name: "Branch", sub: "Digital Finance", type: "finance", link: "/Branch" },
];

const filters = ["All", "Banks", "Finance", "Loans"];

export default function Services() {
  const navigate = useNavigate();
  const [active, setActive] = useState("All");

  const filtered = services.filter((s) => {
    if (active === "All") return true;
    if (active === "Banks") return s.type === "bank";
    if (active === "Finance") return s.type === "finance";
    if (active === "Loans") return s.type === "loan";
  });

  return (
    <div className="bg-[#f0f6ff] rounded-2xl p-5">
      <div className="flex items-center justify-between mb-1">
        <div>
          <p className="text-[11px] font-semibold text-[#378ADD] uppercase tracking-widest mb-1">
            Loan & Finance
          </p>
          <h2 className="text-[18px] font-bold text-[#0C2D5A]">Our Partners</h2>
        </div>
        <span className="bg-[#1558a8] text-white text-[11px] font-semibold px-3 py-1.5 rounded-full">
          {services.length} Active
        </span>
      </div>

      <div className="flex gap-2 mt-4 mb-4 flex-wrap">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`text-[11px] font-semibold px-4 py-1.5 rounded-full border transition-all ${
              active === f
                ? "bg-[#1558a8] text-white border-[#1558a8]"
                : "bg-white text-[#1558a8] border-[#c5dcf5]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        {filtered.map((s, i) => {
          const c = typeConfig[s.type];
          return (
            <div
              onClick={()=>navigate(s.link)}
              key={i}
              className="bg-white border border-[#e2eaf4] rounded-2xl px-4 py-3 flex items-center gap-3 cursor-pointer hover:border-[#378ADD] hover:shadow-[0_2px_12px_rgba(55,138,221,0.10)] transition-all"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-[15px] flex-shrink-0 ${c.bg}`}
              >
                {s.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13.5px] font-semibold text-[#0C2D5A] m-0">
                  {s.name}
                </p>
                <p className="text-[11px] text-[#6b8ab0] m-0 mt-0.5">{s.sub}</p>
              </div>
              <span
                className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${c.badge}`}
              >
                {c.label}
              </span>
              <svg
                className="w-4 h-4 opacity-30 flex-shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1558a8"
                strokeWidth="2.5"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}
