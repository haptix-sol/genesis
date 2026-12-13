import React, { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  BrainCircuit,
  ChevronRight,
  Clock,
  GraduationCap,
  Lightbulb,
  Lock,
  MessageCircle,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";

const AI_ENDPOINT = import.meta.env.VITE_AI_TUTOR_ENDPOINT?.trim();

const LEARNING_TRACKS = [
  {
    title: "Hair & scalp",
    detail: "Assessment frameworks",
    prompt: "Teach me a structured consultation framework for hair loss.",
    icon: Sparkles,
  },
  {
    title: "Clinical dermatology",
    detail: "Acne and pigmentation",
    prompt: "Quiz me on safe melasma counselling.",
    icon: BookOpen,
  },
  {
    title: "Procedure safety",
    detail: "Consent and aftercare",
    prompt: "How should a clinic document laser procedure consent?",
    icon: ShieldCheck,
  },
  {
    title: "Patient communication",
    detail: "Clear, empathetic education",
    prompt: "Help me explain realistic treatment expectations to a patient.",
    icon: MessageCircle,
  },
];

const QUICK_PROMPTS = [
  "Explain GFC and PRP at a high level",
  "Quiz me on acne consultation red flags",
  "Build a melasma counselling checklist",
  "Teach me better follow-up documentation",
];

const KNOWLEDGE = [
  {
    match: ["hair loss", "alopecia", "scalp", "trichology"],
    title: "A structured hair-loss consultation",
    intro: "Use a repeatable framework so the history, scalp findings, and patient goals stay connected.",
    bullets: [
      "Clarify onset, pattern, tempo, shedding, symptoms, triggers, family history, medicines, nutrition, and systemic symptoms.",
      "Examine density and distribution, hair-shaft calibre, scalp inflammation or scale, scarring clues, and pull-test findings where appropriate.",
      "Separate pattern loss, shedding disorders, inflammatory disease, and scarring processes before discussing a plan.",
      "Document baseline photographs consistently and agree on measurable review points rather than promising a specific result.",
    ],
    checkpoint: "Learning check: which finding would make you prioritise evaluation for a scarring alopecia?",
  },
  {
    match: ["gfc", "prp", "platelet"],
    title: "GFC and PRP: a high-level comparison",
    intro: "Both are autologous, procedure-based approaches used in hair-restoration settings, but their preparation methods differ.",
    bullets: [
      "PRP concentrates platelets from the patient’s blood; protocols vary by spin method, concentration, and activation.",
      "GFC preparations aim to isolate growth-factor-rich components through a proprietary preparation process.",
      "Evidence quality, candidacy, expected benefit, session schedule, discomfort, cost, and alternatives should be discussed without guarantees.",
      "Use the clinic’s approved protocol and obtain procedure-specific consent. Escalate contraindication questions to the treating doctor.",
    ],
    checkpoint: "Learning check: name three expectations that should be documented before the first session.",
  },
  {
    match: ["acne", "comedone", "isotretinoin"],
    title: "Acne consultation essentials",
    intro: "Start with severity and impact, then screen for factors that change urgency or management.",
    bullets: [
      "Record lesion type, distribution, scarring, post-inflammatory change, duration, prior treatment, adherence, and psychosocial impact.",
      "Ask about rapid onset, systemic symptoms, medicine or supplement triggers, endocrine clues, pregnancy potential, and mood history when relevant.",
      "Explain that visible improvement usually requires consistent use over time and that irritation prevention improves adherence.",
      "Escalate severe nodulocystic disease, significant scarring, diagnostic uncertainty, or concerning systemic features to the dermatologist.",
    ],
    checkpoint: "Learning check: which parts of the history determine whether acne needs faster escalation?",
  },
  {
    match: ["melasma", "pigment", "pigmentation"],
    title: "Melasma counselling checklist",
    intro: "Good counselling focuses on control, trigger reduction, and realistic maintenance rather than a permanent-cure promise.",
    bullets: [
      "Discuss ultraviolet and visible-light exposure, heat, hormonal factors, irritation, and prior procedures or products.",
      "Reinforce broad-spectrum photoprotection, reapplication, hats or shade, and a routine the patient can sustain.",
      "Explain that aggressive irritation can worsen pigmentation and that treatment changes should be supervised.",
      "Use consistent photographs and review tolerability, adherence, and change over an agreed interval.",
    ],
    checkpoint: "Learning check: how would you explain recurrence without making the patient feel treatment has failed?",
  },
  {
    match: ["laser", "consent", "procedure", "aftercare"],
    title: "Procedure consent and safety documentation",
    intro: "Consent is a conversation documented clearly, not only a signed form.",
    bullets: [
      "Record the indication, alternatives, expected course, material risks, downtime, aftercare, and the patient’s questions.",
      "Document relevant history, contraindication screening, medicines, recent sun exposure, infections, tendency to pigment or scar, and test-patch decisions.",
      "Capture device, settings, area treated, protective measures, staff present, immediate endpoint, and any adverse event.",
      "Provide written aftercare, warning signs, an escalation route, and a scheduled review when clinically appropriate.",
    ],
    checkpoint: "Learning check: what information would another clinician need to reconstruct the procedure safely?",
  },
  {
    match: ["expectation", "communication", "explain", "counselling"],
    title: "Setting treatment expectations with empathy",
    intro: "Patients understand plans better when the explanation links their concern, the proposed path, and what progress will look like.",
    bullets: [
      "Start by reflecting the patient’s main concern and desired outcome in their own words.",
      "Explain what is known, what remains uncertain, and why the recommended next step fits the assessment.",
      "Describe likely timelines, normal variation, maintenance needs, costs, alternatives, and signs that require review.",
      "Use teach-back: ask the patient to describe the plan in their own words, then correct gaps respectfully.",
    ],
    checkpoint: "Learning check: rewrite one outcome promise as a measurable but non-guaranteed review goal.",
  },
  {
    match: ["follow-up", "follow up", "documentation", "note"],
    title: "A useful follow-up note",
    intro: "A concise follow-up should show what changed, why the plan changed, and what happens next.",
    bullets: [
      "Record interval symptoms, adherence, tolerability, patient-reported change, and any new medicines or health events.",
      "Compare objective findings with the baseline using the same method where possible.",
      "State the assessment and rationale for continuing, adjusting, pausing, or escalating care.",
      "Close with instructions, warning signs, responsibilities, and an exact review interval or trigger.",
    ],
    checkpoint: "Learning check: can a colleague understand the decision without needing the previous clinician to explain it?",
  },
];

function containsPatientIdentifier(value) {
  return /\bPT-?\d{3,}\b/i.test(value) || /(?:\+?91[\s-]?)?[6-9]\d{9}\b/.test(value);
}

function localTutorResponse(prompt) {
  if (containsPatientIdentifier(prompt)) {
    return {
      title: "Keep patient details out of the tutor",
      intro: "I noticed what may be a patient ID or mobile number. Please remove identifying information and ask the question using a fictional or general scenario.",
      bullets: [
        "Use age ranges instead of dates of birth.",
        "Describe the clinical pattern without names, phone numbers, addresses, or record IDs.",
        "Use the patient record and treating clinician for case-specific decisions.",
      ],
      checkpoint: "Try again with a de-identified learning question.",
    };
  }

  const normalised = prompt.toLowerCase();
  const topic = KNOWLEDGE.find((entry) => entry.match.some((term) => normalised.includes(term)));
  if (topic) return topic;

  if (normalised.includes("quiz")) {
    return {
      title: "Clinical reasoning mini-quiz",
      intro: "A patient reports sudden diffuse shedding that started several weeks after a major febrile illness. The scalp looks healthy and there is no obvious scarring.",
      bullets: [
        "What additional history would help you characterise the timing and likely trigger?",
        "Which examination findings would make you reconsider a simple shedding disorder?",
        "How would you explain the expected course without giving a guarantee?",
      ],
      checkpoint: "Answer in three short sections: history, examination, and counselling. I’ll help you refine it.",
    };
  }

  return {
    title: "Let’s turn that into a learning plan",
    intro: "I can help with general staff education, consultation structure, counselling, documentation, and procedure-safety concepts.",
    bullets: [
      "Name the topic or presentation you want to understand.",
      "Tell me whether you want an explanation, checklist, role-play, or quiz.",
      "Keep the scenario de-identified and confirm clinical decisions with the treating doctor and current guidance.",
    ],
    checkpoint: "Try: “Teach me a structured consultation framework for hair loss.”",
  };
}

const INITIAL_MESSAGE = {
  id: "welcome",
  role: "assistant",
  answer: {
    title: "Welcome to the Genesis AI Tutor",
    intro: "Use this private learning space to strengthen consultation, counselling, documentation, and procedure-safety skills.",
    bullets: [
      "Choose a learning track or ask a general clinical education question.",
      "Request a concise explanation, checklist, role-play, or knowledge quiz.",
      "Do not enter patient names, phone numbers, addresses, record IDs, or other identifying details.",
    ],
    checkpoint: "What would you like to learn today?",
  },
};

function TutorAnswer({ answer }) {
  return (
    <div className="tutor-answer">
      <h3>{answer.title}</h3>
      <p>{answer.intro}</p>
      {answer.bullets?.length > 0 && (
        <ul>
          {answer.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
      {answer.checkpoint && (
        <div className="tutor-checkpoint">
          <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{answer.checkpoint}</span>
        </div>
      )}
    </div>
  );
}

export default function AITutor() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [prompt, setPrompt] = useState("");
  const [thinking, setThinking] = useState(false);
  const [endpointFailed, setEndpointFailed] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, thinking]);

  const askTutor = async (question) => {
    const cleanQuestion = question.trim();
    if (!cleanQuestion || thinking) return;

    const userMessage = { id: `user-${Date.now()}`, role: "user", text: cleanQuestion };
    setMessages((current) => [...current, userMessage]);
    setPrompt("");
    setThinking(true);

    let answer;
    if (containsPatientIdentifier(cleanQuestion)) {
      await new Promise((resolve) => window.setTimeout(resolve, 250));
      answer = localTutorResponse(cleanQuestion);
    } else if (AI_ENDPOINT) {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 12000);
      try {
        const response = await fetch(AI_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            prompt: cleanQuestion,
            scope: "General dermatology and clinic staff education",
          }),
        });
        if (!response.ok) throw new Error(`Tutor request failed (${response.status})`);
        const data = await response.json();
        answer = {
          title: data.title || "Tutor response",
          intro: data.answer || data.message,
          bullets: data.bullets || [],
          checkpoint: data.checkpoint || "What part would you like to explore next?",
        };
        if (!answer.intro) throw new Error("Tutor returned an empty response");
      } catch {
        setEndpointFailed(true);
        answer = localTutorResponse(cleanQuestion);
      } finally {
        window.clearTimeout(timeoutId);
      }
    } else {
      await new Promise((resolve) => window.setTimeout(resolve, 500));
      answer = localTutorResponse(cleanQuestion);
    }

    setMessages((current) => [
      ...current,
      { id: `assistant-${Date.now()}`, role: "assistant", answer },
    ]);
    setThinking(false);
  };

  const resetTutor = () => {
    setMessages([INITIAL_MESSAGE]);
    setPrompt("");
    setThinking(false);
  };

  return (
    <div className="tutor-page">
      <header className="tutor-hero">
        <div>
          <div className="section-kicker section-kicker--light">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Clinical learning companion
          </div>
          <h1>AI Tutor</h1>
          <p>Build stronger clinical communication and reasoning through guided, privacy-conscious learning.</p>
        </div>
        <div className="tutor-mode">
          <span className="tutor-mode__dot" />
          <div>
            <strong>{AI_ENDPOINT && !endpointFailed ? "Connected mode" : "Curated learning mode"}</strong>
            <span>{AI_ENDPOINT && !endpointFailed ? "Secure server endpoint" : "Runs in this browser"}</span>
          </div>
        </div>
      </header>

      <div className="tutor-layout">
        <aside className="tutor-library">
          <div className="tutor-library__heading">
            <div>
              <p className="section-kicker">Learning library</p>
              <h2>Choose a track</h2>
            </div>
            <GraduationCap className="h-5 w-5 text-[#9a7136]" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            {LEARNING_TRACKS.map((track) => {
              const TrackIcon = track.icon;
              return (
                <button key={track.title} type="button" onClick={() => askTutor(track.prompt)} className="learning-track">
                  <span className="learning-track__icon"><TrackIcon /></span>
                  <span className="min-w-0 flex-1">
                    <strong>{track.title}</strong>
                    <small>{track.detail}</small>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className="tutor-privacy">
            <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <strong>Privacy boundary</strong>
              <p>Never enter identifiable patient information. Use fictional or de-identified scenarios only.</p>
            </div>
          </div>

          <div className="tutor-session-meta">
            <div><Clock /><span>{messages.filter((message) => message.role === "user").length} questions this session</span></div>
            <div><BrainCircuit /><span>General education only</span></div>
          </div>
        </aside>

        <section className="tutor-chat" aria-label="AI Tutor conversation">
          <div className="tutor-chat__topbar">
            <div className="flex items-center gap-3">
              <span className="tutor-avatar"><BrainCircuit /></span>
              <div>
                <h2>Genesis Tutor</h2>
                <p>Clinical education assistant</p>
              </div>
            </div>
            <button type="button" onClick={resetTutor} className="tutor-reset">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>New session</span>
            </button>
          </div>

          <div className="tutor-messages" aria-live="polite">
            {messages.map((message) => (
              <article key={message.id} className={`tutor-message tutor-message--${message.role}`}>
                <span className="tutor-message__avatar" aria-hidden="true">
                  {message.role === "assistant" ? <BrainCircuit /> : <User />}
                </span>
                <div className="tutor-message__content">
                  {message.role === "assistant" ? <TutorAnswer answer={message.answer} /> : <p>{message.text}</p>}
                </div>
              </article>
            ))}

            {thinking && (
              <div className="tutor-message tutor-message--assistant">
                <span className="tutor-message__avatar"><BrainCircuit /></span>
                <div className="tutor-thinking"><span /><span /><span /></div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="tutor-composer-wrap">
            {messages.length === 1 && (
              <div className="tutor-suggestions">
                {QUICK_PROMPTS.map((item) => (
                  <button key={item} type="button" onClick={() => askTutor(item)}>{item}</button>
                ))}
              </div>
            )}
            <div className="tutor-composer">
              <textarea
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    askTutor(prompt);
                  }
                }}
                rows={1}
                placeholder="Ask a general learning question…"
                aria-label="Question for AI Tutor"
              />
              <button type="button" onClick={() => askTutor(prompt)} disabled={!prompt.trim() || thinking} aria-label="Send question">
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="tutor-disclaimer">
              Educational support only. Verify decisions with the treating clinician and current clinical guidance.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
