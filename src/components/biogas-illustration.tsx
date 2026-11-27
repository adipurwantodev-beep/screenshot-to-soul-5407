import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BiogasIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 390"
      role="img"
      aria-label="Illustration of organic waste feeding a biogas digester beside crops and a small energy lamp"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M0 285c74-22 143-17 208 4 75 24 156 28 352-12v113H0V285Z" className="fill-soft-sage" />
      <path d="M0 323c96-24 184-18 278 4 100 24 184 19 282-8v71H0v-67Z" className="fill-sage" />
      <circle cx="466" cy="77" r="30" className="fill-sun" />
      <path d="M467 28v-12m0 122v-12m49-49h13m-123 0h13m83-34 9-9m-86 86 9-9m68 0 9 9m-86-86 9 9" className="stroke-sun" strokeWidth="4" strokeLinecap="round" />

      <path d="M75 305c-6-28 2-50 20-68 5 24 1 45-20 68Zm19 10c4-29 18-46 43-55-4 25-16 43-43 55Zm-29 3c-17-19-21-39-12-63 16 18 21 38 12 63Z" className="fill-forest" />
      <path d="M81 323c1-31 7-60 17-86m-2 81 25-48m-36 44-13-51" className="stroke-forest" strokeWidth="4" strokeLinecap="round" />
      <path d="M50 326h75" className="stroke-forest" strokeWidth="5" strokeLinecap="round" />

      <path d="M153 204h44v91h-44z" className="fill-amber-soft" />
      <path d="M150 204h50l-25-25-25 25Z" className="fill-sun" />
      <path d="M165 223h20m-20 17h20m-20 17h20" className="stroke-amber" strokeWidth="4" strokeLinecap="round" />
      <path d="M172 295v27m8-27v27" className="stroke-forest" strokeWidth="4" />
      <path d="M161 322h31" className="stroke-forest" strokeWidth="5" strokeLinecap="round" />

      <path d="M221 177c0-21 17-38 38-38h86c21 0 38 17 38 38v105H221V177Z" className="fill-card stroke-forest" strokeWidth="5" />
      <path d="M221 177c0-21 17-38 38-38h86c21 0 38 17 38 38v17H221v-17Z" className="fill-forest" />
      <path d="M221 253h162v29H221z" className="fill-emerald-soft" />
      <path d="M244 216v18m38-18v18m38-18v18m38-18v18" className="stroke-sage" strokeWidth="8" strokeLinecap="round" />
      <path d="M246 282v24m108-24v24" className="stroke-forest" strokeWidth="5" />
      <path d="M238 306h124" className="stroke-forest" strokeWidth="5" strokeLinecap="round" />
      <path d="M257 116v-19c0-12 10-22 22-22h49c12 0 22 10 22 22v19" className="stroke-forest" strokeWidth="6" fill="none" />
      <path d="M279 75h49" className="stroke-forest" strokeWidth="6" strokeLinecap="round" />
      <path d="M291 66c-8-8-6-18 3-24m18 24c8-8 6-18-3-24" className="stroke-emerald" strokeWidth="4" strokeLinecap="round" fill="none" />

      <path d="M368 95h62c15 0 27 12 27 27v8" className="stroke-forest" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M457 132v20" className="stroke-forest" strokeWidth="6" strokeLinecap="round" />
      <path d="M443 157c0-8 6-14 14-14s14 6 14 14l-5 15h-18l-5-15Z" className="fill-sun" />
      <path d="M451 178h12m-10 7h8" className="stroke-amber" strokeWidth="3" strokeLinecap="round" />
      <path d="m418 101 8-8m-4 22h11" className="stroke-emerald" strokeWidth="3" strokeLinecap="round" />

      <path d="M150 246h44c12 0 20-8 20-20v-24" className="stroke-amber" strokeWidth="5" strokeDasharray="7 8" fill="none" strokeLinecap="round" />
      <path d="M207 202h8v12" className="stroke-amber" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M354 112h17c14 0 24 10 24 24v18" className="stroke-emerald" strokeWidth="5" strokeDasharray="7 8" fill="none" strokeLinecap="round" />

      <path d="M410 313c4-19 16-31 35-34-2 18-13 30-35 34Zm-3 4c-16-9-22-23-18-43 15 10 22 23 18 43Zm5-1c7-16 20-23 40-21-8 15-21 22-40 21Z" className="fill-forest" />
      <path d="M414 326c1-15 7-31 20-45m-18 45-15-38m16 37 24-21" className="stroke-forest" strokeWidth="4" strokeLinecap="round" />
      <path d="M397 328h68" className="stroke-forest" strokeWidth="5" strokeLinecap="round" />
      <circle cx="113" cy="135" r="4" className="fill-emerald" />
      <circle cx="131" cy="109" r="3" className="fill-sun" />
      <circle cx="192" cy="120" r="4" className="fill-emerald" />
      <circle cx="432" cy="214" r="4" className="fill-sun" />
    </svg>
  );
}

const digestionStages = [
  { name: "Hydrolysis", detail: "Complex carbohydrates, proteins, and fats become smaller soluble molecules." },
  { name: "Acidogenesis", detail: "Microbes turn those smaller molecules into organic acids and other intermediate compounds." },
  { name: "Acetogenesis", detail: "Intermediate compounds are converted into acetate, hydrogen, and carbon dioxide." },
  { name: "Methanogenesis", detail: "Methanogens produce methane from acetate or from hydrogen and carbon dioxide." },
];

export function DigestionDiagram() {
  const [selected, setSelected] = useState(0);
  const stage = digestionStages[selected] ?? digestionStages[0];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {digestionStages.map((item, index) => (
          <Button
            key={item.name}
            variant={selected === index ? "default" : "outline"}
            className="h-auto min-h-12 justify-start whitespace-normal px-3 py-2 text-left"
            onClick={() => setSelected(index)}
            aria-pressed={selected === index}
          >
            <span className="mr-2 grid size-6 shrink-0 place-items-center rounded-full bg-primary-foreground/15 text-xs">{index + 1}</span>
            <span>{item.name}</span>
          </Button>
        ))}
      </div>
      <div className="flex items-start gap-3 rounded-xl bg-soft-sage p-4">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-card text-forest"><ArrowRight size={16} /></span>
        <div>
          <p className="font-semibold text-foreground">{stage?.name}</p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{stage?.detail}</p>
        </div>
      </div>
      <p className="text-xs leading-5 text-muted-foreground">These stages are connected microbial processes, not four separate pieces of equipment.</p>
    </div>
  );
}

export function CompositionBars() {
  const values = [
    { name: "Methane", percent: 58, color: "bg-forest" },
    { name: "Carbon dioxide", percent: 38, color: "bg-emerald" },
    { name: "Other gases & vapor", percent: 4, color: "bg-sun" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex h-5 overflow-hidden rounded-full bg-muted" aria-label="Illustrative biogas composition chart">
        {values.map((item) => <div key={item.name} className={item.color} style={{ width: `${item.percent}%` }} title={`${item.name}: illustrative ${item.percent}%`} />)}
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {values.map((item) => (
          <div key={item.name} className="flex items-center gap-2 text-sm">
            <span className={`size-2.5 rounded-full ${item.color}`} />
            <span className="text-muted-foreground">{item.name}</span>
            <strong className="ml-auto tabular-nums text-foreground">~{item.percent}%</strong>
          </div>
        ))}
      </div>
      <p className="text-xs leading-5 text-muted-foreground">Illustrative values for learning only. Actual gas composition varies and requires appropriate testing.</p>
    </div>
  );
}

export function SystemDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 680 260" role="img" aria-label="Conceptual biogas system showing feedstock, digester, gas path, and digestate" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M90 126h126m132 0h107m-56 0v56h122" className="stroke-forest" strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray="8 7" />
      <path d="m203 117 14 9-14 9m238-18 14 9-14 9m-10 48 9 14 9-14" className="stroke-emerald" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="22" y="88" width="82" height="76" rx="16" className="fill-soft-sage" />
      <path d="M42 126c10-20 17 15 28-5 7-14 12 3 18 10" className="stroke-forest" strokeWidth="5" fill="none" strokeLinecap="round" />
      <text x="63" y="193" textAnchor="middle" className="fill-foreground" fontSize="12">Feedstock</text>
      <rect x="217" y="57" width="134" height="137" rx="34" className="fill-card stroke-forest" strokeWidth="4" />
      <path d="M219 105h130v88H219z" className="fill-emerald-soft" />
      <path d="M244 57c0-18 15-33 33-33h28c18 0 33 15 33 33" className="stroke-forest" strokeWidth="5" fill="none" />
      <text x="284" y="222" textAnchor="middle" className="fill-foreground" fontSize="12">Digester</text>
      <rect x="452" y="88" width="96" height="76" rx="18" className="fill-sage" />
      <path d="M473 117h54m-54 15h38" className="stroke-forest" strokeWidth="4" strokeLinecap="round" />
      <text x="500" y="193" textAnchor="middle" className="fill-foreground" fontSize="12">Gas storage</text>
      <rect x="562" y="162" width="94" height="58" rx="14" className="fill-amber-soft" />
      <path d="M583 183h52m-42 12h31" className="stroke-amber" strokeWidth="4" strokeLinecap="round" />
      <text x="609" y="239" textAnchor="middle" className="fill-foreground" fontSize="11">Digestate</text>
      <rect x="566" y="43" width="88" height="66" rx="14" className="fill-soft-sage" />
      <path d="M588 85h44m-22-23v23m-11-12 11-11 11 11" className="stroke-emerald" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="610" y="127" textAnchor="middle" className="fill-foreground" fontSize="11">Use equipment</text>
    </svg>
  );
}