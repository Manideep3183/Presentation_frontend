export interface Innovation {
  id: string;
  name: string;
  gap: string;
  purpose: string;
  howItWorks: string;
  keyUseCases: string[];
  implementationSimple: string;
}

export interface Phase {
  id: string;
  number: number;
  title: string;
  description: string;
  zone?: string;
  innovations: Innovation[];
}

export const phases: Phase[] = [
  {
    id: "phase-1",
    number: 1,
    title: "Clinical Development & Intelligent Site Selection",
    description: "Before any label exists, clinical trials must be designed and executed. Site selection is critical—poorly chosen sites can fail to recruit on time or violate FDA diversity requirements (FDORA). This phase uses data-driven intelligence to rank trial sites based on historical performance and demographic access, ensuring both speed and regulatory compliance from day one.",
    zone: "Zone 1 – Clinical Handoff (Data Foundation)",
    innovations: [
      {
        id: "innovation-1-1",
        name: "Intelligent Site Selector",
        gap: "Blind, relationship-based site selection; weak FDORA diversity compliance.",
        purpose: "Rank potential sites by recruitment performance and diversity access.",
        howItWorks: "Weighted scoring from historical trial performance + census demographics.",
        keyUseCases: [
          "Choosing sites that are both fast-recruiting and diversity-compliant"
        ],
        implementationSimple: "Python scoring service reading historical site KPIs + public demographic data, outputting a JSON list of ranked sites."
      }
    ]
  },
  {
    id: "phase-2",
    number: 2,
    title: "Clinical Data Handoff / Evidence Foundation",
    description: "After trials complete, clinical data (CSRs, statistical reports) must be locked and handed over to regulatory writing teams. The key challenge: every claim in the label must be traceable to specific clinical evidence. Without this linkage, FDA questions can delay approval, and unsubstantiated claims can lead to rejection. This phase builds a semantic bridge between label text and underlying trial data.",
    zone: "Zone 1 – Clinical Handoff (Data Foundation)",
    innovations: [
      {
        id: "innovation-2-1",
        name: "Evidence Traceability Engine / Layer",
        gap: "Claims not traceable to exact CSR tables; slow verification.",
        purpose: "Link each label claim to precise clinical evidence.",
        howItWorks: "Semantic RAG over CSR text/tables with metadata; returns linked snippets.",
        keyUseCases: [
          "Verifying bold claims",
          "Answering FDA evidence questions",
          "Checking marketing assets"
        ],
        implementationSimple: "Ingest CSR docs into a vector database (e.g., FAISS/pgvector) with study metadata and expose a simple `/trace_evidence` API that returns top-matching snippets + provenance."
      }
    ]
  },
  {
    id: "phase-3",
    number: 3,
    title: "Regulatory Submission Preparation",
    description: "Once the label is drafted, it must be technically formatted, compared against competitors for differentiation, and checked for precedent violations. Common pitfalls include overlooking subtle wording that previously triggered FDA warnings or using outdated SPL formatting. This phase applies AI-powered comparison, precedent mining, and template automation to reduce human error and accelerate submission quality.",
    zone: "Zone 2 – Regulatory Submission (The Gatekeeper)",
    innovations: [
      {
        id: "innovation-3-1",
        name: "Intelligent Label Comparator",
        gap: "Manual label comparison misses subtle but critical safety / indication differences.",
        purpose: "Compute semantic deltas between draft, prior, and competitor labels.",
        howItWorks: "Slicer → RxBERT+FAISS Aligner → LLM Judge → per-section JSON.",
        keyUseCases: [
          "Draft vs prior label",
          "Draft vs competitor",
          "FDA cycle comparisons",
          "Competitor drift"
        ],
        implementationSimple: "Semantic diff engine using embeddings and LLM-based comparison to identify meaningful changes between labels."
      },
      {
        id: "innovation-3-2",
        name: "Precedent Engine",
        gap: "Lack of insight into why FDA forced specific wording on competitors.",
        purpose: "Surface past FDA decisions to warn of risks and mine opportunities.",
        howItWorks: "RAG search over FDA reviews and SBAs keyed by Comparator risk flags.",
        keyUseCases: [
          "Avoiding known traps",
          "Strengthening weak claims",
          "Aligning with current standard of care"
        ],
        implementationSimple: "Index historic FDA labels/review documents in the same vector store, then run claim-text queries and apply a small rule engine to tag results as risk or opportunity."
      },
      {
        id: "innovation-3-3",
        name: "Question Anticipator",
        gap: "Teams blindsided by predictable FDA questions.",
        purpose: "Predict likely IRs based on similar drugs and label weak points.",
        howItWorks: "Pattern-mines historic FDA Q&A, maps patterns to current draft sections.",
        keyUseCases: [
          "Pre-submission prep decks",
          "Governance briefings",
          "Label iteration planning"
        ],
        implementationSimple: "Train or prompt an LLM over a corpus of past FDA questions, then run draft-label sections through a classifier that outputs top-N likely questions plus links to supporting evidence via the traceability API."
      },
      {
        id: "innovation-3-4",
        name: "Auto-Formatter (SPL XML Template Engine)",
        gap: "Technical SPL formatting errors cause avoidable rejections.",
        purpose: "Map finalized content into valid FDA SPL (HL7 XML).",
        howItWorks: "Deterministic template engine fills out schema-compliant XML from structured text/JSON.",
        keyUseCases: [
          "Initial label submission",
          "Reformatting after IR-driven changes"
        ],
        implementationSimple: "Python script using Jinja2 (or similar) templates to transform a validated JSON label structure into SPL XML, validated with an XSD schema check."
      }
    ]
  },
  {
    id: "phase-4",
    number: 4,
    title: "FDA Review Cycle (Active Negotiation)",
    description: "After submission, the FDA issues Information Requests (IRs) that can range from simple wording clarifications to demands for new clinical analyses. Response time windows are tight, and inconsistent answers across cycles can undermine credibility. This phase provides institutional memory, automatic event classification, intelligent routing, and draft response generation to ensure fast, consistent, evidence-backed replies.",
    zone: "Zone 2 – Regulatory Submission (The Gatekeeper)",
    innovations: [
      {
        id: "innovation-4-1",
        name: "Memory Layer / Review Ledger",
        gap: "Institutional amnesia across cycles; inconsistent responses.",
        purpose: "Persist and retrieve prior arguments, decisions, and IR responses.",
        howItWorks: "Vector store indexing submissions, FDA comments, and replies.",
        keyUseCases: [
          "Detect recurring objections",
          "Avoid contradicting earlier positions"
        ],
        implementationSimple: "Store all submissions, IRs, and responses in a document store + vector index (e.g., Elasticsearch + embeddings) keyed by topic/section so tools can query 'similar prior discussions'."
      },
      {
        id: "innovation-4-2",
        name: "Comparator as Ingestion & Event Classifier",
        gap: "Unclear event types from FDA feedback.",
        purpose: "Parse FDA feedback vs current submission and classify event type.",
        howItWorks: "Reuse Comparator diff output and add lightweight classifier.",
        keyUseCases: [
          "Evidence Request classification",
          "Wording Tweak detection",
          "New Claim identification"
        ],
        implementationSimple: "Reuse the Comparator's diff output and add a lightweight classifier (rules + LLM) that maps each diff to a small set of `event_type` labels."
      },
      {
        id: "innovation-4-3",
        name: "MCP Router Logic",
        gap: "Manual tool selection based on feedback type.",
        purpose: "Route feedback to relevant tools automatically.",
        howItWorks: "Based on event type, trigger only the relevant tools.",
        keyUseCases: [
          "Automated Evidence Traceability invocation",
          "Smart Precedent lookups",
          "Conditional IR Assistant activation"
        ],
        implementationSimple: "A routing function inside the MCP server that looks at `event_type` and conditionally calls underlying tools according to a simple truth table."
      },
      {
        id: "innovation-4-4",
        name: "IR Assistant",
        gap: "Scramble to draft complex IR responses under time pressure.",
        purpose: "Assemble consistent, data-backed response packages.",
        howItWorks: "Uses Comparator classification, Memory Layer, and Evidence Traceability.",
        keyUseCases: [
          "Evidence-focused IRs",
          "Recurring objections",
          "New claims in mid-cycle"
        ],
        implementationSimple: "Orchestrator service that pulls context from Memory, Traceability, and Precedent tools, then prompts an LLM to draft a structured IR response plus references."
      }
    ]
  },
  {
    id: "phase-5",
    number: 5,
    title: "Commercial Launch Preparation",
    description: "With an approved label in hand, marketing and sales teams prepare campaigns and materials. The challenge: staying within label boundaries while maximizing message strength. Off-label promotion risks severe penalties; overly cautious language leaves competitive advantage on the table. This phase analyzes campaign copy against the approved label, flagging risky claims and suggesting stronger but compliant alternatives to streamline Medical-Legal-Regulatory (MLR) review.",
    zone: "Zone 3 – Commercial Launch (The Sword)",
    innovations: [
      {
        id: "innovation-5-1",
        name: "Claim Boundary Analyzer",
        gap: "Off-label or overly timid marketing language; slow MLR.",
        purpose: "Automatically flag off-label statements and suggest stronger but compliant alternatives.",
        howItWorks: "Compares campaign text to approved label + evidence, labels claims Green/Yellow/Red.",
        keyUseCases: [
          "Pre-MLR self-checks",
          "Cross-channel consistency",
          "Sales copy optimization within label"
        ],
        implementationSimple: "LLM-based classifier that takes each sentence plus the approved label/evidence context and returns a boundary label (Green/Yellow/Red) and a suggested compliant rewrite when needed."
      }
    ]
  },
  {
    id: "phase-6",
    number: 6,
    title: "Post-Marketing Surveillance & Lifecycle Management",
    description: "Once the drug is on the market, safety signals can emerge from patient reports, and competitors can update their labels with new indications or warnings. Traditional pharmacovigilance is reactive; competitive intelligence is manual and slow. This phase continuously monitors social channels for early safety trends, tracks competitor label changes via DailyMed, and flags threats or opportunities in real-time, enabling proactive lifecycle management and strategic positioning.",
    zone: "Zone 4 – Post-Market Surveillance (The Shield & Radar)",
    innovations: [
      {
        id: "innovation-6-1",
        name: "Safety Radar",
        gap: "Passive pharmacovigilance; late awareness of emerging issues.",
        purpose: "Detect early safety signals from social channels and map them to label concepts.",
        howItWorks: "Scrapes forums/social, normalizes slang to MedDRA-like terms, tracks spikes and maps to label sections.",
        keyUseCases: [
          "Early detection of nausea spikes",
          "Paresthesia ('brain zaps') tracking",
          "Signal emergence monitoring"
        ],
        implementationSimple: "ETL pipeline (scheduled jobs) that pulls social/forum data, runs a symptom NER/classifier model, stores counts in a time-series DB, and emits alerts when thresholds are exceeded."
      },
      {
        id: "innovation-6-2",
        name: "Automated Competitor Threat Engine",
        gap: "Blindness to competitor label updates.",
        purpose: "Continuously watch competitor labels and flag strategic threats/opportunities.",
        howItWorks: "Scheduled DailyMed checks → Comparator on old vs new labels → semantic deltas.",
        keyUseCases: [
          "New indications added",
          "New boxed warnings",
          "Broad class-wide guidance changes"
        ],
        implementationSimple: "Cron + DailyMed + Comparator + rules-based scoring to identify and categorize competitor label changes."
      },
      {
        id: "innovation-6-3",
        name: "Impact Simulator",
        gap: "Hard to translate label/safety changes into business/regulatory impact.",
        purpose: "Convert comparator deltas + safety signals into impact scores and next-step recommendations.",
        howItWorks: "Rules classify events (threat, opportunity, risk) and score 1–10 with short 'So what?' narratives.",
        keyUseCases: [
          "Competitor gains pediatric indication",
          "Competitor gains boxed warning",
          "Converging guidance pressure"
        ],
        implementationSimple: "Small rules-and-scoring module that ingests standardized 'event' JSON (from Comparator and Safety Radar) and outputs a numeric score plus a short, human-readable recommendation block."
      }
    ]
  }
];
