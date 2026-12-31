(() => {
  const C = { ai: "#2447d8", fun: "#ee5a36", car: "#0b6b74", biz: "#f2b01e" },
    W = "#fff",
    K = "#16181d";
  const S = (bg, body) => `<svg viewBox="0 0 400 250" aria-hidden="true"><rect width="400" height="250" fill="${bg}"/>${body}</svg>`;
  const art = {
    tag: S(
      C.ai,
      `<path d="M112 78 216 30h92a14 14 0 0 1 14 14v162a14 14 0 0 1-14 14h-92L112 172a16 16 0 0 1-9-14V92a16 16 0 0 1 9-14z" fill="#16309c" transform="translate(9 9)"/><path d="M112 78 216 30h92a14 14 0 0 1 14 14v162a14 14 0 0 1-14 14h-92L112 172a16 16 0 0 1-9-14V92a16 16 0 0 1 9-14z" fill="${W}"/><circle cx="134" cy="125" r="12" fill="${C.ai}"/><path d="M122 125C80 118 60 150 0 138" fill="none" stroke="${C.biz}" stroke-width="7"/><rect x="196" y="84" width="30" height="38" rx="6" fill="${K}"/><rect x="264" y="84" width="30" height="38" rx="6" fill="${K}"/><rect x="203" y="91" width="9" height="11" fill="${W}"/><rect x="271" y="91" width="9" height="11" fill="${W}"/><g fill="${K}">${[0, 9, 15, 27, 33, 45, 56, 62, 74, 83, 92].map((x, i) => `<rect x="${196 + x}" y="150" width="${i % 3 == 1 ? 3 : 6}" height="36"/>`).join("")}</g>`
    ),
    receipt: S(
      C.ai,
      `<path d="M130 24h140v196l-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12-14-12-14 12z" fill="${W}"/><g fill="${K}"><rect x="152" y="54" width="62" height="9"/><rect x="152" y="80" width="78" height="9"/><rect x="152" y="106" width="50" height="9"/></g><path d="M152 136h96" stroke="${K}" stroke-width="3" stroke-dasharray="6 5"/><text x="248" y="186" text-anchor="end" font-family="Archivo,Arial" font-weight="800" font-size="44" fill="${C.fun}">€ ?</text>`
    ),
    car: S(
      C.car,
      `<g fill="none" stroke="#5fb6bd" stroke-width="4">${[0, 1, 2, 3].map((i) => `<path d="M0 ${48 + i * 22}C120 ${20 + i * 22} 220 ${96 + i * 14} 400 ${30 + i * 24}"/>`).join("")}</g><path d="M58 182c2-26 14-32 46-36l34-30c8-7 16-10 28-10h74c14 0 22 4 32 13l28 26c30 4 42 12 44 37z" fill="${W}"/><path d="M152 144l22-20c4-4 8-5 13-5h12v25zM210 119h28c8 0 13 2 19 8l18 17h-65z" fill="${C.car}"/><circle cx="118" cy="184" r="25" fill="${K}"/><circle cx="118" cy="184" r="10" fill="${C.biz}"/><circle cx="284" cy="184" r="25" fill="${K}"/><circle cx="284" cy="184" r="10" fill="${C.biz}"/><path d="M0 211h400" stroke="${W}" stroke-width="4"/>`
    ),
    steps: S(
      C.car,
      `<g fill="${W}">${[260, 208, 166, 153].map((x, i) => `<rect x="70" y="${40 + i * 36}" width="${x}" height="24" rx="3"/>`).join("")}</g><rect x="70" y="184" width="127" height="24" rx="3" fill="${C.biz}"/>`
    ),
    pools: S(
      C.car,
      `<g fill="${W}"><rect x="46" y="66" width="112" height="130" rx="12"/><rect x="242" y="66" width="112" height="130" rx="12"/></g><path d="M56 108h92v68a10 10 0 0 1-10 10H66a10 10 0 0 1-10-10z" fill="${C.biz}"/><path d="M252 142h92v34a10 10 0 0 1-10 10h-72a10 10 0 0 1-10-10z" fill="${C.biz}"/><path d="M200 34v182" stroke="#5fb6bd" stroke-width="5" stroke-dasharray="12 11"/><g fill="none" stroke="${C.fun}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M102 24v46M88 56l14 15 14-15M298 72V26M284 40l14-15 14 15"/></g>`
    ),
    heat: S(
      C.biz,
      `${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${72 + i * 37}" y="62" width="27" height="140" rx="12" fill="${i == 4 ? C.fun : W}"/>`).join("")}<rect x="60" y="84" width="280" height="10" fill="${K}"/><rect x="60" y="170" width="280" height="10" fill="${K}"/><path d="M234 50c-9-10 9-16 0-28" fill="none" stroke="${C.fun}" stroke-width="7" stroke-linecap="round"/>`
    ),
    tickets: S(
      C.fun,
      `${[
        [60, 132, -12, W],
        [126, 104, -4, C.biz],
        [194, 86, 5, W],
        [262, 74, 13, K],
      ]
        .map(
          ([x, y, r, f]) =>
            `<g transform="rotate(${r} ${x + 40} ${y + 50})"><path d="M${x} ${y}h84v36a12 12 0 0 0 0 24v46h-84v-46a12 12 0 0 0 0-24z" fill="${f}"/><path d="M${x + 16} ${y + 48}h52" stroke="${f == K ? W : K}" stroke-width="3" stroke-dasharray="6 5"/></g>`
        )
        .join("")}`
    ),
    sched: S(
      C.fun,
      `${Array.from({ length: 36 }, (_, i) => {
        const x = i % 9,
          y = (i / 9) | 0,
          m = [4, 13, 21, 30].includes(i);
        return `<rect x="${42 + x * 36}" y="${54 + y * 40 + (m ? -13 : 0)}" width="28" height="28" rx="5" fill="${m ? C.biz : W}"/>`;
      }).join("")}`
    ),
    tour: S(
      C.fun,
      `<g fill="${W}"><rect x="44" y="190" width="172" height="14"/><path d="M84 190v-54c0-10 8-14 14-22 10 0 12-8 12-14 0-22 12-34 20-44 8 10 20 22 20 44 0 6 2 14 12 14 6 8 14 12 14 22v54z"/><path d="M54 190v-82l6-14 6 14v82zM194 190v-82l6-14 6 14v82z"/></g><path d="M116 190v-30c0-10 7-16 14-22 7 6 14 12 14 22v30z" fill="${C.fun}"/><path d="M222 186C262 180 246 128 290 124s28-58 62-62" fill="none" stroke="${K}" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round"/>${[
        [290, 118, C.biz],
        [352, 58, C.biz],
        [330, 196, C.car],
      ]
        .map(
          ([x, y, f]) =>
            `<path d="M${x} ${y}c-14-18-20-26-20-36a20 20 0 0 1 40 0c0 10-6 18-20 36z" fill="${f}"/><circle cx="${x}" cy="${y - 37}" r="7" fill="${W}"/>`
        )
        .join("")}`
    ),
    twin: S(
      C.car,
      `<g fill="${W}"><circle cx="132" cy="125" r="62"/></g><circle cx="268" cy="125" r="62" fill="none" stroke="${W}" stroke-width="5" stroke-dasharray="11 8"/><circle cx="132" cy="125" r="22" fill="${C.car}"/><circle cx="268" cy="125" r="22" fill="none" stroke="${W}" stroke-width="5" stroke-dasharray="8 6"/><g stroke="${C.biz}" stroke-width="7" fill="none" stroke-linecap="round"><path d="M146 38c34-16 74-16 106 0M240 26l14 13-18 8"/><path d="M254 212c-34 16-74 16-106 0M160 224l-14-13 18-8"/></g>`
    ),
  };
  const T = { ai: "AI", fun: "Travel and entertainment", car: "Cars and simulation", pay: "Payments and shopping", biz: "Business decisions" };
  // Planned posts stay hidden until they have a link as their last item.
  const ALL = [
    [
      "tag",
      "When buyers are machines",
      "AI agents are starting to shop. Where does the value go?",
      "Research",
      "",
      ["ai", "pay", "biz"],
      "/when-buyers-are-machines/",
    ],
    [
      "receipt",
      "Paying for AI without proof",
      "80% feel the benefit. 37% see it in the profit. Where does it go?",
      "Research",
      "",
      ["ai", "biz"],
      "/paying-for-ai/",
    ],
    [
      "steps",
      "Faster development with digital twins",
      "Twenty years of old data won't get you there. Four steps can.",
      "Guide",
      "",
      ["car", "ai"],
      "/faster-development/",
    ],
    ["twin", "Digital twins, stage by stage", "What a digital copy saves, and which kind you need.", "Guide", "", ["car", "ai"], "/digital-twins/"],
    ["car", "Teaching a model to predict a car", "How weeks of simulation became about four days.", "Case study", "To write", ["car", "ai"]],
    [
      "heat",
      "Choosing heaters for 700 rooms",
      "92 products, one dataset. The type that costs more to buy costs less to own.",
      "Data story",
      "",
      ["biz"],
      "/choosing-heaters/",
    ],
    [
      "pools",
      "Sending money without moving it",
      "How a payment can reach Singapore without crossing a border.",
      "Case study",
      "",
      ["pay", "biz"],
      "/pulse/",
    ],
    [
      "tickets",
      "Experiences don't need a holiday",
      "People look for them all year. Four things get in the way.",
      "Research",
      "",
      ["fun", "biz"],
      "/experiences/",
    ],
    [
      "tour",
      "Tourism in India, beyond the Taj",
      "More to see than Thailand, and cheaper. So why do fewer people come?",
      "Research",
      "",
      ["fun"],
      "/india-tourism/",
    ],
    ["sched", "36 sports, no sign-ups yet", "Planning a tournament for 1,000 people without any numbers.", "Case study", "To write", ["fun"]],
  ];
  const P = ALL.filter((p) => p[6]);
  const $ = (i) => document.getElementById(i);
  if ($("grid")) {
    let cur = "all";
    $("bar").hidden = P.length < 3; // filters appear once there are three posts
    const draw = () => {
      $("bar").innerHTML = [["all", "All"], ...Object.entries(T).filter(([k]) => P.some((p) => p[5].includes(k)))]
        .map(
          ([k, n]) =>
            `<button type="button" data-k="${k}" aria-pressed="${k == cur}">${n}<small>${k == "all" ? P.length : P.filter((p) => p[5].includes(k)).length}</small></button>`
        )
        .join("");
      $("grid").innerHTML = P.filter((p) => cur == "all" || p[5].includes(cur))
        .map(([a, t, d, f, s, , h]) => {
          const g = h ? "a" : "div";
          return `<${g} class="card"${h ? ` href="${h}"` : ""}><div class="art">${art[a]}</div><h3>${t}</h3><p>${d}</p><small>${f}${s ? `, ${s.toLowerCase()}` : ""}</small></${g}>`;
        })
        .join("");
    };
    $("bar").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      cur = b.dataset.k;
      draw();
      document.querySelector(`[data-k=${cur}]`).focus();
    });
    draw();
  }
  if ($("pick")) {
    const M = {
      r1: [
        "Measure AI visits on their own",
        "Report visits that come from AI separately from search and ads. McKinsey found that only 16% of brands track this consistently for AI search.",
        "Analytics",
        "low",
      ],
      r2: [
        "Let agents prepare and people approve",
        "Let the agent do the work and the person approve the spending. That suits European payment rules, which usually ask the buyer to confirm, and cash on delivery in India, where there's no card for an agent to use.",
        "Product",
        "low to medium",
      ],
      r3: [
        "Make your catalogue readable by machines",
        "Pay for this work now, out of the operations budget. Better search and fewer returns can justify the cost on their own, and you can buy a shopping assistant later.",
        "Engineering",
        "medium to high",
      ],
      r6: [
        "Make your products easy to compare",
        "Publish exact details, including the ones rivals leave blank. A 14-day return window may score a little below 30 days. If you state no return policy, you may not make the list at all.",
        "Marketing",
        "low",
      ],
      r4: [
        "Answer other agents, and sell the guarantee",
        "Give agents precise answers, not your whole database. Learn from what they ask, then compete on delivery and returns.",
        "Platform",
        "medium to high",
        "agents asking enough questions to matter",
      ],
      r5: [
        "Stay the official seller",
        "Give that up and you may keep the sale but lose who bought it and why. Settle this when you sign, because it's hard to win back.",
        "Marketing",
        "low to medium",
        "someone deciding who pays when an agent gets it wrong",
      ],
      r7: [
        "Own the record of what was agreed",
        "Record what the buyer allowed. Build fraud checks on top of it, and sell protection last.",
        "Product",
        "medium to high",
        "more people letting agents pay",
      ],
      r8: [
        "Get paid when AI quotes you",
        "Measure how often AI answers use your work, then sell or license on that basis.",
        "Marketing",
        "medium",
        "AI companies agreeing to pay for quotes",
      ],
      r9: [
        "Connect small shops to agents",
        "Bundle catalogue translation, shared delivery, dispute handling and a guarantee that you stand behind, not the shop.",
        "New companies",
        "high",
        "enough agents wanting to buy from small shops",
      ],
    };
    const X = {
      r1: "visitors from AI turn out to buy no more often than anyone else",
      r2: "people start letting agents buy alone much sooner than I expect",
      r3: "returns and on-site search don't get any better",
      r6: "agents keep favouring brand names and images over exact details",
      r4: "agents' questions lead to very few sales",
      r5: "the law stops sellers from keeping this customer data",
      r7: "few people want to pay for this kind of protection",
      r8: "AI companies refuse to pay for quotes or licences",
      r9: "the returns turn out too small for the risk",
    };
    const CO = [
      [1, "Marketplaces"],
      [2, "Specialists"],
      [3, "Brands"],
      [4, "Payments"],
      [5, "Small shops"],
      [7, "New companies"],
    ];
    const grid = () => {
      const row = (k) =>
          `<tr><th scope="row">${M[k][0]}</th>${CO.map(([i]) => {
            const m = A[i][2].includes(k),
              s = A[i][3].includes(k);
            return `<td>${m ? '<i class="on"></i><span class="vh">Start here</span>' : s ? '<i></i><span class="vh">Later</span>' : '<span class="vh">Not needed</span>'}</td>`;
          }).join("")}</tr>`,
        hd = (t) => `<tr class="gh"><th colspan="7" scope="colgroup">${t}</th></tr>`;
      return `<table class="mx"><caption><i class="on"></i> Start here <i style="margin-left:14px"></i> Consider later</caption><thead><tr><td></td>${CO.map((x) => `<th scope="col"><span>${x[1]}</span></th>`).join("")}</tr></thead><tbody>${hd("Pay off either way")}${A[0][2].split(" ").map(row).join("")}${hd("Bets")}${A[0][3].split(" ").map(row).join("")}</tbody></table>`;
    };
    const A = [
      ["All nine", "", "r1 r2 r3 r6", "r4 r5 r7 r8 r9"],
      [
        "Large marketplaces",
        'Your ads are the exposed part. About <a href="https://www.bain.com/insights/agentic-ai-in-retail-how-autonomous-shopping-redefining-customer-journey/">65% of retail media spending</a> in the US and Europe goes to ads on retailers\' own sites, which an agent has little reason to look at. What lasts is everything behind the promise: live stock, checkout, returns and stores.',
        "r1 r2 r3 r4 r5",
        "r6 r7 r9",
      ],
      [
        "Travel, health and specialists",
        "An agent doesn't know a room faces the river unless someone wrote it down. The hotel that fills in the details gets recommended. You're less exposed than the giants, because your stock or your network is hard to copy. One healthcare marketplace I interviewed doesn't hold its data back from agents. Its stores and medical expertise are what rivals can't easily copy.",
        "r1 r2 r3",
        "r6 r4 r5",
      ],
      [
        "Brands",
        "You can keep the sale and still lose the customer. The agent buys the running shoes, and the brand never learns who wears them. The risk isn't lost sales today. It's becoming an anonymous supplier behind someone else's assistant, with no way to reach your own customer again.",
        "r1 r6 r5",
        "r2 r3 r8",
      ],
      [
        "Payments and fintech",
        'You may hold the best position of all. You can see what the buyer allowed, the spending limit, the approval and the final charge together. <a href="https://www.digitalcommerce360.com/2025/05/06/visa-mastercard-ai-agentic-commerce/">Visa and Mastercard</a> have built agent payments with spending limits set by the buyer. American Express <a href="https://www.nasdaq.com/press-release/american-express-debuts-agentic-commerce-experiences-acetm-developer-kit-and">says it will protect</a> card members when a registered agent makes a mistake.',
        "r1 r5 r7",
        "r9",
      ],
      [
        "Small shops",
        "Being found gets easy, and coping gets hard. One missed order could teach an agent to stop choosing you.",
        "r6 r9",
        "r1 r2 r3 r5",
      ],
      [
        "Publishers and ad sellers",
        "You're the most exposed. An agent can answer with your reviews and leave you no click and no commission.",
        "r1 r8",
        "",
      ],
      [
        "New companies",
        "Small shops can't connect to every agent, promise stock or handle disputes on their own. Someone could build that layer for them.",
        "r1 r2 r3 r4 r9",
        "r6 r5 r7 r8",
      ],
    ];
    let co = 0;
    const one = (k, c) => {
      const [t, d, o, p, w] = M[k];
      return `<div${c ? ` class="${c}"` : ""}><h3>${t}</h3><p>${d}</p><small>${w ? `A bet on ${w}. ` : co ? "Pays off either way. " : ""}Owner: ${o}. Cost: ${p}.</small><small>I'd change my mind if ${X[k]}.</small></div>`;
    };
    const moves = () => {
      const [n, say, m, u] = A[co],
        all = !co,
        L = (x) => x.split(" ").filter(Boolean);
      $("pick").innerHTML = A.map((x, i) => `<button type="button" id="co${i}" aria-pressed="${i == co}">${x[0]}</button>`).join("");
      $("mv").innerHTML =
        `${all ? grid() : ""}${say ? `<p class="say">${say}</p>` : ""}<p class="mvh">${all ? "Pay off either way" : "Start with these"}</p><div class="mv">${L(
          m
        )
          .map((k) => one(k))
          .join("")}</div>${
          u
            ? `<p class="mvh">${all ? "Bets" : "Then consider"}</p><div class="mv">${L(u)
                .map((k) => one(k, "sup"))
                .join("")}</div>`
            : ""
        }`;
    };
    $("pick").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      co = +b.id.slice(2);
      moves();
      $("co" + co).focus({ preventScroll: true });
    });
    moves();
  }
  // Paying for AI: the tabs, the four fixes and the receipt.
  if ($("tabs")) {
    const A = (s, r = document) => [...r.querySelectorAll(s)];
    const tb = A("#tabs button"),
      show = (i, f) =>
        tb.forEach((b, j) => {
          const on = i == j;
          b.setAttribute("aria-selected", on);
          b.tabIndex = on ? 0 : -1;
          $(b.getAttribute("aria-controls")).hidden = !on;
          if (on && f) b.focus();
        });
    tb.forEach((b, i) => {
      b.addEventListener("click", () => show(i));
      b.addEventListener("keydown", (e) => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (d) {
          e.preventDefault();
          show((i + d + tb.length) % tb.length, 1);
        }
      });
    });
    show(1);
    const F = [
        [
          ["AI where they already work", "They settle for the built-in tool and stop looking for better ones"],
          ["Teams pick it up quickly, with little training", "Tools get chosen because they're handy, not because they're good"],
          ["Security and legal questions are answered up front", "It gets harder to switch later"],
          ["Data can stay under local rules", "A few platforms end up holding everyone's work"],
        ],
        [
          ["Better answers, and no running out mid-month", "They lean on AI and stop thinking"],
          ["Shared prompts that work keep the quality steady", "Everyone's work starts to look the same"],
          ["A lower cost per task, and no surprise bill", "Cheaper models quietly lower the quality"],
          ["Less computing goes to waste", "Cheaper AI means more of it gets used"],
        ],
        [
          ["They learn from colleagues they trust", "Pressure to use AI because everyone else does"],
          ["Good habits spread through people the team respects", "A champion chosen on hype pushes the wrong tool"],
          ["People take it up without a big change programme", "Decisions follow charm instead of value"],
          ["People learn AI skills earlier, even at school", "Teaching starts to look like selling"],
        ],
        [
          ["Credit for work nobody saw", "Feeling watched"],
          ["Evidence behind every approval", "People on AI-heavy projects get judged unfairly"],
          ["Spending is decided on evidence", "Time becomes the only number anyone reads"],
          ["Evidence replaces hype and fear", "Watching how people use AI becomes normal"],
        ],
      ],
      sb = A("#see button");
    sb.forEach((b) =>
      b.addEventListener("click", () => {
        sb.forEach((x) => x.setAttribute("aria-pressed", x == b));
        A("#fx article").forEach((a, i) => {
          const [g, k] = F[i][b.dataset.w];
          a.querySelector(".g").textContent = g;
          a.querySelector(".k").textContent = k;
        });
      })
    );
    const R = [
      ["Nothing. It was ready to send.", "3 days, against 6 last time", "Passed its first review", "3 days less, for €300"],
      [
        "Two market figures were out of date. The rest was fine.",
        "3 days with checking, against 6 last time",
        "Two figures corrected",
        "3 days less, for €300",
      ],
      ["A lot. I rewrote about half of it.", "5 days with the rewriting, against 6 last time", "About half rewritten", "1 day less, for €300"],
    ];
    const ab = A("#ans [data-a]"),
      ok = $("ok"),
      me = $("me");
    let tm = [];
    const stop = () => {
      tm.forEach(clearTimeout);
      tm = [];
      $("mic").classList.remove("on");
    };
    const base = () => {
      $("rt1").textContent = "3 days so far, against 6 last time";
      $("rq").textContent = "Waiting for your answer";
      $("tot").textContent = "One question left";
    };
    base();
    const fill = (i) => {
      ab.forEach((b) => b.setAttribute("aria-pressed", b.dataset.a == i));
      me.hidden = false;
      me.textContent = R[i][0];
      $("rt1").textContent = R[i][1];
      $("rq").textContent = R[i][2];
      $("tot").textContent = R[i][3];
      ok.disabled = false;
      ok.className = "ok";
      ok.textContent = "Manager: confirm";
      $("hint").textContent = "Now see it as the manager, and confirm it.";
    };
    ab.forEach((b) =>
      b.addEventListener("click", () => {
        stop();
        fill(+b.dataset.a);
      })
    );
    $("mic").addEventListener("click", () => {
      stop();
      base();
      ok.disabled = true;
      ok.className = "ok";
      ok.textContent = "Manager: confirm";
      ab.forEach((b) => b.setAttribute("aria-pressed", false));
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return fill(1);
      const w = R[1][0].split(" ");
      $("mic").classList.add("on");
      me.hidden = false;
      me.textContent = "Listening...";
      $("hint").textContent = "Playing an example answer.";
      w.forEach((_, i) => tm.push(setTimeout(() => (me.textContent = w.slice(0, i + 1).join(" ")), 900 + i * 170)));
      tm.push(
        setTimeout(
          () => {
            stop();
            fill(1);
          },
          1300 + w.length * 170
        )
      );
    });
    ok.addEventListener("click", () => {
      ok.disabled = true;
      ok.classList.add("done");
      ok.textContent = "Confirmed by the manager";
      $("hint").textContent = "Done. This is what the person paying would see next to the bill.";
    });
  }
  // Faster development: the four steps, the next buttons and the starting points.
  if ($("steps")) {
    const tb = [...document.querySelectorAll("#steps button")],
      show = (i, f) =>
        tb.forEach((b, j) => {
          const on = i == j;
          b.setAttribute("aria-selected", on);
          b.tabIndex = on ? 0 : -1;
          $(b.getAttribute("aria-controls")).hidden = !on;
          if (on && f) b.focus({ preventScroll: true });
        }),
      // Stage cards are tall, so bring the opened box into view when it's off screen.
      cards = $("steps").classList.contains("dvs"),
      reveal = (i) => {
        const p = $(tb[i].getAttribute("aria-controls")),
          y = p.getBoundingClientRect().top;
        if (y < 0 || y > innerHeight * 0.6) p.scrollIntoView();
      };
    tb.forEach((b, i) => {
      b.addEventListener("click", () => {
        show(i);
        if (cards) reveal(i);
      });
      b.addEventListener("keydown", (e) => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (d) {
          e.preventDefault();
          show((i + d + tb.length) % tb.length, 1);
        }
      });
    });
    document.querySelectorAll(".nx, .ws .n").forEach((b) =>
      b.addEventListener("click", () => {
        show(+b.dataset.to, 1);
        if (cards) return reveal(+b.dataset.to);
        const top = $("steps").getBoundingClientRect().top;
        if (top < 0 || top > innerHeight / 2) $("steps").scrollIntoView();
      })
    );
  }
  document.querySelectorAll("[data-art]").forEach((e) => (e.innerHTML = art[e.dataset.art]));
  // Heater groups: light up one group at a time.
  document.querySelectorAll(".groups").forEach((f) =>
    f.addEventListener("click", (e) => {
      const b = e.target.closest("[data-g]");
      if (!b) return;
      const on = (x) => x.dataset.g == b.dataset.g;
      f.querySelectorAll(".pick button").forEach((x) => x.setAttribute("aria-pressed", on(x)));
      f.querySelectorAll(".hull, .pts").forEach((x) => x.classList.toggle("on", on(x)));
      f.querySelectorAll(".say").forEach((x) => (x.hidden = !on(x)));
    })
  );
  const zd = document.createElement("dialog");
  zd.className = "zoom";
  zd.setAttribute("aria-label", "Larger picture");
  document.body.append(zd);
  zd.addEventListener("click", () => zd.close());
  document.querySelectorAll(".pic img").forEach((e) => {
    e.tabIndex = 0;
    e.setAttribute("role", "button");
    e.title = "Click to enlarge";
    const o = () => {
      zd.innerHTML = '<button type="button">Close</button>';
      const c = new Image();
      c.src = e.src;
      c.alt = e.alt;
      zd.append(c);
      zd.showModal();
    };
    e.addEventListener("click", o);
    e.addEventListener("keydown", (k) => {
      if (k.key == "Enter" || k.key == " ") {
        k.preventDefault();
        o();
      }
    });
  });
})();
