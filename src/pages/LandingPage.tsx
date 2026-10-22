
import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bug,
  Check,
  ChevronRight,
  Code2,
  GitBranch,
  LockKeyhole,
  Menu,
  Search,
  Shield,
  ShieldAlert,
  Sparkles,
  Terminal,
  X,
  Zap,
  Box,
  FileText,
} from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Code intelligence",
    description:
      "Surface potential bugs, risky patterns, and fragile logic before they reach production.",
    tag: "CODE QUALITY",
  },
  {
    icon: ShieldAlert,
    title: "Security awareness",
    description:
      "Bring security concerns and unsafe configuration patterns into clearer focus.",
    tag: "SECURITY",
  },
  {
    icon: Box,
    title: "Dependency checks",
    description:
      "Review dependencies and identify packages that may need closer attention.",
    tag: "DEPENDENCIES",
  },
  {
    icon: FileText,
    title: "Clear reports",
    description:
      "Organize findings by severity and give developers a practical path to investigate.",
    tag: "REPORTING",
  },
];

const steps = [
  {
    number: "01",
    icon: GitBranch,
    title: "Connect your code",
    description:
      "Add a repository and choose the project you want to prepare for release.",
  },
  {
    number: "02",
    icon: Search,
    title: "Inspect potential risks",
    description:
      "Review scan findings, configuration concerns, and dependencies.",
  },
  {
    number: "03",
    icon: Shield,
    title: "Ship with confidence",
    description:
      "Prioritize fixes and make a more informed decision before deployment.",
  },
];

const sampleFindings = [
  {
    icon: Bug,
    title: "Potential null reference",
    detail: "UserService.ts · Runtime",
    severity: "HIGH",
    tone: "rose",
  },
  {
    icon: LockKeyhole,
    title: "Configuration needs review",
    detail: "config.ts · Security",
    severity: "REVIEW",
    tone: "amber",
  },
  {
    icon: GitBranch,
    title: "Dependency needs attention",
    detail: "package.json · Dependencies",
    severity: "CHECK",
    tone: "olive",
  },
];

function Brand() {
  return (
    <a href="/" className="sg-brand">
      <span className="sg-brand-icon">
        <Shield size={21} strokeWidth={2} />
      </span>
      <span>
        shipguard<span className="sg-brand-dot">.</span>
      </span>
    </a>
  );
}

function DashboardPreview() {
  return (
    <div className="sg-preview-wrap">
      <div className="sg-preview-glow" />

      <div className="sg-float-card sg-float-card-left">
        <span className="sg-mini-icon sg-rose">
          <Bug size={20} />
        </span>
        <span>
          <strong>Potential bugs</strong>
          <small>Review code paths</small>
        </span>
      </div>

      <div className="sg-float-card sg-float-card-right">
        <span className="sg-mini-icon sg-green">
          <Shield size={20} />
        </span>
        <span>
          <strong>Security checks</strong>
          <small>Release awareness</small>
        </span>
      </div>

      <div className="sg-dashboard">
        <div className="sg-window-bar">
          <div className="sg-window-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="sg-window-url">shipguard.ai / scan-report</span>
          <Terminal size={15} />
        </div>

        <div className="sg-dashboard-body">
          <aside className="sg-dashboard-sidebar">
            <div className="sg-side-brand">
              <Shield size={16} />
              <span>shipguard.</span>
            </div>

            <div className="sg-side-link sg-side-active">
              <Zap size={14} /> Overview
            </div>
            <div className="sg-side-link">
              <Search size={14} /> Scans
            </div>
            <div className="sg-side-link">
              <GitBranch size={14} /> Repositories
            </div>
            <div className="sg-side-link">
              <LockKeyhole size={14} /> Security
            </div>

            <div className="sg-side-project">
              <small>PROJECT</small>
              <strong>storefront-api</strong>
              <span>main branch</span>
            </div>
          </aside>

          <div className="sg-dashboard-content">
            <div className="sg-report-header">
              <div>
                <p className="sg-eyebrow-dark">PROJECT OVERVIEW</p>
                <h3>Scan results</h3>
                <p>Your release readiness overview</p>
              </div>
              <span className="sg-demo-badge">Demo preview</span>
            </div>

            <div className="sg-stat-grid">
              <div className="sg-stat sg-stat-rose">
                <span>Critical</span>
                <strong>02</strong>
              </div>
              <div className="sg-stat sg-stat-amber">
                <span>Warnings</span>
                <strong>04</strong>
              </div>
              <div className="sg-stat sg-stat-green">
                <span>Checks</span>
                <strong>12</strong>
              </div>
            </div>

            <div className="sg-findings">
              <div className="sg-findings-title">
                <strong>Findings to review</strong>
                <span>EXAMPLE DATA</span>
              </div>

              {sampleFindings.map((finding) => (
                <div className="sg-finding-row" key={finding.title}>
                  <span className={`sg-finding-icon sg-${finding.tone}`}>
                    <finding.icon size={14} />
                  </span>
                  <span className="sg-finding-copy">
                    <strong>{finding.title}</strong>
                    <small>{finding.detail}</small>
                  </span>
                  <span className={`sg-severity sg-severity-${finding.tone}`}>
                    {finding.severity}
                  </span>
                  <ChevronRight size={14} className="sg-chevron" />
                </div>
              ))}
            </div>

            <div className="sg-preview-foot">
              <span className="sg-status-dot" />
              Illustrative interface · Not a real scan
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="sg-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap');

        .sg-page {
          --sg-forest: #172315;
          --sg-forest-dark: #101a10;
          --sg-cream: #e9e8d6;
          --sg-olive: #c4ce8d;
          min-height: 100vh;
          padding: 12px;
          color: var(--sg-cream);
          background: #aaa765;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }
        .sg-page * { box-sizing: border-box; }
        .sg-page a { text-decoration: none; }
        .sg-frame {
          position: relative;
          max-width: 1600px;
          margin: 0 auto;
          overflow: hidden;
          border: 7px solid #85834d;
          border-radius: 38px;
          background: var(--sg-forest);
        }
        .sg-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 50% 28%, rgba(133,146,64,.32), transparent 45%),
            radial-gradient(ellipse at 10% 75%, rgba(96,105,38,.23), transparent 38%),
            linear-gradient(135deg, #27331e, #101b12 66%, #182414);
        }
        .sg-hero::before {
          content: "";
          position: absolute;
          z-index: -1;
          inset: 0;
          opacity: .11;
          pointer-events: none;
          background-image: radial-gradient(#d9ddb1 .65px, transparent .65px);
          background-size: 22px 22px;
        }
        .sg-nav {
          position: relative;
          z-index: 30;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          padding: 25px clamp(20px, 4vw, 55px);
        }
        .sg-brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #f3f0dc;
          font-size: 19px;
          font-weight: 700;
          letter-spacing: -.7px;
        }
        .sg-brand-icon {
          display: grid;
          place-items: center;
          width: 37px;
          height: 37px;
          border-radius: 13px;
          color: #25321e;
          background: #e9e8d3;
        }
        .sg-brand-dot { color: #c4ce8d; }
        .sg-nav-links {
          position: absolute;
          left: 50%;
          display: flex;
          gap: 5px;
          align-items: center;
          transform: translateX(-50%);
          padding: 5px;
          border: 1px solid rgba(255,255,255,.1);
          border-radius: 17px;
          background: rgba(255,255,255,.065);
          backdrop-filter: blur(18px);
        }
        .sg-nav-links a {
          padding: 11px 13px;
          border-radius: 11px;
          color: #c3c9b4;
          font-size: 12px;
          transition: color .25s, background .25s;
        }
        .sg-nav-links a:hover, .sg-nav-links a:first-child {
          color: #f4f2de;
          background: rgba(255,255,255,.12);
        }
        .sg-nav-cta {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 12px 16px;
          border-radius: 13px;
          color: #1d291a;
          background: #e7e7d2;
          font-size: 12px;
          font-weight: 700;
          transition: transform .25s, background .25s;
        }
        .sg-nav-cta:hover { transform: translateY(-2px); background: white; }
        .sg-menu-btn {
          display: none;
          padding: 10px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 12px;
          color: white;
          background: transparent;
          cursor: pointer;
        }
        .sg-mobile-menu {
          position: absolute;
          z-index: 40;
          top: 78px;
          right: 15px;
          left: 15px;
          padding: 13px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 18px;
          background: #172315;
          box-shadow: 0 20px 50px rgba(0,0,0,.3);
          animation: sg-menu-in .25s ease both;
        }
        .sg-mobile-menu a {
          display: block;
          padding: 13px;
          border-radius: 10px;
          color: #f3f0dc;
          font-size: 14px;
        }
        .sg-mobile-menu a:hover { background: rgba(255,255,255,.08); }
        .sg-mobile-menu .sg-mobile-cta {
          margin-top: 7px;
          color: #202c1b;
          background: #e7e7d2;
          text-align: center;
          font-weight: 700;
        }

        /* Hero animation */
        .sg-hero-copy {
          position: relative;
          z-index: 10;
          max-width: 950px;
          margin: -2px auto 0;
          padding: 0 22px 68px;
          text-align: center;
          animation: sg-reveal .9s cubic-bezier(.2,.7,.2,1) both;
        }
        .sg-kicker {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 10px 14px;
          border: 1px solid rgba(212,218,164,.2);
          border-radius: 99px;
          color: #dce4ae;
          background: rgba(212,218,164,.08);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .16em;
          text-transform: uppercase;
          animation: sg-reveal .8s .1s both;
        }
        .sg-kicker-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #d5df8e;
          animation: sg-pulse 2.4s infinite;
        }
        .sg-hero h1 {
          margin: 25px 0 0;
          color: #f0eedb;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(53px, 8.6vw, 124px);
          font-weight: 500;
          line-height: .95;
          letter-spacing: -.065em;
        }
        .sg-title-line { display: block; }
        .sg-title-accent {
          color: #c4ce8d;
          font-style: italic;
          background: linear-gradient(110deg, #dbe1ad, #9da96b, #e3e4b8, #aebc79);
          background-size: 240% auto;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: sg-shimmer 8s linear infinite;
        }
        .sg-hero-description {
          max-width: 590px;
          margin: 25px auto 0;
          color: #c1c8b1;
          font-size: 15px;
          line-height: 1.95;
          animation: sg-reveal .9s .22s both;
        }
        .sg-hero-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 12px;
          margin-top: 29px;
          animation: sg-reveal .9s .35s both;
        }
        .sg-primary-btn, .sg-secondary-btn {
          display: inline-flex;
          min-height: 52px;
          align-items: center;
          justify-content: center;
          gap: 13px;
          padding: 10px 21px;
          border-radius: 99px;
          font-size: 13px;
          font-weight: 700;
          transition: transform .25s, background .25s, border-color .25s;
        }
        .sg-primary-btn {
          color: #202c1b;
          background: #e8e8d3;
        }
        .sg-primary-btn:hover { transform: translateY(-3px); background: white; }
        .sg-primary-btn span {
          display: grid;
          width: 27px;
          height: 27px;
          place-items: center;
          border-radius: 50%;
          color: #e8e8d3;
          background: #283922;
          transition: transform .25s;
        }
        .sg-primary-btn:hover span { transform: translateX(3px); }
        .sg-secondary-btn {
          border: 1px solid rgba(255,255,255,.22);
          color: #e9ebd7;
          background: rgba(255,255,255,.025);
        }
        .sg-secondary-btn:hover {
          transform: translateY(-3px);
          border-color: rgba(255,255,255,.5);
          background: rgba(255,255,255,.07);
        }
        .sg-hero-note {
          margin-top: 19px;
          color: #909a7c;
          font-size: 10px;
          letter-spacing: .12em;
        }

        /* Shield illustration */
        .sg-art-stage {
          position: relative;
          display: flex;
          min-height: clamp(340px, 42vw, 490px);
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          perspective: 900px;
        }
        .sg-orbit {
          position: absolute;
          top: 48%;
          left: 50%;
          border: 1px solid rgba(195,201,148,.14);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }
        .sg-orbit-one {
          width: clamp(285px, 43vw, 460px);
          aspect-ratio: 1;
          animation: sg-orbit 50s linear infinite;
        }
        .sg-orbit-two {
          width: clamp(235px, 34vw, 360px);
          aspect-ratio: 1;
          border-style: dashed;
          animation: sg-orbit-reverse 65s linear infinite;
        }
        .sg-orbit-three {
          width: clamp(180px, 26vw, 275px);
          aspect-ratio: 1;
          border-color: rgba(195,201,148,.1);
          animation: sg-breathe 5s ease-in-out infinite;
        }
        .sg-orbit-dot {
          position: absolute;
          top: 12%;
          left: 19%;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #d5df8e;
          box-shadow: 0 0 20px rgba(213,223,142,.9);
        }
        .sg-shield-scene {
          position: relative;
          z-index: 3;
          display: grid;
          width: clamp(235px, 31vw, 345px);
          aspect-ratio: 1;
          place-items: center;
          animation: sg-float 5.5s ease-in-out infinite;
          transform-style: preserve-3d;
        }
        .sg-shield-back {
          position: absolute;
          inset: 17%;
          border: 1px solid rgba(227,228,191,.2);
          border-radius: 38px;
          background: linear-gradient(135deg, rgba(135,147,84,.28), rgba(18,29,19,.78));
          box-shadow: 0 35px 85px rgba(0,0,0,.25);
          transform: rotate(45deg);
        }
        .sg-shield-back-two {
          position: absolute;
          inset: 24%;
          border: 1px solid rgba(220,227,172,.23);
          border-radius: 30px;
          background: linear-gradient(145deg, rgba(192,198,138,.19), rgba(24,38,25,.75));
          transform: rotate(45deg);
        }
        .sg-shield-glow {
          position: absolute;
          width: 57%;
          aspect-ratio: 1;
          border-radius: 50%;
          background: rgba(184,194,124,.2);
          filter: blur(32px);
          animation: sg-glow 5s ease-in-out infinite;
        }
        .sg-shield-core {
          position: relative;
          display: grid;
          width: 43%;
          aspect-ratio: 1;
          place-items: center;
          border: 1px solid rgba(224,229,187,.48);
          border-radius: 30%;
          color: #1c2b1a;
          background: linear-gradient(135deg, #d9dfaa, #8b9b63 57%, #405439);
          box-shadow: 0 0 70px rgba(171,193,102,.2), inset 0 1px 1px rgba(255,255,255,.65);
          transform: translateZ(35px);
        }
        .sg-shield-core::after {
          content: "";
          position: absolute;
          inset: 7px;
          border: 1px solid rgba(255,255,255,.27);
          border-radius: inherit;
        }
        .sg-shield-check {
          position: absolute;
          top: 15%;
          right: 13%;
          display: grid;
          width: 26px;
          height: 26px;
          place-items: center;
          border: 1px solid rgba(230,235,202,.5);
          border-radius: 50%;
          color: #dce7ad;
          background: #253a24;
          animation: sg-pulse 2.8s infinite;
        }
        .sg-orbit-label {
          position: absolute;
          z-index: 5;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 13px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 99px;
          color: #e3e6cb;
          background: rgba(38,52,35,.92);
          box-shadow: 0 12px 30px rgba(0,0,0,.17);
          backdrop-filter: blur(12px);
          font-size: 11px;
          animation: sg-float-label 5s ease-in-out infinite;
        }
        .sg-label-left { top: 25%; left: 7%; }
        .sg-label-right { top: 30%; right: 7%; animation-delay: -2.5s; }
        .sg-label-bottom {
          bottom: 12%;
          left: 50%;
          white-space: nowrap;
          transform: translateX(-50%);
          animation: sg-float 5s ease-in-out infinite;
        }
        .sg-label-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #76dba2;
        }
        .sg-label-dot-amber { background: #d6c77b; }

        /* Dashboard preview */
        .sg-preview-wrap {
          position: relative;
          width: 100%;
          max-width: 630px;
          margin: 5px auto 40px;
          padding: 0 5px;
          animation: sg-reveal 1s .15s both;
        }
        .sg-preview-glow {
          position: absolute;
          inset: -12%;
          border-radius: 50%;
          background: rgba(114,132,70,.17);
          filter: blur(65px);
          animation: sg-glow 6s ease-in-out infinite;
          pointer-events: none;
        }
        .sg-dashboard {
          position: relative;
          z-index: 2;
          overflow: hidden;
          border: 1px solid rgba(229,233,196,.22);
          border-radius: 18px;
          background: #101a14;
          box-shadow: 0 35px 90px rgba(0,0,0,.28);
          transition: transform .4s ease, box-shadow .4s ease;
        }
        .sg-dashboard:hover {
          transform: translateY(-4px);
          box-shadow: 0 40px 100px rgba(0,0,0,.35);
        }
        .sg-window-bar {
          display: flex;
          height: 39px;
          align-items: center;
          gap: 12px;
          padding: 0 14px;
          border-bottom: 1px solid rgba(255,255,255,.08);
          color: #87917b;
          font-size: 10px;
        }
        .sg-window-dots { display: flex; gap: 5px; }
        .sg-window-dots span { width: 7px; height: 7px; border-radius: 50%; background: #727b60; }
        .sg-window-dots span:first-child { background: #c78676; }
        .sg-window-dots span:nth-child(2) { background: #c7b77a; }
        .sg-window-dots span:nth-child(3) { background: #83a17b; }
        .sg-window-url { flex: 1; text-align: center; }
        .sg-dashboard-body { display: grid; grid-template-columns: 125px minmax(0,1fr); }
        .sg-dashboard-sidebar {
          padding: 16px 10px;
          border-right: 1px solid rgba(255,255,255,.08);
        }
        .sg-side-brand {
          display: flex;
          align-items: center;
          gap: 7px;
          margin: 0 0 24px 4px;
          color: #e7e8d4;
          font-size: 10px;
          font-weight: 700;
        }
        .sg-side-brand svg { color: #c4ce8d; }
        .sg-side-link {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-bottom: 7px;
          padding: 9px 7px;
          border-radius: 8px;
          color: #9da68f;
          font-size: 9px;
        }
        .sg-side-active { color: #e7e8d4; background: rgba(196,206,141,.13); }
        .sg-side-project {
          display: grid;
          gap: 7px;
          margin-top: 28px;
          padding: 10px 8px;
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 10px;
        }
        .sg-side-project small { color: #7d8974; font-size: 8px; letter-spacing: .1em; }
        .sg-side-project strong { overflow: hidden; color: #e2e5d0; font-size: 9px; text-overflow: ellipsis; }
        .sg-side-project span { color: #8e997e; font-size: 8px; }
        .sg-dashboard-content { min-width: 0; padding: 16px; color: #283124; background: #f1f0e6; }
        .sg-report-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
        .sg-eyebrow-dark { margin: 0 0 6px; color: #7c826c; font-size: 8px; letter-spacing: .12em; }
        .sg-report-header h3 { margin: 0; font-size: 18px; font-weight: 700; letter-spacing: -.6px; }
        .sg-report-header p:last-child { margin: 5px 0 0; color: #818675; font-size: 9px; }
        .sg-demo-badge { padding: 6px 8px; border-radius: 99px; color: #4c6d43; background: #e1e9d6; font-size: 8px; font-weight: 700; }
        .sg-stat-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 7px; margin-top: 16px; }
        .sg-stat { display: flex; flex-direction: column-reverse; gap: 4px; padding: 10px; border: 1px solid #e5e4d7; border-radius: 10px; background: #f9f8f0; }
        .sg-stat span { color: #828675; font-size: 9px; }
        .sg-stat strong { font-size: 21px; line-height: 1.2; }
        .sg-stat-rose strong { color: #b7594d; }
        .sg-stat-amber strong { color: #a77b36; }
        .sg-stat-green strong { color: #527d48; }
        .sg-findings { margin-top: 13px; padding: 12px; border: 1px solid #e4e3d7; border-radius: 12px; background: #fffef8; }
        .sg-findings-title { display: flex; align-items: center; justify-content: space-between; gap: 5px; margin-bottom: 7px; }
        .sg-findings-title strong { font-size: 10px; }
        .sg-findings-title span { color: #969887; font-size: 7px; letter-spacing: .06em; }
        .sg-finding-row { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid #efeee5; }
        .sg-finding-row:last-child { border-bottom: 0; }
        .sg-finding-icon { display: grid; width: 25px; height: 25px; flex: 0 0 25px; place-items: center; border-radius: 8px; }
        .sg-rose { color: #a74c44; background: #f7e4df; }
        .sg-amber { color: #a3752c; background: #f6ecd3; }
        .sg-olive { color: #557247; background: #e4eadb; }
        .sg-finding-copy { display: grid; min-width: 0; flex: 1; gap: 4px; }
        .sg-finding-copy strong { overflow: hidden; color: #303729; font-size: 9px; font-weight: 700; text-overflow: ellipsis; white-space: nowrap; }
        .sg-finding-copy small { overflow: hidden; color: #8c9081; font-size: 8px; text-overflow: ellipsis; white-space: nowrap; }
        .sg-severity { flex: 0 0 auto; padding: 5px 6px; border-radius: 99px; font-size: 7px; font-weight: 700; }
        .sg-severity-rose { color: #a74c44; background: #f7e4df; }
        .sg-severity-amber { color: #a3752c; background: #f6ecd3; }
        .sg-severity-olive { color: #557247; background: #e4eadb; }
        .sg-chevron { flex: 0 0 auto; color: #a3a590; }
        .sg-preview-foot { display: flex; align-items: center; justify-content: center; gap: 7px; padding-top: 12px; color: #909485; font-size: 8px; }
        .sg-status-dot { width: 6px; height: 6px; border-radius: 50%; background: #92a36e; animation: sg-pulse 2s infinite; }
        .sg-float-card {
          position: absolute;
          z-index: 5;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 13px;
          border: 1px solid rgba(255,255,255,.14);
          border-radius: 15px;
          color: #f0eedb;
          background: rgba(28,41,26,.96);
          box-shadow: 0 18px 40px rgba(0,0,0,.24);
          backdrop-filter: blur(15px);
          animation: sg-float-label 5.5s ease-in-out infinite;
        }
        .sg-float-card-left { top: 32%; left: -7%; }
        .sg-float-card-right { right: -5%; bottom: 20%; animation-delay: -2.5s; }
        .sg-float-card strong, .sg-float-card small { display: block; white-space: nowrap; }
        .sg-float-card strong { font-size: 10px; }
        .sg-float-card small { margin-top: 5px; color: #a7b198; font-size: 9px; }
        .sg-mini-icon { display: grid; width: 35px; height: 35px; place-items: center; border-radius: 11px; }
        .sg-green { color: #c4ce8d; background: rgba(196,206,141,.14); }

        /* Lower sections */
        .sg-section { padding: 95px clamp(22px,5vw,75px); }
        .sg-cream-section { color: #25301f; background: #e9e8d6; }
        .sg-olive-section { color: #25301f; background: #d8d8bd; }
        .sg-section-heading { max-width: 780px; }
        .sg-overline { color: #777d49; font-size: 10px; font-weight: 700; letter-spacing: .19em; text-transform: uppercase; }
        .sg-section h2 {
          margin: 18px 0 0;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(38px,5vw,68px);
          font-weight: 500;
          line-height: 1.08;
          letter-spacing: -.05em;
        }
        .sg-section h2 em { color: #777d49; font-weight: 500; }
        .sg-section-intro { max-width: 430px; color: #6c715c; font-size: 14px; line-height: 1.9; }
        .sg-features-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 30px; }
        .sg-feature-grid { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 14px; margin-top: 54px; }
        .sg-feature-card {
          padding: 25px;
          border: 1px solid #c9c9b1;
          border-radius: 23px;
          background: #f2f0e1;
          transition: transform .35s ease, box-shadow .35s ease, border-color .35s ease;
          animation: sg-reveal .7s both;
        }
        .sg-feature-card:nth-child(2) { animation-delay: .1s; }
        .sg-feature-card:nth-child(3) { animation-delay: .2s; }
        .sg-feature-card:nth-child(4) { animation-delay: .3s; }
        .sg-feature-card:hover { transform: translateY(-8px); border-color: #a9ae7b; box-shadow: 0 24px 45px rgba(38,48,26,.11); }
        .sg-feature-icon { display: grid; width: 49px; height: 49px; place-items: center; border-radius: 15px; color: #526640; background: #e0e5ce; transition: transform .35s; }
        .sg-feature-card:hover .sg-feature-icon { transform: rotate(-8deg) scale(1.08); }
        .sg-feature-tag { display: inline-block; margin-top: 24px; color: #85866d; font-size: 8px; font-weight: 700; letter-spacing: .13em; }
        .sg-feature-card h3 { margin: 10px 0 0; font-family: 'Playfair Display', Georgia, serif; font-size: 21px; font-weight: 600; }
        .sg-feature-card p { margin: 11px 0 0; color: #747863; font-size: 12px; line-height: 1.85; }
        .sg-card-bottom { display: flex; justify-content: flex-end; margin-top: 23px; color: #7c805c; }
        .sg-steps-heading { text-align: center; }
        .sg-steps-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 30px; margin-top: 65px; }
        .sg-step-card { padding-top: 23px; border-top: 1px solid #b8baa0; animation: sg-reveal .8s both; }
        .sg-step-card:nth-child(2) { animation-delay: .15s; }
        .sg-step-card:nth-child(3) { animation-delay: .3s; }
        .sg-step-top { display: flex; align-items: center; justify-content: space-between; }
        .sg-step-number { color: #85895a; font-family: 'Playfair Display', Georgia, serif; font-size: 36px; }
        .sg-step-icon { display: grid; width: 47px; height: 47px; place-items: center; border: 1px solid #c2c4a8; border-radius: 15px; color: #566642; background: rgba(255,255,255,.3); transition: transform .3s; }
        .sg-step-card:hover .sg-step-icon { transform: translateY(-4px) rotate(-5deg); }
        .sg-step-card h3 { margin: 25px 0 0; font-family: 'Playfair Display', Georgia, serif; font-size: 23px; }
        .sg-step-card p { max-width: 330px; margin: 12px 0 0; color: #6c715c; font-size: 13px; line-height: 1.9; }
        .sg-cta {
          position: relative;
          overflow: hidden;
          padding: 100px 22px;
          color: #f0eedb;
          background: radial-gradient(ellipse at 50% 120%,rgba(137,150,80,.18),transparent 58%),#172315;
          text-align: center;
        }
        .sg-cta::before {
          content: "";
          position: absolute;
          top: -100px;
          left: 50%;
          width: 380px;
          height: 380px;
          border: 1px solid rgba(196,206,141,.08);
          border-radius: 50%;
          transform: translateX(-50%);
          animation: sg-breathe 8s ease-in-out infinite;
        }
        .sg-cta-icon { position: relative; display: grid; width: 55px; height: 55px; margin: 0 auto; place-items: center; border: 1px solid rgba(255,255,255,.12); border-radius: 18px; color: #c4ce8d; background: rgba(255,255,255,.05); }
        .sg-cta h2 { position: relative; margin: 20px 0 0; font-family: 'Playfair Display', Georgia, serif; font-size: clamp(40px,6vw,70px); font-weight: 500; line-height: 1.08; letter-spacing: -.05em; }
        .sg-cta h2 em { color: #c4ce8d; }
        .sg-cta p { position: relative; max-width: 500px; margin: 18px auto 0; color: #b8c1a7; font-size: 14px; line-height: 1.9; }
        .sg-cta .sg-primary-btn { position: relative; margin-top: 27px; }
        .sg-cta-note { margin-top: 16px !important; color: #8e9979 !important; font-size: 10px !important; }
        .sg-footer { padding: 25px clamp(20px,4vw,55px); border-top: 1px solid rgba(255,255,255,.09); background: #101a10; }
        .sg-footer-inner { display: flex; align-items: center; justify-content: space-between; gap: 22px; }
        .sg-footer-links { display: flex; flex-wrap: wrap; gap: 20px; }
        .sg-footer-links a, .sg-footer-copy { color: #a7af96; font-size: 11px; }
        .sg-footer-links a:hover { color: white; }

        /* Motion system */
        @keyframes sg-reveal {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes sg-float {
          0%,100% { transform: translateY(0) rotateX(0deg); }
          50% { transform: translateY(-13px) rotateX(2deg); }
        }
        @keyframes sg-float-label {
          0%,100% { translate: 0 0; }
          50% { translate: 0 -10px; }
        }
        @keyframes sg-orbit {
          from { rotate: 0deg; }
          to { rotate: 360deg; }
        }
        @keyframes sg-orbit-reverse {
          from { rotate: 360deg; }
          to { rotate: 0deg; }
        }
        @keyframes sg-glow {
          0%,100% { opacity: .45; scale: .92; }
          50% { opacity: .9; scale: 1.12; }
        }
        @keyframes sg-breathe {
          0%,100% { opacity: .5; scale: .96; }
          50% { opacity: 1; scale: 1.04; }
        }
        @keyframes sg-pulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(163,230,53,.16); }
          50% { box-shadow: 0 0 0 8px rgba(163,230,53,0); }
        }
        @keyframes sg-shimmer {
          from { background-position: 200% center; }
          to { background-position: -200% center; }
        }
        @keyframes sg-menu-in {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Responsive */
        @media (min-width: 1200px) {
          .sg-hero-copy { margin-top: -15px; }
          .sg-art-stage { min-height: 440px; }
        }
        @media (max-width: 1000px) {
          .sg-nav-links { gap: 0; }
          .sg-nav-links a { padding: 10px; }
          .sg-float-card-left { left: -2%; }
          .sg-float-card-right { right: -2%; }
          .sg-feature-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .sg-feature-card:nth-child(2) { animation-delay: .1s; }
          .sg-feature-card:nth-child(3) { animation-delay: 0s; }
          .sg-feature-card:nth-child(4) { animation-delay: .1s; }
        }
        @media (max-width: 700px) {
          .sg-page { padding: 5px; }
          .sg-frame { border-width: 4px; border-radius: 25px; }
          .sg-nav { padding: 17px 16px; }
          .sg-nav-links, .sg-nav-cta { display: none; }
          .sg-menu-btn { display: grid; place-items: center; }
          .sg-art-stage { min-height: 335px; margin-top: 10px; }
          .sg-orbit-one { width: 300px; }
          .sg-orbit-two { width: 245px; }
          .sg-orbit-three { width: 190px; }
          .sg-shield-scene { width: 245px; }
          .sg-label-left { top: 18%; left: 0; }
          .sg-label-right { top: 24%; right: 0; }
          .sg-orbit-label { padding: 8px 10px; font-size: 9px; }
          .sg-label-bottom { bottom: 9%; }
          .sg-hero-copy { padding-bottom: 55px; }
          .sg-hero h1 { margin-top: 22px; font-size: clamp(49px,13vw,75px); }
          .sg-hero-description { font-size: 13px; line-height: 1.85; }
          .sg-hero-actions { flex-direction: column; align-items: stretch; max-width: 330px; margin-right: auto; margin-left: auto; }
          .sg-primary-btn, .sg-secondary-btn { width: 100%; }
          .sg-preview-wrap { margin-top: 0; padding: 0; }
          .sg-float-card { display: none; }
          .sg-dashboard-body { grid-template-columns: 87px minmax(0,1fr); }
          .sg-dashboard-sidebar { padding: 12px 6px; }
          .sg-side-brand { gap: 4px; margin-left: 2px; font-size: 8px; }
          .sg-side-link { gap: 5px; padding: 8px 4px; font-size: 8px; }
          .sg-side-link svg { width: 12px; }
          .sg-side-project { padding: 7px 5px; }
          .sg-side-project strong { font-size: 8px; }
          .sg-dashboard-content { padding: 10px; }
          .sg-report-header h3 { font-size: 15px; }
          .sg-report-header p:last-child { font-size: 8px; }
          .sg-demo-badge { padding: 5px; font-size: 7px; }
          .sg-stat-grid { gap: 4px; }
          .sg-stat { padding: 7px; }
          .sg-stat strong { font-size: 17px; }
          .sg-stat span { font-size: 8px; }
          .sg-findings { padding: 8px; }
          .sg-finding-row { gap: 5px; }
          .sg-finding-copy strong { font-size: 8px; }
          .sg-finding-copy small { font-size: 7px; }
          .sg-severity { padding: 4px; font-size: 6px; }
          .sg-chevron { display: none; }
          .sg-section { padding: 68px 19px; }
          .sg-features-heading { align-items: flex-start; flex-direction: column; gap: 15px; }
          .sg-section h2 { font-size: clamp(36px,9vw,50px); }
          .sg-section-intro { font-size: 13px; }
          .sg-feature-grid { grid-template-columns: 1fr; gap: 12px; margin-top: 35px; }
          .sg-feature-card { padding: 22px; }
          .sg-feature-card:nth-child(n) { animation-delay: 0s; }
          .sg-steps-grid { grid-template-columns: 1fr; gap: 32px; margin-top: 42px; }
          .sg-step-card { padding-top: 18px; }
          .sg-cta { padding: 75px 20px; }
          .sg-footer-inner { align-items: flex-start; flex-direction: column; }
          .sg-footer-links { gap: 15px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sg-page *, .sg-page *::before, .sg-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="sg-frame">
        {/* Hero */}
        <section className="sg-hero">
          <header className="sg-nav">
            <Brand />

            <nav className="sg-nav-links" aria-label="Main navigation">
              <a href="#features">
                <Code2 size={14} className="mr-1 inline" />
                Features
              </a>
              <a href="#how-it-works">How it works</a>
              <a href="#workspace">Workspace</a>
              <a href="/login" aria-label="Open workspace">
                <Terminal size={15} />
              </a>
            </nav>

            <a href="/login" className="sg-nav-cta">
              Open workspace <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              className="sg-menu-btn"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {menuOpen && (
              <div className="sg-mobile-menu">
                <a href="#features" onClick={closeMenu}>Features</a>
                <a href="#how-it-works" onClick={closeMenu}>How it works</a>
                <a href="#workspace" onClick={closeMenu}>Workspace</a>
                <a href="/login" className="sg-mobile-cta">Open workspace</a>
              </div>
            )}
          </header>

          <div className="sg-art-stage">
            <div className="sg-orbit sg-orbit-one">
              <span className="sg-orbit-dot" />
            </div>
            <div className="sg-orbit sg-orbit-two" />
            <div className="sg-orbit sg-orbit-three" />

            <div className="sg-shield-scene">
              <div className="sg-shield-glow" />
              <div className="sg-shield-back" />
              <div className="sg-shield-back-two" />
              <div className="sg-shield-core">
                <Shield size="53%" strokeWidth={1.15} />
                <span className="sg-shield-check">
                  <Check size={14} strokeWidth={3} />
                </span>
              </div>
            </div>

            <div className="sg-orbit-label sg-label-left">
              <span className="sg-label-dot" />
              Code integrity
            </div>
            <div className="sg-orbit-label sg-label-right">
              <span className="sg-label-dot sg-label-dot-amber" />
              Risk detection
            </div>
            <div className="sg-orbit-label sg-label-bottom">
              <Sparkles size={14} />
              Your pre-production checkpoint
            </div>
          </div>

          <div className="sg-hero-copy">
            <div className="sg-kicker">
              <span className="sg-kicker-dot" />
              A new kind of code readiness
            </div>

            <h1>
              <span className="sg-title-line">Make every</span>
              <span className="sg-title-line sg-title-accent">release safer.</span>
            </h1>

            <p className="sg-hero-description">
              Meet your pre-production safety net. Find potential bugs,
              security concerns, and risky dependencies before they make
              their way to your users.
            </p>

            <div className="sg-hero-actions">
              <a href="/login" className="sg-primary-btn">
                Explore ShipGuard AI
                <span><ArrowRight size={15} /></span>
              </a>
              <a href="#how-it-works" className="sg-secondary-btn">
                Discover the process <ArrowDownRight size={16} />
              </a>
            </div>

            <p className="sg-hero-note">
              BUILT FOR DEVELOPERS · DESIGNED FOR CONFIDENCE
            </p>
          </div>

          <div className="sg-preview-wrap">
            <DashboardPreview />
          </div>
        </section>

        {/* Features */}
        <section id="features" className="sg-section sg-cream-section">
          <div className="sg-features-heading">
            <div className="sg-section-heading">
              <p className="sg-overline">A little less risk. A lot more confidence.</p>
              <h2>
                Your code deserves
                <br />
                <em>a second look.</em>
              </h2>
            </div>
            <p className="sg-section-intro">
              Catch the small things before they become big things.
              Keep your team's attention on the fixes that matter.
            </p>
          </div>

          <div className="sg-feature-grid">
            {features.map((feature) => (
              <article className="sg-feature-card" key={feature.title}>
                <div className="sg-feature-icon">
                  <feature.icon size={23} />
                </div>
                <span className="sg-feature-tag">{feature.tag}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <div className="sg-card-bottom">
                  <ArrowUpRight size={19} />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Workflow */}
        <section id="how-it-works" className="sg-section sg-olive-section">
          <div className="sg-steps-heading">
            <p className="sg-overline">Three steps. One calmer release.</p>
            <h2>
              From code to <em>confidence.</em>
            </h2>
            <p className="sg-section-intro" style={{ margin: "16px auto 0" }}>
              A clear workflow for preparing your next release.
            </p>
          </div>

          <div className="sg-steps-grid">
            {steps.map((step) => (
              <article className="sg-step-card" key={step.number}>
                <div className="sg-step-top">
                  <span className="sg-step-number">{step.number}</span>
                  <span className="sg-step-icon">
                    <step.icon size={23} />
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section id="workspace" className="sg-cta">
          <div className="sg-cta-icon">
            <Shield size={27} />
          </div>
          <p className="sg-overline" style={{ marginTop: 24, color: "#c3cb8e" }}>
            Your next release starts here
          </p>
          <h2>
            Build boldly.
            <br />
            <em>Ship thoughtfully.</em>
          </h2>
          <p>
            Make ShipGuard AI part of the way you prepare for production.
            A clearer view of potential risks starts with a better workflow.
          </p>
          <a href="/login" className="sg-primary-btn">
            Open your workspace
            <span><ArrowRight size={15} /></span>
          </a>
          <p className="sg-cta-note">
            Prototype experience · Demo scans use illustrative findings
          </p>
        </section>

        {/* Footer */}
        <footer className="sg-footer">
          <div className="sg-footer-inner">
            <Brand />
            <div className="sg-footer-links">
              <a href="#features">Features</a>
              <a href="#how-it-works">How it works</a>
              <a href="/login">Workspace</a>
            </div>
            <span className="sg-footer-copy">
              © {new Date().getFullYear()} ShipGuard AI
            </span>
          </div>
        </footer>
      </div>
    </main>
  );
}
