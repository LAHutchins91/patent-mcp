import { DISCLAIMER, PRODUCT_NAME } from "./disclaimer.js";
import type { UserRecord } from "./storage.js";
import { accountHasAccess } from "./storage.js";

const SUPPORT_EMAIL = "ouroborosplugins@gmail.com";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Shared Ouroboros Apps design (matches ouroborosapps.com). DM Sans/Mono load from /_ouro/fonts when the host serves them, else system fonts.
const SKIN = `@font-face{font-family:"DM Sans";font-style:normal;font-weight:400 700;font-display:swap;src:url(/_ouro/fonts/dmsans-var.woff2) format("woff2")}@font-face{font-family:"DM Mono";font-style:normal;font-weight:400;font-display:swap;src:url(/_ouro/fonts/dmmono-400.woff2) format("woff2")}
/* Ouroboros product-site skin, shared with ouroborosapps.com (2026-12-04) */
:root{--bg:#050b07;--panel:#0d1711;--panel2:#12201a;--line:rgba(120,255,170,.13);--line2:rgba(120,255,170,.26);--text:#ecf5ef;--muted:#9db2a5;--dim:#6f857a;--g:#3ddc84;--g2:#16a35a;--lime:#d9ff9e;--glow:61,220,132;--ease:cubic-bezier(.2,.8,.2,1);--sans:"DM Sans",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;--mono:"DM Mono",ui-monospace,Menlo,Consolas,monospace;color-scheme:dark}
*{box-sizing:border-box}
html{overflow-x:clip;-webkit-text-size-adjust:100%;scroll-padding-top:84px}
body{margin:0;min-height:100vh;font:16px/1.65 var(--sans);color:var(--text);background:radial-gradient(ellipse 70% 50% at 62% -12%,#17391f 0,transparent 62%),radial-gradient(ellipse 50% 40% at 0% 30%,#0b2415 0,transparent 70%),var(--bg);overflow-x:hidden}
.o-aurora{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.o-aurora i{position:absolute;border-radius:50%;filter:blur(90px);opacity:.33;animation:o-drift 26s ease-in-out infinite alternate}
.o-aurora i:nth-child(1){width:540px;height:540px;left:-160px;top:-120px;background:#0f6b3a}
.o-aurora i:nth-child(2){width:460px;height:460px;right:-140px;top:30%;background:#1d8f4c;animation-delay:-9s;opacity:.2}
@keyframes o-drift{to{transform:translate(70px,50px) scale(1.12)}}
[data-ouro-hidden]{display:none!important}
[hidden]{display:none!important}
a{color:#7ff0ad;text-decoration-color:rgba(127,240,173,.35);text-underline-offset:3px;transition:color .2s}
a:hover{color:var(--lime)}
::selection{background:rgba(61,220,132,.35)}
/* header */
.o-head{position:sticky;top:0;z-index:50;backdrop-filter:blur(16px) saturate(1.4);-webkit-backdrop-filter:blur(16px) saturate(1.4);background:rgba(5,11,7,.72);border-bottom:1px solid var(--line)}
.o-head .in{max-width:1180px;margin:0 auto;padding:12px 24px;display:flex;align-items:center;gap:18px}
.o-brand{display:flex;align-items:center;gap:11px;color:var(--text);text-decoration:none;font-weight:650;letter-spacing:-.01em;white-space:nowrap}
.o-brand img{width:34px;height:34px;border-radius:9px;filter:drop-shadow(0 4px 12px rgba(var(--glow),.35));transition:transform .4s var(--ease)}
.o-brand:hover img{transform:rotate(-8deg) scale(1.06)}
.o-brand small{font:400 11px var(--mono);color:var(--dim);margin-left:2px}
.o-nav{margin-left:auto;display:flex;align-items:center;gap:4px}
.o-nav a{color:var(--muted);text-decoration:none;font-size:14px;padding:7px 11px;border-radius:9px;transition:background .2s,color .2s}
.o-nav a:hover{color:var(--text);background:rgba(120,255,170,.07)}
.o-nav a.o-cta{color:#04210f;background:linear-gradient(180deg,#6ff3a6,#3ddc84);font-weight:650;margin-left:6px;box-shadow:0 6px 22px -8px rgba(var(--glow),.7)}
.o-nav a.o-cta:hover{transform:translateY(-1px);color:#04210f}
@media(max-width:760px){.o-nav a:not(.o-cta){display:none}.o-head .in{padding:10px 16px}.o-brand small{display:none}}
/* layout */
main,.shell{display:block;max-width:1060px;margin:0 auto!important;padding:40px 24px 24px!important;background:none;border:0}
main main{padding:0!important}
main>section,main>article,.shell>section{margin:26px 0}
h1,h2,h3{letter-spacing:-.025em;line-height:1.12;color:#f4fbf6}
h1{font-size:clamp(36px,5.4vw,62px);font-weight:700;margin:.15em 0 .35em;background:linear-gradient(180deg,#fff 30%,#b9f5cf);-webkit-background-clip:text;background-clip:text;color:transparent;animation:o-rise .8s var(--ease) both}
h2{font-size:clamp(24px,3vw,32px);font-weight:650;margin:1.6em 0 .55em}
h3{font-size:19px;font-weight:650;margin:1.2em 0 .45em}
p,li{color:#c4d5ca}
strong,b{color:#eefaf2}
.eyebrow,.kicker{font:500 12px var(--mono);letter-spacing:.16em;text-transform:uppercase;color:var(--g);margin:0 0 6px;animation:o-rise .7s var(--ease) both}
.lede,#heroDescription,.sectionLead{font-size:clamp(17px,1.6vw,19px);color:#b4c8bb;max-width:68ch;animation:o-rise .9s .08s var(--ease) both}
.muted,.note,small{color:var(--muted)}
.price{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px;margin:10px 0 18px}.price strong{font-size:clamp(34px,6vw,46px);line-height:1;color:var(--text,#fff);font-weight:700}.price span{color:var(--muted);font-size:15px}.price em{color:var(--muted);font-style:italic;margin:0 6px}
@keyframes o-rise{from{opacity:0;transform:translateY(14px)}}
.hero{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:40px;align-items:center;padding:20px 0}
.hero img,.logo-card img,img.logo{max-width:100%;height:auto}
.logo-card,img.logo{justify-self:center}
.o-heroicon,img[data-hero]{width:min(260px,70%);aspect-ratio:1;display:block;margin:auto;filter:drop-shadow(0 30px 60px rgba(var(--glow),.35));animation:o-float 7s ease-in-out infinite}
@keyframes o-float{50%{transform:translateY(-10px) rotate(-1.5deg)}}
@media(max-width:820px){.hero{grid-template-columns:1fr;gap:18px}.hero>.logo-card,.hero>img{order:-1}.o-heroicon,img[data-hero]{width:150px}}
/* cards & panels */
.card,section.card,article,.price-card,.plan,.warn,.notice,.account,.entry,details,main>section:not(.hero):not(.plain){background:linear-gradient(180deg,rgba(18,32,26,.78),rgba(10,20,15,.78));border:1px solid var(--line);border-radius:18px;padding:22px 24px;box-shadow:0 1px 0 rgba(255,255,255,.04) inset,0 20px 50px -30px rgba(0,0,0,.8);transition:border-color .3s,transform .4s var(--ease),box-shadow .4s}
.card:hover,.price-card:hover,article:hover{border-color:var(--line2);box-shadow:0 1px 0 rgba(255,255,255,.05) inset,0 26px 60px -28px rgba(var(--glow),.28)}
.card .card,section .card,article article{box-shadow:none}
.warn{border-color:rgba(255,200,120,.3);background:linear-gradient(180deg,rgba(40,30,14,.6),rgba(20,16,10,.6))}
.error{color:#ff9a9a}.ok{color:var(--g)}
.grid,.price-grid,.accountGrid,.workspaceGrid,.four{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:16px}
.grid>*,.price-grid>*{min-width:0}
.actions,.ctas,.row,.miniRow{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:16px 0}
.amount{font-size:40px;font-weight:700;letter-spacing:-.03em;color:#fff}
.tag,.pill,.badge,#servicePill{display:inline-block;font:500 11px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--lime);border:1px solid var(--line2);border-radius:999px;padding:3px 10px;background:rgba(61,220,132,.08)}
/* buttons */
button,.btn,a.btn{font:600 15px var(--sans);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 18px;border-radius:12px;border:1px solid var(--line2);background:rgba(120,255,170,.06);color:var(--text);text-decoration:none;margin:6px 8px 6px 0;transition:transform .2s var(--ease),box-shadow .3s,background .2s,border-color .2s}
button:hover,.btn:hover{transform:translateY(-2px);border-color:rgba(120,255,170,.45);color:var(--text)}
button:active,.btn:active{transform:translateY(0) scale(.98)}
.btn.primary,button.primary,button.checkout,button[type=submit],.primary:not(.btn.secondary){color:#04210f;background:linear-gradient(180deg,#77f5ad,#3ddc84);border-color:transparent;box-shadow:0 10px 28px -12px rgba(var(--glow),.85)}
.btn.primary:hover,button.checkout:hover,button[type=submit]:hover{color:#04210f;box-shadow:0 14px 34px -10px rgba(var(--glow),.95)}
.secondary,.btn.secondary,button.secondary,.primary-outline{background:rgba(120,255,170,.05);color:var(--text);border:1px solid var(--line2);box-shadow:none}
button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible{outline:2px solid var(--g);outline-offset:2px}
/* forms */
label{display:block;margin:12px 0 6px;color:#cfe0d5;font-size:14px;font-weight:500}
input,textarea,select{width:100%;font:15px var(--sans);color:var(--text);background:rgba(3,8,5,.7);border:1px solid var(--line2);border-radius:10px;padding:11px 12px;transition:border-color .2s,box-shadow .2s}
input:focus,textarea:focus,select:focus{border-color:var(--g);box-shadow:0 0 0 4px rgba(var(--glow),.14);outline:none}
input[type=checkbox],input[type=radio]{width:auto;accent-color:var(--g)}
textarea{min-height:110px}
/* code, tables */
code{font:13.5px var(--mono);background:rgba(61,220,132,.09);border:1px solid var(--line);border-radius:7px;padding:2px 6px;color:#d6ffe4;overflow-wrap:anywhere}
pre{font:13px/1.55 var(--mono);background:#030806;border:1px solid var(--line);border-radius:12px;padding:14px;overflow:auto;max-width:100%;white-space:pre-wrap;overflow-wrap:anywhere}
pre code{background:none;border:0;padding:0}
table{width:100%;border-collapse:collapse;margin:14px 0;font-size:15px;display:block;overflow-x:auto}
th,td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}
th{color:var(--g);font:500 12px var(--mono);letter-spacing:.1em;text-transform:uppercase}
summary{cursor:pointer;font-weight:600;color:#eefaf2}
ul,ol{padding-left:1.3em}
li{margin:.3em 0}
hr{border:0;border-top:1px solid var(--line);margin:28px 0}
img{max-width:100%}
.saashub-badge img{height:auto}
/* footer */
.o-foot{margin-top:56px;border-top:1px solid var(--line);background:rgba(3,8,5,.55)}
.o-foot .in{max-width:1180px;margin:0 auto;padding:26px 24px 34px;display:flex;flex-wrap:wrap;gap:14px 22px;align-items:center}
.o-foot .o-by{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:13px;margin-right:auto}
.o-foot .o-by img{width:26px;height:26px;border-radius:7px}
.o-foot nav{display:flex;flex-wrap:wrap;gap:6px 18px}
.o-foot nav a{color:var(--muted);text-decoration:none;font-size:13.5px}
.o-foot nav a:hover{color:var(--text)}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}
main>section:first-of-type,.shell>section:first-of-type,main>.hero{background:none!important;border:0!important;box-shadow:none!important;padding:8px 0!important}
body{display:flex;flex-direction:column}
body>main,body>.shell{flex:1 0 auto;width:100%}
.lockup{display:flex;align-items:center;gap:12px;font-weight:650}.lockup img{width:48px;height:48px;border-radius:12px}.lockup em{font:400 12px var(--mono);color:var(--dim);font-style:normal;margin-left:6px}
.cinema{display:none!important}
main:not(:has(.hero,form,.grid,.price-grid)){max-width:900px}
.o-foot{display:block!important;max-width:none!important;width:100%!important;margin:56px 0 0!important;padding:0!important;align-self:stretch}
.o-head{display:block!important;max-width:none!important;width:100%!important;position:sticky!important;top:0!important;margin:0!important;padding:0!important;align-self:stretch}
.o-head nav,.o-foot nav{position:static!important;width:auto!important;max-width:none!important}

.logo-card{background:none;border:0;padding:0}
.warn{margin:26px 0}
.actions button:not(.primary),form.stack button:not(.primary),.card form button:not(.primary){color:var(--text);background:rgba(120,255,170,.05);border:1px solid var(--line2);box-shadow:none}
.notice{border-color:rgba(61,220,132,.45)}
@media(min-width:821px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}`;

function layout(title: string, body: string): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#050b07">
  <title>${escapeHtml(title)}</title>
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/logo.jpg">
  <style>${SKIN}</style>
</head>
<body>
<div class="o-aurora" aria-hidden="true"><i></i><i></i></div>
${body}
</body>
</html>`;
}

function shell(origin: string, main: string): string {
  return layout(PRODUCT_NAME, `<header class="o-head"><div class="in">
    <a class="o-brand" href="/"><img src="/icon.svg" alt="" width="34" height="34">Patent <small>by Ouroboros</small></a>
    <nav class="o-nav" aria-label="Main">
      <a href="/connect">Connect</a>
      <a href="/#plans">Trial</a>
      <a href="/support">Support</a>
      <a href="/privacy">Privacy</a>
      <a href="/terms">Terms</a>
      <a href="https://ouroborosapps.com">Ouroboros Apps ↗</a>
      <a class="o-cta" href="/connect">Connect</a>
    </nav>
  </div></header>
  <main>${main}</main>
  <footer class="o-foot"><div class="in">
    <span class="o-by"><img src="/icon.svg" alt="" width="26" height="26">${escapeHtml(PRODUCT_NAME)} · © 2026 Ouroboros Apps LLC</span>
    <nav aria-label="Footer"><a href="/connect">Connect</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/support">Support</a><a href="/health">Health</a><a href="${escapeHtml(origin)}/mcp">MCP endpoint</a><a href="https://ouroborosapps.com">ouroborosapps.com</a></nav>
  </div></footer>`);
}

function accountBlock(user: UserRecord | undefined, now: Date, comped = false): string {
  if (!user) {
    return `<div class="grid">
      <form class="card stack" method="post" action="/account/register">
        <h3>Create an account</h3>
        <p>14 days of search access start when the account is created.</p>
        <label>Email <input name="email" type="email" autocomplete="username" required></label>
        <label>Password <input name="password" type="password" autocomplete="new-password" minlength="10" required></label>
        <button class="primary" type="submit">Start the trial</button>
      </form>
      <form class="card stack" method="post" action="/account/login">
        <h3>Sign in</h3>
        <p>Use the same account when an assistant opens the connection screen.</p>
        <label>Email <input name="email" type="email" autocomplete="username" required></label>
        <label>Password <input name="password" type="password" autocomplete="current-password" required></label>
        <button type="submit">Sign in</button>
      </form>
    </div>`;
  }
  const access = comped || accountHasAccess(user, now);
  const trial = new Date(user.trialEndsAt);
  const status = comped
    ? "Access is open."
    : access
      ? (user.subscriptionStatus === "active"
        ? "Pro is active."
        : `Trial access is open until ${trial.toUTCString()}.`)
      : "The trial has ended. Continue on Pro through Stripe Checkout.";
  return `<div class="card">
    <h3>${escapeHtml(user.email)}</h3>
    <p>${escapeHtml(status)}</p>
    <div class="actions">
      <button class="primary checkout" data-plan="monthly" type="button">Continue monthly</button>
      <button class="checkout" data-plan="annual" type="button">Continue yearly</button>
      ${user.stripeCustomerId ? `<button id="portal" type="button">Manage billing</button>` : ""}
      <form method="post" action="/account/logout"><button type="submit">Sign out</button></form>
    </div>
    <p id="billingMessage" class="muted"></p>
  </div>
  <script>
    async function post(url, body) {
      const response = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body || {}) });
      const data = await response.json().catch(function(){ return {}; });
      if (!response.ok) throw new Error(data.error || "Request failed");
      return data;
    }
    document.querySelectorAll(".checkout").forEach(function(button){
      button.addEventListener("click", async function(){
        button.disabled = true;
        try {
          const data = await post("/billing/checkout", { plan: button.getAttribute("data-plan") });
          location.href = data.url;
        } catch (error) {
          document.getElementById("billingMessage").textContent = error.message;
          button.disabled = false;
        }
      });
    });
    var portal = document.getElementById("portal");
    if (portal) portal.addEventListener("click", async function(){
      portal.disabled = true;
      try { location.href = (await post("/billing/portal")).url; }
      catch (error) { document.getElementById("billingMessage").textContent = error.message; portal.disabled = false; }
    });
  </script>`;
}

export function homePage(options: { origin: string; user?: UserRecord; notice?: string; error?: string; now?: Date; comped?: boolean }): string {
  const now = options.now ?? new Date();
  const banner = options.notice ? `<p class="notice">${escapeHtml(options.notice)}</p>` : options.error ? `<p class="warn">${escapeHtml(options.error)}</p>` : "";
  return shell(options.origin, `
    <section class="hero">
      <div>
        <p class="eyebrow">Public patent records</p>
        <h1>${escapeHtml(PRODUCT_NAME)}</h1>
        <p class="lede">Search US patents from the USPTO Open Data Portal in ChatGPT, Claude, Gemini, Grok, Cursor, or any Streamable HTTP assistant. Built for inventors, startup founders, patent agents and attorneys, and engineers who need to know whether an idea is already in the public record.</p>
        ${banner}
      </div>
      <div class="logo-card"><img class="o-heroicon" src="/icon.svg" width="260" height="260" alt="Patent app icon: a light bulb on an Ouroboros-green tile"></div>
    </section>
    <section class="warn"><strong>Not legal advice.</strong> ${escapeHtml(DISCLAIMER)}</section>
    <section>
      <p class="eyebrow">What the assistant can ask</p>
      <div class="grid">
        <article class="card"><h3>search_patents</h3><p>Keywords, claim language, CPC class, assignee, inventor, and dates.</p></article>
        <article class="card"><h3>get_patent</h3><p>Abstract, claims, status, family, and citations for one real record.</p></article>
        <article class="card"><h3>find_patent_citations</h3><p>Documents that cite a patent, and documents that patent cites.</p></article>
        <article class="card"><h3>search_prior_art</h3><p>An idea description in, the closest office records and their links out.</p></article>
      </div>
    </section>
    <section id="plans">
      <p class="eyebrow">Access</p>
      <h2>14 days, then Pro.</h2>
      <p class="muted">A new account can search during the trial. After that, Pro continues through Stripe Checkout.</p>
      <p class="price"><strong>$7.99</strong><span>/month</span><em>or</em><strong>$79.99</strong><span>/year</span></p>
      ${accountBlock(options.user, now, options.comped)}
    </section>
    <section>
      <p class="eyebrow">Offices</p>
      <p class="muted">Results are United States patent records from the USPTO Open Data Portal. Google Patents is used only as a link. The legacy PatentsView search API has been paused since its March 2026 move to the Open Data Portal. Patent numbers are copied from USPTO responses and are never filled in when USPTO does not answer.</p>
    </section>`);
}

export function privacyPage(origin: string): string {
  const email = SUPPORT_EMAIL;
  return shell(origin, `
    <section>
      <h1>Privacy</h1>
      <p>${escapeHtml(PRODUCT_NAME)} searches public United States patent records. Keyword, claim, class, assignee, inventor, date, and patent-number requests are sent to the USPTO Open Data Portal so that office can answer them. Google Patents is used only as a link on a record USPTO returned. ${escapeHtml(PRODUCT_NAME)} does not keep a database of your queries, and it does not invent a patent number when USPTO does not return one.</p>
      <p>Sign-in uses the email and password you choose. ${escapeHtml(PRODUCT_NAME)} stores that email and a salted hash of the password, not the password itself. A signed browser cookie holds your account id. Connecting an assistant uses OAuth: ${escapeHtml(PRODUCT_NAME)} stores the client registration, a short-lived authorization code, and the access and refresh tokens for that connection. Those records live in the account store on this server. Office API keys and the session-signing secret stay in the server environment.</p>
      <p>A new account can search during a 14-day trial. After that, search continues with a Pro subscription. The operator can also grant an account ongoing access, with no card and no trial end. Stripe receives the account id and either your email or an existing Stripe customer id, and Stripe handles payment details. ${escapeHtml(PRODUCT_NAME)} stores the Stripe customer id, subscription id, status, and current period end. It does not store card numbers.</p>
      <p>Authorization codes expire after 5 minutes. Access tokens stop working after 1 hour. Refresh tokens expire after 30 days, and the browser session cookie lasts 30 days. Expired authorization codes and refresh tokens are removed the next time the account store is saved. Account records are kept until you ask for them to be deleted. Email <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a> to request deletion, a copy, or a correction, and include the account email. Stripe may retain billing records it needs for accounting or disputes. Deletion removes the account from this server's store; provider backups are not an instant erasure guarantee.</p>
      <p>${escapeHtml(PRODUCT_NAME)} does not sell queries or account records. A connected assistant receives the tool result for the request it made. Privacy questions can go to <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>.</p>
    </section>`);
}

export function termsPage(origin: string): string {
  return shell(origin, `
    <section>
      <h1>Terms</h1>
      <p>${escapeHtml(PRODUCT_NAME)} is published by Ouroboros Apps. It returns United States patent records from the USPTO Open Data Portal. You are responsible for reading the record and for how you use it. A missing field means USPTO did not provide it. ${escapeHtml(DISCLAIMER)}</p>
      <p>A new account can search during a 14-day trial. After the trial, search tools require a Pro subscription, unless the operator has granted that account ongoing access. Stripe Checkout shows the amount before you pay. You can cancel from the billing portal on the home page after a subscription exists.</p>
      <p>The software is provided under the MIT license, without warranty.</p>
      <p>Questions about these terms can go to <a href="mailto:${escapeHtml(SUPPORT_EMAIL)}">${escapeHtml(SUPPORT_EMAIL)}</a>.</p>
    </section>`);
}

export function supportPage(origin: string): string {
  const email = SUPPORT_EMAIL;
  return shell(origin, `
    <section>
      <h1>Support</h1>
      <p>Questions about ${escapeHtml(PRODUCT_NAME)}, billing, privacy, or connecting an assistant can go to <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>.</p>
      <p>Email that address to request account deletion, a copy of the account record, or a correction. Include the account email. Do not include passwords, OAuth tokens, API keys, or payment card details.</p>
      <p class="muted">A new account gets a 14-day trial, then Pro. Checkout shows the billing terms.</p>
    </section>`);
}

export function connectPage(origin: string): string {
  const mcp = `${origin}/mcp`;
  const cursor = JSON.stringify({ mcpServers: { patent: { url: mcp } } }, null, 2);
  return shell(origin, `
    <section>
      <p class="eyebrow">Connect</p>
      <h1>Add ${escapeHtml(PRODUCT_NAME)}</h1>
      <p class="lede">The assistant opens OAuth. Leave the client id and secret empty. This server supports dynamic client registration and PKCE. Do not paste a password or an office API key into the assistant.</p>
      <div class="card"><h3>Cursor</h3><p>Project or user <code>mcp.json</code>:</p><pre>${escapeHtml(cursor)}</pre></div>
      <div class="card"><h3>Claude Code</h3><pre>claude mcp add --transport http patent ${escapeHtml(mcp)}</pre></div>
      <div class="card"><h3>ChatGPT, Claude, Gemini, and Grok</h3><p>Add the Streamable HTTP URL, choose OAuth, and leave client id and secret blank.</p><pre>${escapeHtml(mcp)}</pre></div>
      <p class="muted">Sign in with your ${escapeHtml(PRODUCT_NAME)} account when the browser opens. Search tools need an active trial or Pro.</p>
    </section>`);
}

export function authorizePage(options: {
  origin: string;
  clientName: string;
  redirectUri: string;
  scope: string;
  email?: string;
  error?: string;
  hidden: Record<string, string>;
}): string {
  const hidden = Object.entries(options.hidden)
    .map(([key, value]) => `<input type="hidden" name="${escapeHtml(key)}" value="${escapeHtml(value)}">`)
    .join("");
  const returnTo = `/authorize?${new URLSearchParams(options.hidden).toString()}`;
  const authForms = options.email ? "" : `<div class="grid">
    <form class="card" method="post" action="/account/register">
      <h3>Create an account</h3>
      <input type="hidden" name="returnTo" value="${escapeHtml(returnTo)}">
      <label>Email <input name="email" type="email" required></label>
      <label>Password <input name="password" type="password" minlength="10" required></label>
      <button class="primary" type="submit">Create and continue</button>
    </form>
    <form class="card" method="post" action="/account/login">
      <h3>Sign in</h3>
      <input type="hidden" name="returnTo" value="${escapeHtml(returnTo)}">
      <label>Email <input name="email" type="email" required></label>
      <label>Password <input name="password" type="password" required></label>
      <button type="submit">Sign in</button>
    </form>
  </div>`;
  const consent = options.email ? `<form class="card" method="post" action="/authorize">
      ${hidden}
      <h2>Connect ${escapeHtml(options.clientName)}?</h2>
      <p>Signed in as ${escapeHtml(options.email)}. This application will be able to search public patent records with your trial or Pro access. It cannot change your password.</p>
      <p>Return address: ${escapeHtml(options.redirectUri)}</p>
      <p>Requested scope: ${escapeHtml(options.scope)}</p>
      <div class="actions">
        <button class="primary" name="decision" value="approve" type="submit">Connect</button>
        <button name="decision" value="deny" type="submit">Cancel</button>
      </div>
    </form>` : "";
  return shell(options.origin, `
    <section>
      <p class="eyebrow">Connection</p>
      <h1>Authorize ${escapeHtml(PRODUCT_NAME)}</h1>
      ${options.error ? `<p class="warn">${escapeHtml(options.error)}</p>` : ""}
      ${authForms}
      ${consent}
      <p class="warn">${escapeHtml(DISCLAIMER)}</p>
    </section>`);
}
