/* AidinSpace FDE Roadmap — content part 2 (Phases 5–7, playbook, FAQ) */
window.PHASES = window.PHASES || [];

window.PHASES.push(
{
  icon: "🤝", title: "Customer Craft", tag: "The 'forward' in FDE", color: "#34d399", weeks: "Weeks 33–36, then always", hours: "50–70 hrs",
  desc: "Technical skill gets you into the room. These skills are why customers ask for you by name. Practise them alongside every other phase: each project you build is also a chance to practise discovery, scoping and demos.",
  outcome: "You can walk into a vague customer request and walk out with an agreed problem, a scoped plan and a sponsor who trusts you.",
  steps: [
  {
    t: "Discovery", lvl: "Intermediate", hrs: 12,
    goal: "Find the real problem behind the request.",
    why: "Customers ask for solutions ('build us a dashboard'), but their real problem is usually something else ('we find out about stock-outs too late'). Discovery done well saves months of building the wrong thing. It's the most valuable hour of any engagement.",
    concepts: [
      ["Open questions", "'Walk me through the last time this happened' beats 'Do you need feature X?'"],
      ["The 5 whys", "Keep asking why until you reach a cost, a risk or a goal."],
      ["Workflow mapping", "Draw how work actually flows today, including the spreadsheets and workarounds."],
      ["Stakeholders", "The sponsor (pays), the users (use it), the blockers (IT, security, legal) and the champion (fights for you)."],
      ["Success metrics", "Agree on how success will be measured before building anything."]
    ],
    path: [
      "Learn a question framework and write 15 go-to discovery questions.",
      "Shadow a real workflow, even a friend's job, for an hour.",
      "Practise turning interview notes into a one-page problem statement.",
      "Define 2 to 3 measurable success metrics per problem."
    ],
    exercise: [
      "Interview someone about a frustrating process at their work for 30 minutes.",
      "Map the current workflow step by step, including the workarounds.",
      "Write a problem statement: who is affected, what it costs and why it matters now.",
      "Propose 3 success metrics and get the interviewee to agree they'd prove value."
    ],
    mistakes: [
      "Pitching solutions in the first meeting.",
      "Only talking to the executive and never to the people who do the work.",
      "Leaving without agreed success metrics."
    ],
    scenario: ["A retailer's VP asks for 'an AI forecasting dashboard'. The budget is approved and the team is eager to start building.", "In discovery with store managers, you learn the real pain is finding out about stock-outs two days late. A simple daily alert on 50 critical products, delivered in three weeks, solves 80% of the problem. The dashboard becomes phase two."],
    tools: ["Discovery question bank", "Miro / FigJam", "Interview note template", "Loom"],
    check: ["Can you restate the customer's problem better than they first described it?", "Have you met the end users, not just the sponsor?", "Are success metrics agreed in writing?"],
    project: ["Discovery pack", ["15-question discovery guide", "One filled-in workflow map", "One-page problem statement", "Agreed success metrics"]],
    iq: ["A customer insists on a specific solution you think is wrong. How do you handle it?", "Tell me about a time you found the real problem behind a request."]
  },
  {
    t: "Scoping & estimation", lvl: "Intermediate", hrs: 10,
    goal: "Turn wish lists into plans you can actually deliver.",
    why: "Unclear scope is the top reason customer projects fail or drag on forever. A crisp first release, with written acceptance criteria and an explicit 'not included' list, protects both you and the customer.",
    concepts: [
      ["MVP thinking", "The smallest release that proves value against the agreed success metric."],
      ["Acceptance criteria", "Specific, testable statements of done, agreed by both sides."],
      ["Estimating in ranges", "'2 to 4 weeks, depending on data access' is honest. A single number is a promise."],
      ["Out-of-scope list", "Written exclusions prevent the most painful later conversations."],
      ["Change requests", "New asks get sized and traded against existing scope, not quietly absorbed."]
    ],
    path: [
      "Take a big wish list and cut it into 3 releases.",
      "Write acceptance criteria for release 1.",
      "Estimate with ranges and list your assumptions and risks.",
      "Practise saying no by offering an alternative."
    ],
    exercise: [
      "Write a 20-item wish list for an imaginary client, or ask a friend for one.",
      "Pick the 5 items that deliver most of the value in 3 weeks.",
      "Write acceptance criteria and an out-of-scope list.",
      "Write the email that explains the plan to the sponsor."
    ],
    mistakes: [
      "Saying yes to everything to please the customer.",
      "Single-number estimates with hidden assumptions.",
      "No written definition of done."
    ],
    scenario: ["Midway through a project, the sponsor adds 'integrate with our second CRM too, it should be quick'.", "Respond the same day: the integration is 2 to 3 weeks of work, and it can either replace the reporting feature in this release or be scheduled for release 2. They choose release 2. Trust goes up because you were clear and quick, not defensive."],
    tools: ["Scope template", "Notion / Confluence", "Jira / Linear", "RACI chart"],
    check: ["Does every release have written acceptance criteria?", "Do your estimates list their assumptions?", "Can you decline a request while keeping the relationship strong?"],
    project: ["Scope document", ["Release plan (3 releases)", "Acceptance criteria", "Out-of-scope list", "Risks and assumptions"]],
    iq: ["The customer wants everything in 4 weeks, and you think it's 12. What do you do?", "How do you estimate work on a system you've never seen?"]
  },
  {
    t: "Demos & storytelling", lvl: "Intermediate", hrs: 10,
    goal: "Show value fast and make it memorable.",
    why: "A great demo can unlock budget, a renewal or a new department. A bad one, feature-dumping on fake data, can kill a project. Tell the customer's story with their own data.",
    concepts: [
      ["Story arc", "Pain, then the moment it's solved, then the impact in their numbers."],
      ["Customer data", "Demo on their real (or realistic) data whenever possible."],
      ["Less is more", "Show 3 moments that matter, not 30 features."],
      ["Backup plans", "A recorded fallback for when the live demo fails, which it will one day."],
      ["Async demos", "Short recorded walkthroughs for people who missed the meeting."]
    ],
    path: [
      "Script a 5-minute demo around one user's pain.",
      "Record it, watch it back and cut it to 3 minutes.",
      "Practise handling a 'what if it fails?' moment live.",
      "Turn a demo into a short social video too."
    ],
    exercise: [
      "Pick one of your projects (RAG, agent or pipeline).",
      "Write a 5-minute script: problem (1 minute), live demo (3 minutes), impact (1 minute).",
      "Record it and get feedback from a non-technical friend.",
      "Make a 60-second vertical cut for Reels or Shorts."
    ],
    mistakes: [
      "Starting with the architecture diagram.",
      "Demoing on 'Lorem ipsum' data.",
      "No backup when the Wi-Fi or API fails."
    ],
    scenario: ["You have 10 minutes with a hospital's COO, who has seen five AI vendors this month and is sceptical.", "Open with their own number: 'Your nurses spend 3 hours per shift on documentation.' Show one nurse's note being drafted in 20 seconds from their actual template, then show the time saved per month. The COO asks for a pilot on the spot."],
    tools: ["Loom", "OBS", "CapCut / DaVinci Resolve", "Slides", "Demo data generators"],
    check: ["Does your demo start with the user's pain?", "Can you deliver it in under 5 minutes?", "Do you have a recorded fallback?"],
    project: ["Demo reel", ["One 5-minute recorded demo", "One 60-second vertical cut", "A written demo script"]],
    iq: ["Your live demo crashes in front of the customer. What do you do?", "Demo something you've built to me as if I were a CFO."]
  },
  {
    t: "Written communication", lvl: "Intermediate", hrs: 8,
    goal: "Keep everyone aligned without extra meetings.",
    why: "FDEs often work across time zones with busy executives. Clear writing (status updates, decision records, escalations) is how you stay visible, prevent surprises and build a reputation for being in control.",
    concepts: [
      ["Bottom line up front", "Lead with the decision or the ask, then give detail."],
      ["Status updates", "Done, next, risks and decisions needed, every week, the same format."],
      ["Decision records", "What was decided, why, by whom and the alternatives considered."],
      ["Docs for non-engineers", "Explain what it does and how to use it, without jargon."],
      ["Escalation emails", "The facts, the impact, what you're doing and what you need from them."]
    ],
    path: [
      "Adopt one status-update template and use it weekly.",
      "Write decision records for your own projects.",
      "Rewrite a technical README for a non-technical reader.",
      "Practise writing an escalation email in under 150 words."
    ],
    exercise: [
      "Write a weekly update for an imaginary project in under 200 words.",
      "Write a decision record for choosing between two databases.",
      "Write an escalation: 'Data access is blocked and the launch is at risk.'",
      "Ask a friend to read each one and tell you the main point. Did they get it right?"
    ],
    mistakes: [
      "Burying the ask in paragraph four.",
      "Status updates that only list activity, not outcomes and risks.",
      "Escalating too late, after the deadline has already slipped."
    ],
    scenario: ["Data access has been promised 'next week' for three weeks, and the launch date is at risk.", "Send a short escalation to the sponsor: what's blocked, the impact on the launch date, what you've tried and the one decision you need from them by Thursday. Access arrives the next day, and the sponsor thanks you for being clear."],
    tools: ["Status template", "Decision record template", "Notion / Google Docs", "Slack"],
    check: ["Does every update put the ask in the first line?", "Do you write down important decisions?", "Have you escalated a risk early at least once?"],
    project: ["Communication templates", ["Weekly status template", "Decision record template", "Escalation email template", "One filled-in example of each"]],
    iq: ["How do you keep an executive informed without overwhelming them?", "Write me a two-line update on a project that's behind schedule."]
  },
  {
    t: "Stakeholder management", lvl: "Advanced", hrs: 10,
    goal: "Handle pressure, conflict and escalations calmly.",
    why: "Every engagement has competing interests: the sponsor wants speed, IT wants safety, users want simplicity. FDEs who navigate this calmly become trusted advisors. The ones who don't end up stuck in politics.",
    concepts: [
      ["Stakeholder map", "Plot influence against interest, and know who to inform, consult or involve."],
      ["Champions", "Find and empower someone inside the customer who will advocate for the project."],
      ["Expectation setting", "Under-promise, over-deliver, and say what you won't do."],
      ["Bad news early", "Surprises destroy trust faster than delays do."],
      ["De-escalation", "Acknowledge, take ownership, give facts, then a plan with a next update time."]
    ],
    path: [
      "Draw a stakeholder map for a past or imaginary project.",
      "Practise a de-escalation script out loud.",
      "Identify the potential champion in each project.",
      "Practise delivering bad news with a plan attached."
    ],
    exercise: [
      "Role-play with a friend: production is down and the customer is angry.",
      "Use the pattern acknowledge, take ownership, give facts, plan, next update time.",
      "Swap roles and see what reassured you.",
      "Write your personal incident communication checklist."
    ],
    mistakes: [
      "Getting defensive or blaming the customer's systems.",
      "Going silent during an incident.",
      "Only building relationships with executives."
    ],
    scenario: ["Your pipeline caused a wrong figure in a board report and the CFO is angry.", "Call within the hour: acknowledge the impact, explain the cause in one sentence, give the corrected figure and describe the check you've added so it can't happen again. Then follow up in writing. The CFO later becomes your strongest reference."],
    tools: ["Stakeholder map", "RACI chart", "Incident template", "1:1 notes"],
    check: ["Do you know who your champion is on each project?", "Can you stay calm and structured in a tense call?", "Do you share bad news early, with a plan?"],
    project: ["Stakeholder toolkit", ["Stakeholder map template", "Incident communication checklist", "De-escalation script"]],
    iq: ["Tell me about a time you handled an unhappy customer.", "The sponsor and IT disagree on your approach. How do you resolve it?"]
  }
  ]
},
{
  icon: "🛰️", title: "Field Deployment", tag: "Ship it for real", color: "#fb7185", weeks: "Weeks 37–42", hours: "80–100 hrs",
  desc: "Deliver inside the customer's environment, under their rules, then leave it in good hands. This is where everything comes together, and where your reputation is made.",
  outcome: "You can deploy securely into a restricted environment, keep it observable and hand it over so it runs without you.",
  steps: [
  {
    t: "Deploying into customer environments", lvl: "Advanced", hrs: 25,
    goal: "Ship under someone else's rules, safely.",
    why: "Customer environments come with change boards, maintenance windows, restricted networks and their own IT teams. A deployment that respects all of that, with a tested rollback, is what makes customers comfortable letting you back in.",
    concepts: [
      ["Infrastructure as code", "Terraform or Pulumi makes environments reproducible and reviewable."],
      ["Restricted networks", "No internet access, private registries, proxies and air-gapped installs."],
      ["Change management", "Change requests, approval boards and maintenance windows."],
      ["Deployment strategies", "Blue-green, canary and rolling deployments, and when each one fits."],
      ["Rollback plans", "Tested, timed and written down before every deployment."],
      ["Environment parity", "Dev, staging and production as similar as possible."]
    ],
    path: [
      "Write Terraform for your cloud deployment.",
      "Create separate staging and production environments.",
      "Practise a blue-green deployment.",
      "Time a full rollback and write the runbook."
    ],
    exercise: [
      "Deploy your app with Terraform to staging, then production.",
      "Ship a change using blue-green deployment.",
      "Break the release on purpose and roll back. Time it.",
      "Write a change request as if submitting it to a customer's change board."
    ],
    mistakes: [
      "Deploying without a tested rollback.",
      "Manual 'quick fixes' in production that aren't in code.",
      "Ignoring the customer's change windows."
    ],
    scenario: ["A utility company gives you a single 2-hour window on Sunday at 2 a.m. to deploy into their air-gapped network.", "Rehearse twice in staging, pre-load the container images into their private registry, bring a printed runbook with timings and agree go/no-go checkpoints in advance. Deployment completes in 50 minutes, and the rollback plan is never needed."],
    tools: ["Terraform / Pulumi", "Helm / Kubernetes (concepts)", "Private registries", "GitHub Actions / GitLab CI", "Ansible"],
    check: ["Is every environment defined in code?", "Have you tested and timed your rollback?", "Could you deploy with no internet access?"],
    project: ["Production-grade deployment", ["Terraform for staging and production", "Blue-green deployment", "Timed rollback", "Change-request template"]],
    iq: ["Walk me through deploying into a network with no internet access.", "A deployment fails halfway through a maintenance window. What do you do?"]
  },
  {
    t: "Security & compliance", lvl: "Advanced", hrs: 20,
    goal: "Pass enterprise security reviews the first time.",
    why: "Security review is often the longest part of an enterprise deal. FDEs who build securely from the start, and can answer questionnaires with evidence, can cut months off a project.",
    concepts: [
      ["Secrets management", "No secrets in code, images or logs. Use vaults with rotation."],
      ["Encryption", "TLS in transit, encryption at rest and key management."],
      ["PII & data residency", "Know where personal data is stored, processed and logged."],
      ["Compliance frameworks", "SOC 2, ISO 27001, GDPR and HIPAA: what each one generally expects."],
      ["Least privilege", "For users, services and you."],
      ["Security questionnaires", "Standard customer forms covering your controls."]
    ],
    path: [
      "Audit one of your projects for secrets, permissions and data flows.",
      "Draw a data-flow diagram showing where personal data goes.",
      "Fill in a sample security questionnaire honestly.",
      "Fix every gap you find."
    ],
    exercise: [
      "Scan your repos for leaked secrets.",
      "Draw a data-flow diagram for your RAG app.",
      "Answer 30 common security questions about it.",
      "Write a one-page security overview a customer could read."
    ],
    mistakes: [
      "Treating security as the security team's problem.",
      "Overclaiming controls you don't actually have.",
      "Not knowing where your logs are stored or what's in them."
    ],
    scenario: ["A healthcare client's security team sends a 120-question assessment, and the deal stalls.", "Because you documented data flows, encryption and access from day one, you answer most questions with evidence within a week and flag the 6 gaps honestly, with dates to fix them. The review passes on the first round."],
    tools: ["gitleaks / trufflehog", "Vaults & secret managers", "Data-flow diagrams", "Security questionnaire templates"],
    check: ["Can you draw where personal data flows in your system?", "Have you scanned for leaked secrets?", "Do you answer security questions honestly, including the gaps?"],
    project: ["Security pack", ["Data-flow diagram", "Security overview document", "Completed sample questionnaire", "Gap list with fixes"]],
    iq: ["How would you handle personal data in an AI system?", "A customer requires data to stay in their country. How does that change your design?"]
  },
  {
    t: "Observability & on-call", lvl: "Advanced", hrs: 18,
    goal: "Know it's broken before the customer does.",
    why: "The worst way to learn about a problem is from an angry customer email. Good logs, metrics and alerts let you fix issues quietly, often before anyone notices. That's how you build a reputation for reliability.",
    concepts: [
      ["Logs", "Structured (JSON) logs with request IDs, so you can follow one request across services."],
      ["Metrics", "Counts, rates and durations: requests, errors, latency and pipeline rows."],
      ["Traces", "The path of one request through every component."],
      ["Alerts", "On symptoms users feel (failed syncs, slow answers), not every CPU spike."],
      ["Dashboards", "One screen that answers 'Is everything OK?'"],
      ["Post-mortems", "Blameless write-ups: what happened, why and what changes."]
    ],
    path: [
      "Switch your app to structured logging.",
      "Add health checks and key metrics.",
      "Build one 'Is everything OK?' dashboard.",
      "Set up 2 to 3 meaningful alerts and test them."
    ],
    exercise: [
      "Add structured logs, a health check and metrics to your API and pipeline.",
      "Build a dashboard for requests, errors, latency and pipeline freshness.",
      "Create an alert for 'pipeline hasn't succeeded in 26 hours'.",
      "Break something, confirm the alert fires, then write a post-mortem."
    ],
    mistakes: [
      "Alerting on everything, so people ignore the alerts.",
      "Logs with no request IDs, which makes debugging impossible.",
      "Blame-filled post-mortems that make people hide problems."
    ],
    scenario: ["A customer's daily AI summary emails quietly stopped for 3 days, and nobody noticed until the CEO asked.", "Add a freshness alert (summary not sent by 9 a.m.), an error-rate alert on the model API and a weekly health email to the sponsor. The next model API outage is caught and fixed before 8 a.m., with no customer impact."],
    tools: ["OpenTelemetry", "Grafana / Prometheus", "Cloud monitoring", "Sentry", "PagerDuty / Opsgenie"],
    check: ["Would you know within an hour if your system broke?", "Can you trace one request end to end?", "Are your alerts few, meaningful and tested?"],
    project: ["Observability kit", ["Structured logging", "Health dashboard", "2–3 tested alerts", "Sample post-mortem"]],
    iq: ["What would you put on the one dashboard for a data pipeline?", "Walk me through your first 15 minutes when an alert fires at 3 a.m."]
  },
  {
    t: "Handover & enablement", lvl: "Advanced", hrs: 14,
    goal: "Make your work outlive your engagement.",
    why: "The best FDEs measure success by what keeps working after they leave. A strong handover, with runbooks, docs, training and clear ownership, turns a project into a lasting capability, and often into the next contract.",
    concepts: [
      ["Runbooks", "Step-by-step guides for common tasks and incidents."],
      ["Architecture docs", "What exists, why, and how the pieces connect."],
      ["Training", "Hands-on sessions for operators and users, recorded."],
      ["Ownership transfer", "Named owners for each component, with access handed over."],
      ["Product feedback", "Bring field learnings back to your own product team: the FDE feedback loop."]
    ],
    path: [
      "Write runbooks as you build, not at the end.",
      "Record short walkthrough videos for each component.",
      "Run a training session with someone unfamiliar with the project.",
      "Write a 'lessons for the product team' memo."
    ],
    exercise: [
      "Write a handover pack for one project: architecture, runbooks, access list and FAQ.",
      "Ask a friend to perform 3 tasks using only your docs.",
      "Fix everything they got stuck on.",
      "Write 5 product improvement suggestions from what you learned."
    ],
    mistakes: [
      "Writing all the documentation in the last two days.",
      "Leaving with access and knowledge only in your head.",
      "Not feeding learnings back to your product team."
    ],
    scenario: ["Your 4-month engagement ends Friday, and the customer's team has never operated the system alone.", "Because you wrote runbooks throughout, run two 'you drive, I watch' sessions in the final weeks and record a 10-minute video for each workflow. One month later, they've handled two incidents without calling you, and they sign a second project."],
    tools: ["Runbook templates", "Loom", "Notion / Confluence", "Architecture diagrams"],
    check: ["Could someone run your system without calling you?", "Does every component have a named owner?", "Have you sent field learnings back to your product team?"],
    project: ["Handover pack", ["Architecture doc", "5+ runbooks", "Recorded walkthroughs", "Ownership and access list", "Product feedback memo"]],
    iq: ["How do you ensure a customer can operate what you built after you leave?", "What do you bring back to the product team from the field?"]
  }
  ]
},
{
  icon: "🎯", title: "Career Launch", tag: "Get hired, start strong", color: "#60a5fa", weeks: "Weeks 43–48", hours: "60–90 hrs",
  desc: "Prove you can do the job before anyone hires you. Package everything you've built into a story that hiring managers instantly understand, then start the role with momentum.",
  outcome: "You have a capstone, a portfolio of case studies, a targeted resume and the interview stories to land an FDE role.",
  steps: [
  {
    t: "Capstone engagement", lvl: "Advanced", hrs: 40,
    goal: "Run one complete, end-to-end customer engagement.",
    why: "Nothing proves FDE ability like a real engagement: a real organization, a real problem and a measured result. Even a small volunteer project for a nonprofit or local business beats any number of tutorials.",
    concepts: [
      ["Real customer", "A nonprofit, school, small business or community group with a real problem."],
      ["Full lifecycle", "Discovery, scope, build, measure, deploy and hand over."],
      ["Measured impact", "Hours saved, errors reduced, accuracy reached."],
      ["Documentation", "Everything a hiring manager needs to see that you did the whole job."]
    ],
    path: [
      "Find an organization with a data or workflow problem. Ask around or volunteer.",
      "Run discovery and agree on success metrics.",
      "Build an integration plus an AI feature, with evals and monitoring.",
      "Hand it over and measure impact after 2 to 4 weeks."
    ],
    exercise: [
      "Offer a free 4-week project to a local nonprofit or small business.",
      "Deliver a discovery doc, a scope, a working system, an eval report and a handover pack.",
      "Measure the agreed metric before and after.",
      "Ask for a short testimonial."
    ],
    mistakes: [
      "Choosing an imaginary problem.",
      "Over-scoping, so you never finish.",
      "Not measuring the impact."
    ],
    scenario: ["A food bank's volunteers spend 6 hours a week matching donation spreadsheets to pickup schedules.", "Build a small pipeline and a RAG-style assistant that answers 'what's arriving tomorrow and where?' Volunteer time drops to under 1 hour a week. That one-line result is the headline of your resume."],
    tools: ["Everything from phases 1–6"],
    check: ["Did a real organization use what you built?", "Can you state the impact as a number?", "Is every engagement artifact documented?"],
    project: ["Capstone case study", ["Discovery and scope docs", "Working deployed system", "Eval and impact numbers", "Handover pack", "Testimonial"]],
    iq: ["Walk me through your capstone from first meeting to handover.", "What would you do differently next time?"]
  },
  {
    t: "Portfolio & case studies", lvl: "Intermediate", hrs: 15,
    goal: "Show results, not just code.",
    why: "Hiring managers spend about a minute on a portfolio. Case studies built as problem, approach and measured result, with a short video, show them exactly how you think in front of a customer.",
    concepts: [
      ["Case study format", "Problem, constraints, approach, result (a number) and lessons."],
      ["Visuals", "Architecture diagrams, before-and-after screenshots and demo GIFs."],
      ["Pinned repos", "Your 3 best projects with excellent READMEs."],
      ["Content as portfolio", "Every project can become a post, a Reel or a video explainer."]
    ],
    path: [
      "Pick your 3 strongest projects.",
      "Write a one-page case study for each.",
      "Record a 2-minute walkthrough video for each.",
      "Build a simple portfolio page that links everything."
    ],
    exercise: [
      "Write case studies for your capstone and 2 other projects.",
      "Add diagrams and a demo video to each.",
      "Share one as a social post and gather feedback.",
      "Ask an engineer friend to review them in 60 seconds: what stood out?"
    ],
    mistakes: [
      "Listing technologies instead of outcomes.",
      "READMEs with no screenshots and no 'how to run'.",
      "20 tutorial projects instead of 3 real ones."
    ],
    scenario: ["A hiring manager has 40 applications and 30 minutes.", "Yours opens with: 'Cut a food bank's scheduling work from 6 hours to under 1 hour a week. Pipeline, RAG assistant, 91% eval accuracy, 2-minute video.' You get the interview."],
    tools: ["GitHub Pages", "Loom", "Excalidraw", "Canva", "Notion"],
    check: ["Does each case study lead with a measured result?", "Can someone understand each project in 60 seconds?", "Are your top 3 repos pinned with great READMEs?"],
    project: ["Portfolio site", ["3 case studies", "Demo videos", "Diagrams", "Links to repos"]],
    iq: ["Which project are you proudest of, and why?", "What trade-offs did you make in your capstone?"]
  },
  {
    t: "Resume & LinkedIn", lvl: "Beginner", hrs: 8,
    goal: "Get past the first filter and get noticed.",
    why: "FDE roles attract both engineers and consultants. Your resume needs to show both halves: hands-on building and customer impact, in a format that scans in seconds.",
    concepts: [
      ["Impact bullets", "Did X, which achieved Y, measured by Z."],
      ["FDE keywords", "Customer-facing, integration, deployment, stakeholder, AI or LLM, production."],
      ["Links", "Portfolio, GitHub and demo videos."],
      ["LinkedIn", "A headline, an about section and featured projects that tell the same story."],
      ["Referrals", "Warm introductions convert much better than cold applications."]
    ],
    path: [
      "Rewrite every bullet in impact format.",
      "Add a short 'customer-facing work' highlight, even from internal roles.",
      "Align your LinkedIn headline and featured section.",
      "Reach out to 10 people in FDE or solutions roles for advice."
    ],
    exercise: [
      "Rewrite your resume to 1 page, or 2 for senior roles.",
      "Turn 5 task bullets into impact bullets with numbers.",
      "Update your LinkedIn headline to target the FDE role.",
      "Ask 3 people to review it in 30 seconds and tell you what they remember."
    ],
    mistakes: [
      "Task lists ('responsible for…') instead of outcomes.",
      "No links to real work.",
      "Hiding customer-facing experience because it 'isn't engineering'."
    ],
    scenario: ["You have 10 years of engineering experience but no 'FDE' job title.", "Reframe your experience around customer impact: 'Partnered with the operations team to automate X, saving Y hours a month.' Add the capstone and portfolio links. Recruiters now see an FDE profile."],
    tools: ["Resume template", "LinkedIn", "Grammar checkers", "Job description analysis"],
    check: ["Does every bullet show impact?", "Is customer-facing work visible?", "Do your resume, LinkedIn and portfolio tell one story?"],
    project: ["FDE-targeted resume & LinkedIn", ["Impact-format resume", "Updated LinkedIn", "Portfolio links", "10 networking messages sent"]],
    iq: ["Tell me about yourself in 90 seconds.", "Why FDE instead of a regular software engineering role?"]
  },
  {
    t: "FDE interview prep", lvl: "Advanced", hrs: 20,
    goal: "Pass both the coding rounds and the customer rounds.",
    why: "FDE interviews typically test practical coding, problem decomposition and customer judgment. The scenario rounds often decide the outcome: interviewers want to see you ask good questions under ambiguity.",
    concepts: [
      ["Practical coding", "Data manipulation, API integration and debugging, usually more practical than puzzle-based."],
      ["Decomposition", "Breaking a vague problem into clear, sequenced steps."],
      ["Customer scenarios", "Role-plays: an angry customer, unclear requirements, a security pushback."],
      ["Integration system design", "Designing data flows between messy real systems."],
      ["STAR stories", "Situation, task, action, result: 8 prepared stories cover most behavioural questions."]
    ],
    path: [
      "Practise 20 practical coding problems (data and API focused).",
      "Prepare 8 STAR stories from your career and projects.",
      "Do 3 customer role-plays with a friend.",
      "Do 2 mock system-design sessions on integration problems."
    ],
    exercise: [
      "Run 5 mock interviews: 2 coding, 2 customer scenarios, 1 system design.",
      "Record yourself and review: did you ask clarifying questions first?",
      "Refine your STAR stories to under 2 minutes each.",
      "Prepare 5 smart questions to ask the interviewer."
    ],
    mistakes: [
      "Jumping into solving before asking clarifying questions.",
      "Rambling stories with no clear result.",
      "Treating the customer scenario as less important than coding."
    ],
    scenario: ["Interviewer: 'A customer says the AI gives wrong answers and wants to cancel tomorrow. Go.'", "Strong answer: ask which answers and how many, check whether it's retrieval, data or prompt, propose a quick eval on their examples, set an update time for tomorrow morning, and say how you'd rebuild trust. You're showing structure, calm and ownership."],
    tools: ["Mock interview partners", "STAR story template", "LeetCode (practical sets)", "System design notes"],
    check: ["Do you ask 2 to 3 clarifying questions before solving?", "Are your 8 STAR stories ready and timed?", "Have you done at least 5 mock interviews?"],
    project: ["Interview kit", ["8 STAR stories", "20 solved practical problems", "3 role-play recordings with notes", "Questions to ask interviewers"]],
    iq: ["A customer's data is wrong in production. Walk me through your first hour.", "Design an integration between a legacy ERP and a modern AI assistant."]
  },
  {
    t: "Your first 90 days", lvl: "Intermediate", hrs: 6,
    goal: "Start the role with momentum and trust.",
    why: "Your first 90 days shape your reputation for years. Learn deeply, deliver one small win fast and build relationships both inside your company and with customers.",
    concepts: [
      ["30-60-90 plan", "Learn (30 days), contribute (60 days), own (90 days)."],
      ["Product depth", "Know your own product better than any customer."],
      ["Shadowing", "Learn from senior FDEs' customer calls and deployments."],
      ["Early win", "One small, visible customer improvement in the first month."],
      ["Learning log", "Write down every field lesson, so it becomes your playbook."]
    ],
    path: [
      "Write a 30-60-90 day plan before day one.",
      "Shadow at least 5 customer calls in month one.",
      "Ship one small customer-facing fix or improvement.",
      "Share your plan and progress with your manager every 2 weeks."
    ],
    exercise: [
      "Write a 30-60-90 plan for a target FDE role.",
      "List 10 people you'd want to meet in your first month and why.",
      "Plan what your first small win could be.",
      "Start a learning log template."
    ],
    mistakes: [
      "Trying to redesign everything in month one.",
      "Not learning the product deeply.",
      "Working alone instead of building relationships."
    ],
    scenario: ["You join an AI company as an FDE, and in week two you're added to a struggling customer account.", "Spend week two listening: read every ticket, shadow calls and map the stakeholders. Fix the customer's most annoying small issue, a slow export, by week three. The relationship warms up, and you're trusted with the bigger project."],
    tools: ["30-60-90 template", "Learning log", "1:1 notes"],
    check: ["Do you have a written 30-60-90 plan?", "Have you planned your first small win?", "Do you know the 10 people you need to meet?"],
    project: ["30-60-90 plan", ["Learn, contribute and own goals", "Stakeholder list", "First-win idea", "Learning log template"]],
    iq: ["What would you do in your first 30 days here?", "How do you learn a complex product quickly?"]
  }
  ]
}
);

window.PLAYBOOK = [
  ["🔥", "The customer says 'the AI is wrong'", "Ask for 5 to 10 specific examples. Check retrieval first, then the data, then the prompt. Run a quick eval and share the numbers with a fix date."],
  ["🔒", "Security blocks the launch", "Ask for the specific concerns in writing. Answer with evidence (data-flow diagram, logs, tests) and be honest about gaps, with dates to fix them."],
  ["⏳", "Data access is stuck for weeks", "Escalate early with a clear impact statement. Meanwhile, build against a realistic sample or a read-only replica."],
  ["📈", "Scope keeps growing", "Size each new ask the same day. Offer a trade-off: swap it in or schedule it for the next release, in writing."],
  ["💥", "Production broke in front of the client", "Acknowledge, take ownership, give the facts and a plan, and set a time for the next update. Fix, then write a blameless post-mortem."],
  ["🧩", "A legacy system with no API", "Never ask them to change it. Use file drops, read replicas or exports, and wrap them in a clean adapter."],
  ["🤷", "Nobody knows what success looks like", "Stop building. Run a 1-hour discovery session and agree on 2 to 3 measurable success metrics in writing."],
  ["🎯", "The sponsor goes quiet", "Send a short, results-first update with one clear decision needed. Find a second champion on the team."]
];

window.FAQ = [
  ["Do I need a computer science degree?", "No. FDE roles value proven ability to build and deliver for customers. A strong portfolio, a real capstone and clear case studies matter more than credentials for many teams."],
  ["How long does this roadmap take?", "About 12 months at 10 to 15 hours a week is a realistic guide. Experienced engineers can move through phases 1 and 2 much faster and spend more time on AI, customer craft and field deployment."],
  ["Is an FDE the same as a solutions engineer?", "They overlap, but FDEs usually write and ship much more production code inside the customer's environment, while solutions engineers often focus more on pre-sales demos and technical selling."],
  ["Which cloud and language should I pick?", "Python plus one major cloud (AWS, GCP or Azure) covers most roles. Depth in one beats shallow knowledge of all three."],
  ["Do I need to know machine learning maths?", "For most FDE roles, no. You need to build reliable applications on top of models (RAG, agents, evals and guardrails) rather than train models from scratch."],
  ["How do I get customer experience without a customer?", "Volunteer for a nonprofit or small business, help internal teams at your current job, or run your capstone for a real organization. All of it counts."]
];
