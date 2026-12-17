// Tailwind utility recipes keep repeated display rules together.
const recipes: Record<string, string> = {
  intro:
    "[padding:64px_0_44px] [&_.eyebrow]:[color:#1e4fd6] [&_>_p]:[color:#6c6c6c] [&_>_p]:[line-height:1.7] [&_>_p]:[font-size:15px] max-[801px]:[padding-top:45px] max-[641px]:[padding:28px_2px_24px] max-[641px]:[&_>_p]:[font-size:13px] [padding-top:48px] [padding-bottom:34px] [&_h1]:[max-width:750px] max-[641px]:[&_h1]:[font-size:32px] max-[641px]:[&_h1]:[line-height:1.14] max-[641px]:[&_h1]:[margin:13px_0] max-[641px]:[&_.eyebrow]:[font-size:9px]",
  eyebrow:
    "[font-size:10px] [font-weight:800] [letter-spacing:1.7px] [color:#596474] [display:flex] [align-items:center] [gap:8px] [&_>_span]:[height:5px] [&_>_span]:[width:5px] [&_>_span]:[background:#3074fe] [&_>_span]:[border-radius:50%]",
  blue: "[color:#3074fe]",
  "intro-tags":
    "[display:flex] [gap:24px] [margin-top:23px] [font-size:12px] [color:#555] [&_span]:[display:flex] [&_span]:[align-items:center] [&_span]:[gap:7px] [&_svg]:[color:#3074fe] max-[641px]:[gap:12px] max-[641px]:[font-size:10px] max-[641px]:[&_svg]:[width:13px] max-[641px]:[margin-top:16px]",
  "booking-layout":
    "[display:grid] [grid-template-columns:minmax(0,_1fr)_300px] [gap:32px] [align-items:start] max-[801px]:[grid-template-columns:minmax(0,_1fr)_245px] max-[801px]:[gap:20px] max-[641px]:[display:flex] max-[641px]:[flex-direction:column] max-[641px]:[gap:18px]",
  flow: "[background:white] [border:1px_solid_#e8e8e8] [border-radius:16px] [overflow:hidden] [box-shadow:0_4px_20px_#00000003] max-[641px]:[width:100%]",
  "step-body":
    "[padding:30px] [animation:enter_0.2s_ease-out] max-[801px]:[padding:22px] max-[641px]:[padding:22px_16px_16px]",
  "step-heading":
    "[display:flex] [justify-content:space-between] [align-items:center] [gap:12px] [&_h2]:[font-size:23px] [&_h2]:[letter-spacing:-0.9px] [&_h2]:[font-weight:600] [&_h2]:[margin:10px_0] max-[641px]:[&_h2]:[font-size:21px] [&_h2]:[margin-bottom:12px] [&_h2]:[scroll-margin-top:24px]",
  "small-label": "[font-size:11px] [color:#667085] max-[801px]:[display:none]",
  "step-description":
    "[color:#666] [font-size:13px] [line-height:1.8] [margin:0_0_25px] [margin-bottom:24px]",
  "service-grid":
    "[display:grid] [grid-template-columns:1fr_1fr] [gap:14px] max-[641px]:[gap:10px] max-[641px]:[grid-template-columns:1fr]",
  "service-card":
    "[padding:0] [position:relative] [overflow:hidden] [text-align:left] [border-radius:12px] [border:1px_solid_#e2e4e8] [&.selected]:[border-color:#3074fe] [&.selected]:[box-shadow:0_0_0_1px_#3074fe,\n______0_6px_20px_#3074fe0b] [@media(hover:hover)]:[&:hover]:[box-shadow:0_4px_18px_#3074fe12] max-[641px]:[display:grid] max-[641px]:[grid-template-columns:84px_minmax(0,_1fr)] [transition:border-color_160ms,\n______box-shadow_160ms] [&.selected]:[background:#fcfdff]",
  "radio-dot":
    "[position:absolute] [right:13px] [top:13px] [z-index:2] [border:1px_solid_#d9dce3] [width:17px] [height:17px] [border-radius:50%] [display:grid] [place-items:center] [background:white] max-[641px]:[right:10px] max-[641px]:[top:10px] max-[641px]:[width:18px] max-[641px]:[height:18px]",
  selected:
    "[&_.radio-dot]:[background:#3074fe] [&_.radio-dot]:[color:white] [&_.radio-dot]:[border-color:#3074fe]",
  "service-content":
    "[padding:19px_16px] [&_h3]:[font-size:18px] [&_h3]:[letter-spacing:-0.5px] [&_h3]:[margin:9px_0] [&_p]:[font-size:12px] [&_p]:[line-height:1.7] [&_p]:[color:#666] [&_p]:[min-height:60px] max-[801px]:[padding:14px_11px] max-[641px]:[&_h3]:[font-size:16px] max-[641px]:[&_p]:[font-size:12px] max-[641px]:[&_p]:[min-height:0] max-[641px]:[padding:18px_14px] [&_h3]:[font-weight:650] max-[641px]:[&_h3]:[margin:4px_0_9px] max-[641px]:[&_p]:[line-height:1.65]",
  "service-category":
    "[font-size:8px] [letter-spacing:0.6px] [color:#8992a1] [font-weight:700] max-[641px]:[font-size:5px] max-[641px]:[letter-spacing:0.5px] max-[641px]:[display:none]",
  price:
    "[display:flex] [align-items:center] [padding-top:14px] [border-top:1px_solid_#eee] [margin-top:18px] [&_strong]:[font-size:20px] [&_strong]:[letter-spacing:-0.7px] [&_>_span]:[font-size:11px] [&_>_span]:[color:#888] [&_>_span]:[margin-left:4px] [&_.duration]:[margin-left:auto] [&_.duration]:[display:flex] [&_.duration]:[align-items:center] [&_.duration]:[gap:4px] max-[801px]:[&_.duration]:[font-size:7px] max-[641px]:[flex-wrap:wrap] max-[641px]:[gap:2px] max-[641px]:[padding-top:10px] max-[641px]:[margin-top:10px] max-[641px]:[&_strong]:[font-size:20px] max-[641px]:[&_.duration]:[margin-left:auto] max-[641px]:[&_.duration]:[width:auto] max-[641px]:[&_.duration]:[font-size:10px] max-[641px]:[&_.duration]:[margin-top:5px] [&_.duration]:[font-size:11px] max-[641px]:[&_>_span]:[font-size:10px]",
  "info-note":
    "[background:#f7f9fc] [border-radius:8px] [padding:12px] [display:flex] [gap:9px] [margin-top:20px] [color:#748199] [&_svg]:[flex-shrink:0] [&_p]:[font-size:12px] [&_p]:[line-height:1.8] [&_p]:[margin:0] [&_p]:[color:#6c7483] [&_strong]:[font-weight:600] [&_strong]:[color:#495468] max-[641px]:[&_p]:[font-size:12px] max-[641px]:[margin-top:16px]",
  "flow-bottom":
    "[display:flex] [align-items:center] [justify-content:space-between] [margin-top:27px] [gap:15px] [&_>_span]:[color:#999] [&_>_span]:[font-size:11px] max-[641px]:[&_>_span]:[max-width:110px] max-[641px]:[&_>_span]:[line-height:1.7] max-[641px]:[gap:8px] max-[641px]:[&_>_span]:[font-size:10px] max-[641px]:[position:sticky] max-[641px]:[bottom:0] max-[641px]:[z-index:5] max-[641px]:[background:#fff] max-[641px]:[padding:16px_0_5px] max-[641px]:[border-top:1px_solid_#edf0f5] max-[641px]:[margin-top:22px] max-[641px]:[box-shadow:0_-12px_16px_#ffffffed] max-[641px]:[&_.primary]:[min-height:48px] max-[641px]:[&_.primary]:[padding:13px_18px]",
  primary:
    "[background:#1e4fd6] [color:white] [border:1px_solid_#1e4fd6] [border-radius:9px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:13px_18px] [font-size:13px] [font-weight:600] [box-shadow:0_3px_5px_#1e4fd61a] [@media(hover:hover)]:[&:hover:not(:disabled)]:[background:#1944be] max-[641px]:[font-size:11px] max-[641px]:[padding:13px_14px] [min-height:44px]",
  summary:
    "[border:1px_solid_#e4e7ed] [border-radius:14px] [padding:24px] [background:linear-gradient(135deg,_#fff,_#f6f8fc)] [&_h3]:[font-size:18px] [&_h3]:[letter-spacing:-0.7px] [&_h3]:[font-weight:600] [&_h3]:[margin:12px_0_25px] max-[801px]:[padding:18px] max-[641px]:[padding:20px] max-[641px]:[&_h3]:[margin:10px_0_20px] max-[641px]:[&_dl]:[margin:15px_0] max-[641px]:[&_dl_>_div]:[font-size:11px] [&_dl_>_div]:[font-size:12px] max-[641px]:[&_h3]:[font-size:18px] max-[641px]:[&_.eyebrow]:[font-size:9px]",
  "summary-service":
    "[display:flex] [gap:10px] [align-items:center] [border-bottom:1px_solid_#e4e7ed] [padding-bottom:21px] [&_strong]:[font-size:13px] [&_p]:[font-size:11px] [&_p]:[color:#64748b] [&_p]:[margin:5px_0_0] max-[641px]:[padding-bottom:15px] max-[641px]:[&_p]:[font-size:11px]",
  "summary-icon":
    "[background:#e7efff] [color:#3074fe] [width:36px] [height:36px] [border-radius:9px] [display:grid] [place-items:center]",
  total:
    "[border-top:1px_solid_#e4e7ed] [padding-top:20px] [margin-top:22px] [&_dt]:[color:#333] [&_dd]:[font-size:22px] [&_dd]:[font-weight:600] [&_dd]:[letter-spacing:-1px]",
  "summary-foot":
    "[display:flex] [gap:9px] [color:#64748b] [line-height:1.7] [font-size:12px] max-[641px]:[font-size:12px]",
  "aside-note":
    "[display:flex] [align-items:center] [justify-content:center] [gap:12px] [padding:18px] [color:#9ca6b6] [&_>_span]:[font-size:28px] [&_>_span]:[color:#b4c9f3] [&_p]:[font-size:12px] [&_p]:[line-height:1.7] max-[641px]:[display:none]",
  "date-grid":
    "[display:grid] [grid-template-columns:repeat(3,_1fr)] [gap:10px] [&_button]:[display:flex] [&_button]:[flex-direction:column] [&_button]:[gap:7px] [&_button]:[align-items:center] [&_span]:[font-size:10px] [&_span]:[color:#777] [&_small]:[font-size:10px] [&_small]:[color:#596474] [&_strong]:[font-size:17px] max-[641px]:[&_button]:[padding:12px_6px] max-[641px]:[&_strong]:[font-size:16px] [&_button]:[min-height:105px] max-[641px]:[gap:8px] max-[641px]:[&_button]:[min-height:100px]",
  chosen:
    "[border-color:#3074fe]! [background:#eef4ff]! [color:#1e4fd6] [box-shadow:0_0_0_1px_#3074fe]",
  "times-label": "[font-size:11px] [margin-top:25px]",
  "time-grid":
    "[display:flex] [flex-wrap:wrap] [gap:12px] [&_button]:[display:flex] [&_button]:[align-items:center] [&_button]:[gap:10px] [&_button]:[min-height:48px] [&_button]:[font-size:12px] [&_button]:[min-width:135px] [&_button]:[justify-content:center] max-[641px]:[display:grid] max-[641px]:[grid-template-columns:1fr_1fr] max-[641px]:[gap:10px] max-[641px]:[&_button]:[min-width:0] max-[641px]:[&_button]:[width:100%]",
  "field-error":
    "[color:#a62b25] [font-size:12px] [display:block] [min-height:20px] [margin-top:5px] [line-height:1.7]",
  error:
    "[padding:14px] [background:#fff0ed] [border:1px_solid_#f5cec8] [color:#9c3027] [border-radius:8px] [font-size:12px] [margin:15px_0] [line-height:1.7]",
  "text-button":
    "[border:0] [background:transparent] [display:inline-flex] [align-items:center] [gap:8px] [font-size:13px] [color:#666] [box-shadow:none] [min-height:44px]",
  empty: "[text-align:center] [padding:30px] [color:#777]",
  confirmation:
    "[max-width:580px] [text-align:center] [margin:60px_auto_80px] [&_h1]:[font-size:38px] [&_.eyebrow]:[justify-content:center] [&_.eyebrow]:[margin-top:20px] max-[641px]:[margin:40px_auto] max-[641px]:[&_h1]:[font-size:31px] [&_.lead]:[font-size:15px] [&_.primary]:[min-height:48px] [&_.privacy]:[max-width:400px] [&_.privacy]:[margin:16px_auto] [&_>_.text-button]:[text-decoration:underline] [&_>_.text-button]:[text-underline-offset:4px] max-[641px]:[margin-top:30px] max-[641px]:[&_h1]:[line-height:1.15]",
  lead: "[color:#777] [font-size:13px] [line-height:1.8]",
  "success-icon":
    "[height:60px] [width:60px] [border-radius:50%] [background:#e6f5ec] [color:#267c4b] [display:grid] [place-items:center] [margin:auto] [animation:enter_0.25s_ease-out] [&.muted]:[background:#eee] [&.muted]:[color:#777]",
  receipt:
    "[text-align:left] [background:white] [border:1px_solid_#e4e7ed] [padding:28px] [border-radius:16px] [margin:30px_0_22px] [box-shadow:0_8px_35px_#00000005] [&_h2]:[margin-bottom:6px] [&_>_p]:[font-size:12px] [&_>_p]:[color:#777] [&_hr]:[border:0] [&_hr]:[border-top:1px_dashed_#ddd] [&_hr]:[margin:23px_0] [&_dl_>_div]:[font-size:12px] max-[641px]:[padding:20px] [&_dl_>_div]:[gap:20px] [&_dl_>_div]:[line-height:1.7] [&_.next-step]:[font-size:13px]",
  "receipt-top":
    "[display:flex] [justify-content:space-between] [align-items:center] [font-size:12px] [gap:12px]",
  status:
    "[background:#edf3ff] [padding:5px_9px] [border-radius:6px] [color:#1e4fd6] [text-transform:capitalize] [font-size:10px] [font-weight:650]",
  "next-step":
    "[background:#f7f9fc] [border-radius:8px] [padding:16px] [font-size:12px] [line-height:1.8] [&_p]:[color:#6c6c6c] [&_small]:[color:#999]",
  privacy: "[font-size:12px] [color:#666] [line-height:1.8]",
  loading:
    "[min-height:70vh] [display:flex] [justify-content:center] [align-items:center] [gap:12px] [color:#777]",
  spin: "[animation:spin_1s_linear_infinite]",
  close: "[position:absolute] [right:10px] [top:10px] [border:0] [padding:5px]",
  "dialog-actions":
    "[display:flex] [gap:10px] [justify-content:flex-end] [margin-top:25px] [&_button]:[font-size:11px] max-[641px]:[flex-wrap:wrap]",
  "header-note": "max-[801px]:[display:none] [font-size:10px]",
  brand: "max-[641px]:[font-size:21px]",
  "header-right":
    "max-[641px]:[font-size:9px] max-[641px]:[max-width:125px] max-[641px]:[line-height:1.6] max-[641px]:[&_svg]:[flex-shrink:0] max-[641px]:[display:none]",
  "visit-review":
    "[border:1px_solid_#d9e4fc] [background:#f5f8ff] [border-radius:12px] [padding:18px] [display:flex] [flex-direction:column] [gap:9px] [margin-bottom:24px] [&_>_strong]:[font-size:16px] [&_>_strong]:[letter-spacing:-0.3px] [&_>_span]:[color:#596474] [&_>_span]:[font-size:12px] max-[641px]:[padding:14px]",
  "visit-review-title":
    "[display:flex] [align-items:center] [gap:8px] [color:#1e4fd6] [font-size:12px] [&_button]:[margin-left:auto] [&_button]:[border:0] [&_button]:[background:transparent] [&_button]:[padding:8px_0_8px_8px] [&_button]:[min-height:44px] [&_button]:[font-size:12px] [&_button]:[text-decoration:underline] [&_button]:[text-underline-offset:3px]",
  "selection-feedback":
    "[display:flex] [align-items:center] [gap:7px] [margin-top:20px] [color:#1e4fd6] [font-size:12px] [min-height:24px]",
  reassurance: "[&_p]:[font-weight:650]",
  "booking-in-progress":
    "max-[641px]:[&_.intro]:[padding:22px_2px_18px] max-[641px]:[&_.intro_h1]:[font-size:23px] max-[641px]:[&_.intro_h1]:[letter-spacing:-0.8px] max-[641px]:[&_.intro_h1_br]:[display:none] max-[641px]:[&_.intro_>_p]:[display:none] max-[641px]:[&_.intro-tags]:[display:none]!",
};
export function ui(classes: string) {
  return classes
    .split(/\s+/)
    .filter(Boolean)
    .map((name) => (recipes[name] ? name + " " + recipes[name] : name))
    .join(" ");
}
