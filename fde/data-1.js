/* AidinSpace FDE Roadmap — content part 1 (Phases 1–4) */
window.PHASES = window.PHASES || [];

window.PHASES.push(
{
  icon: "🧱", title: "Foundations", tag: "Build the toolkit", color: "#22d3ee", weeks: "Weeks 1–8", hours: "100–130 hrs",
  desc: "You'll use these tools every day as an FDE, usually under pressure and on someone else's machine. Fluency matters more than breadth here: go deep on a few things rather than skimming many.",
  outcome: "You can open an unfamiliar dataset or API, pull the answer out of it and hand over a clean script someone else can run.",
  steps: [
  {
    t: "Python fluency", lvl: "Beginner", hrs: 35,
    goal: "Write clean, readable scripts that move and reshape data.",
    why: "Python is the glue language of customer work: one-off migrations, data fixes, API integrations and AI prototypes. The FDEs customers trust most write throwaway code that is still readable, because the customer's team always ends up inheriting it.",
    concepts: [
      ["Data structures", "Lists, dicts, sets and tuples, and when each is the right choice. Most data work is reshaping lists of dicts."],
      ["Functions & modules", "Small functions with clear names, grouped into modules. Aim for one job per function."],
      ["Files & formats", "Reading and writing CSV, JSON and Excel, and handling encodings like UTF-8 vs Latin-1, which break more customer files than anything else."],
      ["Error handling", "try/except around the parts that touch the outside world (files, networks), with error messages a human can act on."],
      ["Virtual environments", "venv or uv per project, with pinned dependencies, so 'works on my machine' stops being an excuse."],
      ["Type hints & readability", "Type hints plus a formatter (ruff or black) make your code reviewable by strangers."]
    ],
    path: [
      "Work through the core language: variables, loops, functions, dicts and lists (week 1–2).",
      "Learn file I/O with the csv and json modules, then pandas for tabular data (week 2–3).",
      "Practise writing command-line tools with argparse or typer (week 3).",
      "Add logging, error handling and type hints to everything you write (week 4)."
    ],
    exercise: [
      "Download any messy public CSV, or create one with mixed date formats, blank rows and duplicate records.",
      "Write a script that standardises the dates, removes the duplicates and drops the empty rows.",
      "Output a clean CSV plus a summary: rows in, rows out, and what was fixed.",
      "Add command-line arguments for the input and output paths, and a --dry-run flag."
    ],
    mistakes: [
      "Writing one 300-line script with no functions. Nobody can debug it later, including you.",
      "Silently swallowing errors with a bare except, so the data is wrong and nobody knows.",
      "Hard-coding file paths and passwords instead of using arguments and environment variables."
    ],
    scenario: ["A retail client's monthly export arrives with dates in three formats, depending on which store system produced each row. Their reports have been wrong for months.", "Write a parser that tries each known format and logs any row that matches none of them. Hand the client a summary showing how many rows came from each format, so they can fix the source systems."],
    tools: ["Python 3.12+", "pandas", "uv / venv", "ruff", "typer", "VS Code"],
    check: ["Can you write a 100-line script from scratch without copying?", "Can someone else run your script from the README alone?", "Do your error messages tell the user what to do next?"],
    project: ["CSV Doctor: a data-cleaning CLI", ["Handles at least 3 date formats", "Removes duplicates and reports how many", "Has --dry-run and --output flags", "README with an example before and after"]],
    iq: ["How would you process a 20 GB CSV on a laptop with 8 GB of RAM?", "Walk me through how you'd debug a script that works locally but fails on the customer's server."]
  },
  {
    t: "SQL & databases", lvl: "Beginner", hrs: 25,
    goal: "Answer real business questions directly from data.",
    why: "Almost every customer's truth lives in a database. When you can answer a manager's question in five minutes with one query, you earn trust on day one. SQL is also the most reusable skill on this roadmap: it hasn't changed much in decades.",
    concepts: [
      ["SELECT, WHERE, ORDER BY", "The basics: pick columns, filter rows, sort results."],
      ["JOINs", "Inner joins keep only rows that match on both sides. Left joins keep everything from the left table. Most reporting bugs are join bugs."],
      ["GROUP BY & aggregates", "COUNT, SUM and AVG per group, with HAVING to filter the groups."],
      ["CTEs", "WITH clauses break a complicated query into readable named steps."],
      ["Window functions", "ROW_NUMBER, RANK, LAG and running totals let you compare a row with its neighbours without self-joins."],
      ["Indexes & query plans", "Why a query takes 30 seconds, and how EXPLAIN shows you."]
    ],
    path: [
      "Install PostgreSQL locally or use a free hosted instance.",
      "Load a public dataset, for example an e-commerce or taxi trips dataset.",
      "Write 30 queries, from simple filters up to window functions.",
      "Read EXPLAIN output for your slowest query, add an index and measure the difference."
    ],
    exercise: [
      "Load a sample sales database with customers, orders and products.",
      "Answer: top 10 customers by revenue, monthly revenue trend, and products never ordered.",
      "Find customers whose spending dropped more than 50% quarter over quarter (window functions).",
      "Write up each answer in one sentence, the way you'd tell a manager."
    ],
    mistakes: [
      "Using an INNER JOIN where a LEFT JOIN was needed, which silently drops customers with no orders.",
      "Running heavy queries on the customer's production database during business hours.",
      "SELECT * on wide tables in production code."
    ],
    scenario: ["A logistics client's VP asks: 'Which routes lost money last quarter?' Their BI team says the report would take two weeks.", "Join shipments, costs and invoices in a CTE, group by route and compare revenue with cost. Deliver the answer the same afternoon with the query attached, so their team can reuse it."],
    tools: ["PostgreSQL", "DBeaver / psql", "DuckDB", "BigQuery / Snowflake (concepts)"],
    check: ["Can you write a query with two JOINs and a GROUP BY from memory?", "Can you explain the difference between WHERE and HAVING?", "Can you turn a plain-English question into a correct query in under 10 minutes?"],
    project: ["Business Questions Pack", ["10 queries answering real business questions", "At least 2 use window functions", "A findings summary written for a non-technical reader"]],
    iq: ["Find the second-highest salary in each department.", "A dashboard number doesn't match finance's spreadsheet. How do you investigate?"]
  },
  {
    t: "Git & GitHub workflow", lvl: "Beginner", hrs: 12,
    goal: "Collaborate safely on shared code.",
    why: "Every change you ship at a customer site needs history, review and an undo button. Clean Git habits also signal professionalism to the customer's engineers, who often review your work.",
    concepts: [
      ["Commits", "Small, focused snapshots with messages that explain why, not just what."],
      ["Branches", "One branch per feature or fix, so main always works."],
      ["Pull requests", "The review conversation: a description, screenshots and a test plan."],
      ["Merge conflicts", "When two changes touch the same lines. Resolve them calmly, then test."],
      ["Reverting", "git revert gives you a safe undo in shared history. Never force-push to shared branches."]
    ],
    path: [
      "Learn the daily loop: status, add, commit, push, pull.",
      "Practise branching and opening pull requests on your own repos.",
      "Create a merge conflict on purpose and resolve it.",
      "Contribute one small fix to an open-source project."
    ],
    exercise: [
      "Create a repo with a README and a small script.",
      "Make 3 feature branches that each change the script, and open a PR for each.",
      "Merge two of them, then resolve the conflict in the third.",
      "Write PR descriptions with a summary, the change and how to test it."
    ],
    mistakes: [
      "Committing secrets such as API keys. Assume anything pushed is public forever.",
      "Giant 'final version' commits that mix ten unrelated changes.",
      "Force-pushing over a teammate's work."
    ],
    scenario: ["A customer's security team asks exactly what changed in their system during your 3-week engagement.", "Because every change went through a small, well-described PR, you export the PR list as an audit trail in 10 minutes instead of reconstructing it from memory."],
    tools: ["Git", "GitHub", "GitHub CLI", ".gitignore templates"],
    check: ["Do all your projects have a README a stranger can follow?", "Can you resolve a merge conflict without panicking?", "Have you set up .gitignore so secrets and data files never get committed?"],
    project: ["Polished GitHub profile", ["3 pinned repos with clear READMEs", "Meaningful commit history", "At least one merged PR to someone else's repo"]],
    iq: ["You pushed an API key to a public repo. What do you do, in order?", "How do you keep a long-running feature branch up to date?"]
  },
  {
    t: "Linux & the command line", lvl: "Beginner", hrs: 18,
    goal: "Work confidently on servers with no graphical interface.",
    why: "Customer servers rarely have a desktop, and locked-down environments may not let you install your favourite tools. The FDE who can find the problem with grep and tail at 2 a.m. is the one customers call back.",
    concepts: [
      ["Filesystem & permissions", "Paths, ownership, chmod and chown. 'Permission denied' is half of all deployment errors."],
      ["Pipes & text tools", "grep, awk, sed, sort, uniq and wc chained together answer most questions about logs."],
      ["Processes & services", "ps, top, kill and systemctl: what's running, what's stuck and how to restart it safely."],
      ["SSH", "Keys instead of passwords, ~/.ssh/config, port forwarding and jump hosts."],
      ["Environment variables", "How configuration and secrets reach your app."],
      ["Cron", "Scheduling jobs and capturing their output so failures aren't silent."]
    ],
    path: [
      "Use the terminal for everything for two weeks, without a file manager.",
      "Set up a free cloud VM and SSH into it with keys.",
      "Learn to read logs with tail -f, grep and less.",
      "Schedule a script with cron and send its output to a log file."
    ],
    exercise: [
      "On a Linux VM, schedule a script with cron that runs every 5 minutes and writes to a log.",
      "Break it on purpose: a wrong path, then a missing permission.",
      "Find each failure using only the logs and command-line tools.",
      "Write a 5-line runbook: 'If the job stops, check X, then Y.'"
    ],
    mistakes: [
      "Running everything as root because it's easier.",
      "Editing production config files without backing them up first.",
      "Cron jobs with no logging, so they fail silently for weeks."
    ],
    scenario: ["A manufacturing client's nightly sync stopped three days ago and nobody noticed. There is no monitoring and no documentation.", "SSH in, check crontab -l, then the job's log. grep for errors shows an expired password. Rotate it, rerun the backfill and add a failure alert, then add both fixes to the handover runbook."],
    tools: ["bash / zsh", "ssh", "grep / awk / sed", "tmux", "htop", "journalctl"],
    check: ["Can you find the 10 most common errors in a log file with one pipeline?", "Can you set up SSH key login from scratch?", "Do you know how to check what's using a port or the disk?"],
    project: ["Backup & rotate script", ["Backs up a folder to a dated archive", "Deletes archives older than N days", "Logs success and failure", "Scheduled with cron and documented"]],
    iq: ["A server's disk is 100% full. Walk me through your first 5 minutes.", "How do you find which process is listening on port 8080?"]
  },
  {
    t: "HTTP, REST & APIs", lvl: "Beginner", hrs: 20,
    goal: "Integrate with any web system quickly and safely.",
    why: "Most FDE integration work comes down to talking to someone else's API: their CRM, their ERP, a vendor service. Reading unfamiliar API docs and having working code by the afternoon is a core FDE skill.",
    concepts: [
      ["HTTP basics", "Methods (GET, POST, PUT, PATCH, DELETE), status codes (2xx, 4xx, 5xx) and headers."],
      ["REST design", "Resources, nouns in URLs, and a consistent error format."],
      ["Authentication", "API keys, bearer tokens and basic auth, and where each one belongs (headers, never URLs)."],
      ["Pagination", "Cursor vs. offset pagination, and how to fetch every page reliably."],
      ["Rate limits & retries", "429 responses, Retry-After headers and exponential backoff."],
      ["Idempotency", "Making a request safe to send twice, which is critical for payments and orders."]
    ],
    path: [
      "Explore 3 public APIs with curl and Postman.",
      "Write a Python client with the requests or httpx library.",
      "Add pagination, retries with backoff and structured logging.",
      "Read one large API's docs end to end (for example Stripe's or GitHub's)."
    ],
    exercise: [
      "Pick a public API with pagination.",
      "Fetch every page of results and save them to a database.",
      "Simulate rate limiting and handle it with exponential backoff.",
      "Make the job resumable, so it continues from where it stopped after a crash."
    ],
    mistakes: [
      "Putting API keys in URLs, where they end up in logs.",
      "Retrying forever with no backoff, and getting the customer's account blocked.",
      "Assuming the API always returns what the docs say. Validate the responses."
    ],
    scenario: ["A healthcare client needs patient appointment data from a vendor API that allows only 100 requests per minute, and they have 2 million records.", "Build a resumable fetcher that respects the limit, checkpoints progress and runs overnight. Share the time estimate up front so expectations are set before you start."],
    tools: ["curl", "Postman / Bruno", "httpx / requests", "jq", "OpenAPI specs"],
    check: ["Can you integrate an API you've never seen using only its docs?", "Does your client handle 429 and 500 errors gracefully?", "Can you explain idempotency to a non-engineer?"],
    project: ["Resilient API client", ["Pagination, retries and backoff", "Resumes after a crash", "Logs request counts and timings", "Reusable as a small library"]],
    iq: ["Design a sync that pulls 1 million records from a rate-limited API.", "What's the difference between PUT and PATCH, and when does it matter?"]
  }
  ]
},
{
  icon: "⚙️", title: "Software Engineering", tag: "Build things that last", color: "#a78bfa", weeks: "Weeks 9–16", hours: "110–140 hrs",
  desc: "Move from scripts to services that other people depend on. Customers judge you by whether your work still runs a month after you leave.",
  outcome: "You can design, test, containerise and deploy a small production service into a cloud account.",
  steps: [
  {
    t: "Build a backend service", lvl: "Intermediate", hrs: 30,
    goal: "Ship an API that real users and systems can depend on.",
    why: "FDEs often stand up the service in the middle: the API that connects a customer's systems to your platform, or an internal tool their staff use daily. It has to handle bad input, report errors clearly and be easy to extend.",
    concepts: [
      ["Web framework", "FastAPI (Python) or Express/Fastify (Node). Pick one and learn it deeply."],
      ["Request validation", "Reject bad input at the door with schemas (Pydantic or Zod)."],
      ["Error handling", "Consistent error responses with helpful messages and correct status codes."],
      ["Configuration", "Twelve-factor style: everything that changes between environments comes from environment variables."],
      ["Background jobs", "Long tasks move out of the request into a queue or worker."],
      ["API docs", "OpenAPI documentation generated automatically from your code."]
    ],
    path: [
      "Build a 'hello world' API, then add one resource with full create, read, update and delete.",
      "Add validation, error handling and pagination.",
      "Add authentication (API keys first, then JWT).",
      "Move a slow task into a background worker."
    ],
    exercise: [
      "Build an inventory API with products, stock levels and suppliers.",
      "Validate every input and return clear errors for bad requests.",
      "Add a 'low stock report' endpoint that runs as a background job.",
      "Publish the auto-generated API docs."
    ],
    mistakes: [
      "Returning 200 OK with an error message in the body.",
      "Leaking stack traces and internal details in error responses.",
      "Mixing business logic into route handlers, which makes it untestable."
    ],
    scenario: ["An insurance client's claims team copies data between three systems by hand, about 4 hours a day per person.", "Build a small API service that receives claims from their intake form, validates them and pushes them to both downstream systems. Manual entry drops to zero, and the validation catches errors humans used to miss."],
    tools: ["FastAPI", "Pydantic", "Uvicorn", "Celery / RQ / BullMQ", "Express / Fastify"],
    check: ["Does your API reject bad input with a helpful message?", "Can a new developer use your API from the docs alone?", "Are your route handlers thin, with the logic in testable functions?"],
    project: ["Inventory API", ["Full create/read/update/delete with validation", "Pagination and filtering", "API key auth", "Background job for reports", "Published OpenAPI docs"]],
    iq: ["Design an API for booking appointments. What are the edge cases?", "How do you version an API without breaking existing clients?"]
  },
  {
    t: "Data modeling & migrations", lvl: "Intermediate", hrs: 18,
    goal: "Design schemas that stay correct as requirements change.",
    why: "A bad schema causes years of pain: wrong reports, slow queries and risky changes. Good FDEs ask how the customer will report on the data before designing the tables.",
    concepts: [
      ["Entities & relationships", "One-to-many, many-to-many and join tables."],
      ["Keys", "Primary keys, foreign keys and natural vs. surrogate keys."],
      ["Normalization", "Remove duplication for correctness. Denormalize deliberately for reporting speed."],
      ["Migrations", "Versioned, reversible schema changes, never edited by hand in production."],
      ["Audit columns", "created_at, updated_at, created_by and soft deletes for traceability."]
    ],
    path: [
      "Draw an ER diagram before writing any table.",
      "Implement it with an ORM (SQLAlchemy or Prisma).",
      "Practise migrations: add a column, rename one, backfill data.",
      "Design one reporting table for a dashboard."
    ],
    exercise: [
      "Model a clinic: patients, doctors, appointments and treatments.",
      "Write the first migration and seed realistic data.",
      "Add 'appointment status history' with a migration, without losing data.",
      "Write the query for 'no-show rate per doctor per month'."
    ],
    mistakes: [
      "Storing comma-separated lists in a single column.",
      "Using free-text fields for things that should be fixed choices (status, country).",
      "Changing production schemas by hand without a migration."
    ],
    scenario: ["A school network's attendance system stores the class name as free text, so 'Grade 5A', '5-A' and '5a' all count as different classes and reports are a mess.", "Introduce a classes table and a migration that maps known variants to proper IDs. Flag the unmatched ones for human review. The reports are correct from the next morning."],
    tools: ["dbdiagram.io", "SQLAlchemy + Alembic", "Prisma", "PostgreSQL"],
    check: ["Can you explain why each table and relationship exists?", "Can you roll back your last migration safely?", "Have you designed for the reports the customer actually needs?"],
    project: ["Clinic schema", ["ER diagram in the README", "Migrations from zero to current", "Seed data script", "3 reporting queries"]],
    iq: ["How would you model products that have different attributes per category?", "You need to rename a column in a table with 50 million rows, with zero downtime. How?"]
  },
  {
    t: "Testing & CI", lvl: "Intermediate", hrs: 18,
    goal: "Change code with confidence, even in front of the customer.",
    why: "In the field, a bug isn't just a bug: it's a broken promise in front of the client. Tests let you move fast without fear, and CI makes sure nobody merges broken code at 6 p.m. on a Friday.",
    concepts: [
      ["Unit tests", "Test one function's logic in isolation, so they're fast and numerous."],
      ["Integration tests", "Test that pieces work together: API plus database, for example."],
      ["Fixtures & mocks", "Reusable test data, plus fake external services so tests don't call real APIs."],
      ["Characterization tests", "Capture how legacy code behaves today, before you change it."],
      ["CI pipelines", "Run tests, linting and type checks automatically on every pull request."]
    ],
    path: [
      "Write unit tests for your CSV Doctor project.",
      "Add integration tests for your Inventory API against a test database.",
      "Set up GitHub Actions to run everything on each PR.",
      "Add a coverage report, then aim for meaningful coverage rather than 100%."
    ],
    exercise: [
      "Add tests for every endpoint of your API, including bad-input cases.",
      "Mock an external API call so tests run offline.",
      "Set up CI that blocks merging when tests fail.",
      "Introduce a bug on purpose and watch CI catch it."
    ],
    mistakes: [
      "Tests that call real production APIs.",
      "Testing implementation details, so every refactor breaks the tests.",
      "Skipping tests 'just this once' for a customer deadline."
    ],
    scenario: ["You must change a fragile 5-year-old billing integration nobody understands, and a mistake would mean wrong invoices to thousands of customers.", "First write characterization tests that record current behaviour on 50 real (anonymised) examples. Then make your change and confirm only the intended outputs differ. Ship with zero billing incidents."],
    tools: ["pytest", "Jest / Vitest", "GitHub Actions", "testcontainers", "coverage.py"],
    check: ["Does CI run on every pull request?", "Can you test code that calls external APIs without calling them?", "Would your tests catch the bug you're most afraid of?"],
    project: ["Tested API with CI", ["Unit and integration tests", "Mocks for external calls", "GitHub Actions badge in the README", "Merging blocked when tests fail"]],
    iq: ["How do you test code that depends on the current time?", "What would you test first in a codebase with zero tests?"]
  },
  {
    t: "Docker & containers", lvl: "Intermediate", hrs: 15,
    goal: "Package your software so it runs the same everywhere.",
    why: "Customer IT teams love 'one command to run'. Containers make your software predictable on their machines, simplify security review and eliminate most 'it worked on my laptop' problems.",
    concepts: [
      ["Images & containers", "An image is the recipe and a container is the running dish."],
      ["Dockerfile", "Base image, dependencies, code and start command, ordered for caching."],
      ["docker compose", "Run your app plus a database plus a cache with one command."],
      ["Volumes & networks", "Persistent data, and how containers talk to each other."],
      ["Image security", "Small base images, non-root users and vulnerability scanning."]
    ],
    path: [
      "Containerize your Inventory API.",
      "Add PostgreSQL with docker compose.",
      "Shrink the image with multi-stage builds.",
      "Scan the image for vulnerabilities and fix what you can."
    ],
    exercise: [
      "Write a Dockerfile for your API using a slim base image.",
      "Create a compose file with the API, the database and a seed step.",
      "Make the app start with a single command, docker compose up.",
      "Run as a non-root user and document the image size before and after."
    ],
    mistakes: [
      "Baking secrets into images.",
      "Using 'latest' tags, so builds change without warning.",
      "Huge images full of build tools that production doesn't need."
    ],
    scenario: ["A bank's IT team takes 6 weeks to approve any new software install on their servers.", "Ship your tool as a scanned, non-root container image with a software bill of materials. It fits their existing container approval process, and approval takes 5 days instead of 6 weeks."],
    tools: ["Docker", "docker compose", "Trivy", "Dive", "Podman"],
    check: ["Can anyone run your project with one command?", "Is your image under a few hundred MB?", "Are secrets passed at runtime, not built in?"],
    project: ["One-command stack", ["API, database and seed data via compose", "Multi-stage Dockerfile", "Non-root user", "Vulnerability scan results in the README"]],
    iq: ["How do containers differ from virtual machines?", "Your container works locally but crashes in the customer's cluster. How do you debug it?"]
  },
  {
    t: "Cloud fundamentals", lvl: "Intermediate", hrs: 30,
    goal: "Deploy securely into AWS, GCP or Azure.",
    why: "Most FDE deployments land in a customer's cloud account, under their rules and their budget. Knowing the core building blocks, and asking for exactly the permissions you need, makes you safe to let in.",
    concepts: [
      ["Compute", "VMs, managed containers (ECS, Cloud Run, Azure Container Apps) and serverless functions."],
      ["Storage & databases", "Object storage (S3, GCS, Blob) and managed Postgres."],
      ["Networking", "VPCs, subnets, security groups, private endpoints, and why 'just open the port' is never the answer."],
      ["IAM", "Roles, policies and least privilege: the single most important cloud skill for an FDE."],
      ["Secrets", "Managed secret stores instead of environment files on disk."],
      ["Cost", "Budgets, alerts and choosing the cheapest service that meets the need."]
    ],
    path: [
      "Pick one cloud provider and stick with it for now.",
      "Deploy your container to a managed container service.",
      "Connect a managed database over a private network.",
      "Write a least-privilege IAM role for your service and explain every permission."
    ],
    exercise: [
      "Deploy your Dockerized API to your chosen cloud's free tier.",
      "Store the database password in the secrets manager.",
      "Set a budget alert.",
      "Draw the architecture diagram and list every permission with a one-line reason."
    ],
    mistakes: [
      "Using admin credentials for an app 'temporarily'.",
      "Leaving databases publicly accessible.",
      "Forgetting to tear down test resources, which surprises you on the bill."
    ],
    scenario: ["A pharmaceutical client's cloud team refuses your request for broad admin access to their account.", "Send a written list of the 12 specific permissions your deployment needs, each with a reason, scoped to one resource group. It's approved the same day, and you've shown you respect their security posture."],
    tools: ["AWS / GCP / Azure", "Cloud Run / ECS", "Secrets Manager / Key Vault", "Terraform (preview)", "draw.io"],
    check: ["Is your app live on a public URL?", "Can you justify every permission it has?", "Do you know what your deployment costs per month?"],
    project: ["Cloud deployment", ["Containerized API on managed compute", "Private managed database", "Secrets in the secrets manager", "Architecture diagram plus IAM justification"]],
    iq: ["How would you give a service access to one storage bucket and nothing else?", "Design a deployment that keeps customer data in a specific country."]
  }
  ]
},
{
  icon: "🔌", title: "Data & Integration", tag: "Connect the real world", color: "#f472b6", weeks: "Weeks 17–22", hours: "90–120 hrs",
  desc: "This is the heart of FDE work. Customers don't have clean APIs and tidy data: they have 15-year-old ERPs, SFTP drops and spreadsheets someone emails every Monday. Your value is making it all flow reliably.",
  outcome: "You can connect any system to any other, with auth, validation and pipelines that are safe to re-run.",
  steps: [
  {
    t: "ETL pipelines & scheduling", lvl: "Intermediate", hrs: 25,
    goal: "Move data between systems reliably, on a schedule.",
    why: "Most customer value starts with getting their data into one place, correctly, every day. A pipeline that silently duplicates or drops rows is worse than none, so reliability matters more than speed.",
    concepts: [
      ["Extract, transform, load", "Pull from the source, clean and reshape, then write to the destination. ELT (load first, transform in the warehouse) is often simpler today."],
      ["Idempotency", "Re-running the job produces the same result, with no duplicates. Use upserts and natural keys."],
      ["Incremental loads", "Only fetch what changed, using updated_at timestamps or change data capture."],
      ["Orchestration", "Schedulers like cron, Airflow, Prefect or Dagster handle dependencies, retries and history."],
      ["Backfills", "Safely re-loading historical data after a bug fix."],
      ["Observability", "Row counts in and out, durations and freshness checks."]
    ],
    path: [
      "Build a simple cron-scheduled Python pipeline.",
      "Make it idempotent with upserts.",
      "Switch to incremental loading.",
      "Move it to an orchestrator and add retries and alerts."
    ],
    exercise: [
      "Build a nightly pipeline: API, then transform, then PostgreSQL.",
      "Run it twice and prove there are no duplicates.",
      "Add incremental loading based on updated_at.",
      "Log rows extracted, loaded and rejected, and alert if loaded drops more than 30% below normal."
    ],
    mistakes: [
      "Plain INSERTs that duplicate data on every retry.",
      "No row-count logging, so silent failures go unnoticed for weeks.",
      "Full reloads of huge tables every night when incremental would do."
    ],
    scenario: ["A food distributor's sales dashboard shows revenue doubling overnight. Executives are celebrating.", "Your row-count log shows the pipeline ran twice after a server restart and inserted every order twice. Switch to upserts on order ID, backfill the affected days, then tell the executives what happened before they share the wrong numbers further."],
    tools: ["Prefect / Airflow / Dagster", "dbt", "DuckDB", "PostgreSQL", "Airbyte (concepts)"],
    check: ["Is your pipeline safe to run twice?", "Would you notice within a day if it loaded half the usual rows?", "Can you backfill a specific date range on demand?"],
    project: ["Reliable nightly pipeline", ["Idempotent upserts", "Incremental loading", "Run log with row counts", "Volume-drop alert", "Backfill command"]],
    iq: ["How do you design a pipeline that's safe to re-run?", "The source system has no updated_at column. How do you load incrementally?"]
  },
  {
    t: "Authentication: OAuth & SSO", lvl: "Intermediate", hrs: 18,
    goal: "Plug securely into enterprise sign-in.",
    why: "Enterprise customers will not let staff use yet another password. SSO is usually a hard requirement, and its approval often sits on the critical path of the whole project. Raise it in week one.",
    concepts: [
      ["OAuth 2.0", "Delegated access: the app gets a token to act on the user's behalf without seeing their password."],
      ["Authorization code flow", "The standard web flow. Add PKCE for single-page and mobile apps."],
      ["OpenID Connect", "OAuth plus identity: who the user is, in an ID token."],
      ["SAML", "Older XML-based SSO, still common in large enterprises."],
      ["Tokens", "Access tokens are short-lived and refresh tokens are long-lived. Store them securely and never in localStorage for sensitive apps."],
      ["RBAC", "Role-based access control, mapping the customer's groups to app permissions."]
    ],
    path: [
      "Implement 'Sign in with Google' or GitHub in your app.",
      "Understand each redirect in the authorization code flow.",
      "Add roles and protect admin routes.",
      "Set up a free identity provider dev tenant and connect via OIDC."
    ],
    exercise: [
      "Add OAuth login to your Inventory API's web front end.",
      "Map identity provider groups to 'viewer' and 'admin' roles.",
      "Handle token expiry and refresh.",
      "Draw the full login sequence diagram."
    ],
    mistakes: [
      "Building your own password system for an enterprise app.",
      "Skipping state and PKCE checks, which opens the door to login CSRF.",
      "Leaving SSO until the end, then waiting 4 weeks for IT approval."
    ],
    scenario: ["Two weeks before go-live, a hospital's IT team says your app must use their SSO, and their change board only meets monthly.", "This is why experienced FDEs ask about SSO in the first meeting. To recover, provide the OIDC configuration and a test plan that day, ask your sponsor to request an exception slot, and run a limited pilot with temporary named accounts while you wait."],
    tools: ["OIDC providers (Okta, Entra ID, Auth0, Keycloak)", "Authlib / Passport.js", "jwt.io", "SAML tracer"],
    check: ["Can you explain the OAuth code flow on a whiteboard?", "Do your roles come from the identity provider instead of being hard-coded?", "Do you ask about SSO in your first customer meeting?"],
    project: ["SSO-ready app", ["OIDC login", "Group-to-role mapping", "Token refresh", "Sequence diagram in the README"]],
    iq: ["Explain OAuth to a non-technical executive in one minute.", "What's the difference between authentication and authorization?"]
  },
  {
    t: "Data quality & validation", lvl: "Intermediate", hrs: 14,
    goal: "Catch bad data before it damages decisions.",
    why: "Customers judge your product by whether its numbers are right. Most 'the AI is wrong' and 'the dashboard is broken' complaints are really data-quality problems upstream. Catch them first and you look like a hero.",
    concepts: [
      ["Schema validation", "Types, required fields and allowed values, checked at the boundary."],
      ["Business rules", "'Discount can't exceed 100%', 'ship date is after order date'."],
      ["Deduplication", "Exact and fuzzy matching on names, addresses and companies."],
      ["Quarantine", "Bad rows go to a review table instead of breaking the pipeline or disappearing."],
      ["Data contracts", "A written agreement on what a source will send, so changes are announced, not discovered."]
    ],
    path: [
      "Add schema validation with Pydantic or Great Expectations.",
      "Write 5 business-rule checks for your pipeline.",
      "Build a quarantine table and a daily summary of rejected rows.",
      "Try fuzzy-matching duplicate customer names."
    ],
    exercise: [
      "Add validation to your nightly pipeline.",
      "Plant 20 bad rows: wrong types, impossible dates and duplicates.",
      "Make sure all 20 are quarantined with a reason and good rows still load.",
      "Email or Slack a daily data-quality summary."
    ],
    mistakes: [
      "Dropping bad rows silently.",
      "Failing the entire pipeline because of one bad row.",
      "Fixing data downstream instead of telling the source owner."
    ],
    scenario: ["A telecom client's churn model suddenly predicts that almost nobody will leave. Leadership loses trust in the whole AI program.", "Your validation report shows one region started sending 'contract_end' as blank after a system upgrade. Quarantine those rows, alert the source owner and retrain once the data is fixed. The model is back and trust is restored, because you could show exactly what happened."],
    tools: ["Pydantic", "Great Expectations / Soda", "rapidfuzz", "dbt tests"],
    check: ["Does every bad row end up somewhere visible with a reason?", "Do you have at least 5 business-rule checks?", "Would you spot a source system change within a day?"],
    project: ["Data-quality layer", ["Schema and business-rule checks", "Quarantine table with reasons", "Daily summary report", "Fuzzy deduplication demo"]],
    iq: ["Customer names appear with different spellings across systems. How do you match them?", "How do you decide whether to fail a pipeline or quarantine rows?"]
  },
  {
    t: "Legacy & enterprise systems", lvl: "Advanced", hrs: 18,
    goal: "Integrate with the systems customers actually run.",
    why: "The real world runs on SAP, mainframes, SOAP services and nightly CSV drops. The customer will not replace them for you, so your job is to build around them gracefully. Doing this well is what separates FDEs from regular developers.",
    concepts: [
      ["File-based integration", "SFTP drops, watched folders and fixed-width files: still everywhere."],
      ["SOAP & XML", "WSDL-based services, still common in banking, insurance and government."],
      ["Read replicas", "Read-only database access so you never slow down production."],
      ["ERP & CRM concepts", "How systems like SAP, Oracle, Salesforce and Dynamics structure data: accounts, orders, line items."],
      ["Adapter pattern", "Wrap the ugly interface in a clean internal API, so the rest of your system stays modern."],
      ["Change windows", "Legacy systems often have strict times when changes are allowed."]
    ],
    path: [
      "Set up a local SFTP server and build a file watcher.",
      "Call a public SOAP service from Python with zeep.",
      "Parse a fixed-width file format.",
      "Wrap one of these in a clean REST adapter."
    ],
    exercise: [
      "Simulate a 'legacy system' that drops a CSV on SFTP every night.",
      "Build an adapter that picks it up, validates it and loads it into your pipeline.",
      "Handle late, missing and duplicate files.",
      "Expose the data through a small modern REST endpoint."
    ],
    mistakes: [
      "Asking the customer to change their legacy system.",
      "Writing directly into a legacy database's tables.",
      "Assuming files always arrive on time, complete and once."
    ],
    scenario: ["A government agency's only interface to their case management system is a fixed-width text file exported nightly by a mainframe job.", "Build a parser from the spec, validate the row counts against the trailer record, and expose clean JSON through an adapter API. Modern apps integrate with the adapter, and the mainframe team changes nothing."],
    tools: ["SFTP / paramiko", "zeep (SOAP)", "watchdog", "Salesforce / SAP concepts"],
    check: ["Can you integrate a system with no modern API?", "Does your adapter handle late and duplicate files?", "Can you read a WSDL and make a SOAP call?"],
    project: ["Legacy adapter", ["SFTP file pickup", "Fixed-width or CSV parsing with validation", "Late/duplicate file handling", "Clean REST endpoint on top"]],
    iq: ["A customer's only data access is a nightly Excel email. Design a reliable integration.", "How would you integrate with a system you can't change and can barely read?"]
  },
  {
    t: "Webhooks & event-driven integration", lvl: "Advanced", hrs: 15,
    goal: "React to changes in real time, reliably.",
    why: "Customers increasingly want things to happen the moment something changes: an order placed, a ticket opened, a payment made. Real-time systems fail in subtle ways, so design for duplicates, delays and outages from the start.",
    concepts: [
      ["Webhooks vs. polling", "Push vs. pull. Webhooks are faster, while polling is simpler and more predictable."],
      ["Signature verification", "Confirm the webhook really came from the sender (HMAC signatures)."],
      ["Queues", "Accept quickly, process later: SQS, RabbitMQ, Redis or Pub/Sub."],
      ["At-least-once delivery", "Events can arrive twice, so processing must be idempotent."],
      ["Dead-letter queues", "Where failed events go for inspection instead of being lost."],
      ["Ordering", "Events can arrive out of order. Use timestamps and version numbers."]
    ],
    path: [
      "Receive webhooks from a service like GitHub or a payment sandbox.",
      "Verify signatures and respond fast (under 2 seconds).",
      "Push events to a queue and process them in a worker.",
      "Add idempotency keys and a dead-letter queue."
    ],
    exercise: [
      "Build a webhook receiver that verifies signatures.",
      "Queue each event and process it in a separate worker.",
      "Send the same event 3 times and prove it's processed once.",
      "Send events out of order and make sure the final state is still correct."
    ],
    mistakes: [
      "Doing slow work inside the webhook request, so the sender times out and retries.",
      "Skipping signature verification.",
      "Assuming events arrive exactly once, in order."
    ],
    scenario: ["An e-commerce client's warehouse ships some orders twice. Webhooks from their store platform are retried when the receiver is slow.", "Make the receiver acknowledge immediately and queue the event, then process with an idempotency key on order ID. Double shipments stop the same day, and you add a dashboard of retried events."],
    tools: ["ngrok / cloudflared", "Redis / RabbitMQ / SQS", "HMAC", "Svix (concepts)"],
    check: ["Does your receiver respond in under 2 seconds?", "Is duplicate processing impossible?", "Do failed events go somewhere you can inspect?"],
    project: ["Event pipeline", ["Signature verification", "Queue plus worker", "Idempotent processing", "Dead-letter queue", "Out-of-order test"]],
    iq: ["Design a system that processes payment webhooks exactly once in effect.", "When would you choose polling over webhooks?"]
  }
  ]
},
{
  icon: "🤖", title: "AI Engineering", tag: "Where FDEs stand out", color: "#fbbf24", weeks: "Weeks 23–32", hours: "140–180 hrs",
  desc: "Most new FDE roles now involve deploying AI into real businesses. Demos are easy, but reliable, measured, safe AI in production is rare. This phase turns you into the person who can deliver the second kind.",
  outcome: "You can build, measure and safely deploy LLM features (RAG, agents and structured extraction) on a customer's real data.",
  steps: [
  {
    t: "LLM fundamentals & APIs", lvl: "Intermediate", hrs: 20,
    goal: "Understand how language models behave and call them from code.",
    why: "You can't scope, price or debug an AI feature without a solid mental model of what the model is actually doing. Customers will ask 'Will it make things up?' and 'What will it cost?' in the first meeting, and you need confident answers.",
    concepts: [
      ["Tokens & context windows", "Models read and write tokens (pieces of words). The context window limits how much they can consider at once."],
      ["Messages & roles", "System instructions, user input and assistant replies structure the conversation."],
      ["Sampling", "Temperature and other settings trade creativity for consistency. Use low settings for extraction."],
      ["Structured output", "Asking for JSON that matches a schema, then validating it."],
      ["Streaming", "Showing output as it's generated, for a much better user experience."],
      ["Cost & latency", "Price per token and response time. Bigger models are smarter but slower and pricier."]
    ],
    path: [
      "Call an LLM API from Python and print the response.",
      "Experiment with system prompts, temperature and output length.",
      "Extract structured JSON and validate it with Pydantic.",
      "Measure tokens, cost and latency for a realistic workload."
    ],
    exercise: [
      "Take 100 sample support tickets.",
      "Summarise each one and classify it into 6 categories as validated JSON.",
      "Compare a small and a large model on quality, speed and cost.",
      "Write a one-page recommendation: which model, why and the monthly cost at 10,000 tickets a day."
    ],
    mistakes: [
      "Treating model output as always correct without validation.",
      "Using the biggest model for everything.",
      "Not estimating costs before a customer pilot."
    ],
    scenario: ["A customer-service client asks: 'Can AI read our 15,000 daily emails and route them?' Finance wants a cost estimate before approving anything.", "Run 500 real (anonymised) emails through two model sizes, measure routing accuracy against human labels, and present a table of accuracy, latency and monthly cost. They approve the smaller model at a fraction of the expected budget."],
    tools: ["Claude API", "OpenAI API", "Anthropic / OpenAI SDKs", "Pydantic", "tiktoken / token counters"],
    check: ["Can you estimate the monthly cost of an AI feature from a sample?", "Do you validate every structured output?", "Can you explain a context window to a non-engineer?"],
    project: ["Ticket triage service", ["Summary and category as validated JSON", "Comparison of two model sizes", "Cost and latency report", "Simple web UI or API"]],
    iq: ["How would you reduce the cost of an LLM feature by 80%?", "A customer asks why the model gave different answers to the same question. Explain."]
  },
  {
    t: "Prompt engineering for production", lvl: "Intermediate", hrs: 20,
    goal: "Get reliable, repeatable output from models.",
    why: "In production, a prompt is code. Prompts that are versioned, tested against real examples and improved with data beat clever wording every time. This is often where an FDE delivers the biggest quality jump in the shortest time.",
    concepts: [
      ["Clear instructions", "State the task, the context, the constraints and the exact output format."],
      ["Examples (few-shot)", "2 to 5 well-chosen examples, including tricky edge cases."],
      ["Decomposition", "Split a hard task into steps or a chain of smaller prompts."],
      ["Giving the model an out", "Let it say 'unknown' instead of guessing."],
      ["Prompt versioning", "Store prompts in code with version numbers and change logs."],
      ["Test sets", "A fixed set of real inputs with expected outputs to compare versions against."]
    ],
    path: [
      "Write a first prompt for a real task, such as invoice extraction.",
      "Build a test set of 20 to 50 real examples with expected outputs.",
      "Iterate on the prompt and score each version.",
      "Store the prompts in version control with their scores."
    ],
    exercise: [
      "Collect 30 varied invoices (sample ones are fine).",
      "Write a prompt that extracts supplier, date, total, tax and line items as JSON.",
      "Score it, then iterate until 27 or more of 30 are fully correct.",
      "Document what changed between versions and why."
    ],
    mistakes: [
      "Tweaking prompts by feel with no test set.",
      "Testing only on easy examples.",
      "Huge prompts full of contradictory rules."
    ],
    scenario: ["A logistics client's AI extraction of delivery notes is 70% accurate, and the operations team wants to cancel the project.", "Collect the 60 failures, group them (handwritten notes, multi-page documents, missing fields), add targeted examples and an 'unknown' option, and re-test. Accuracy reaches 94% in a week and the project survives."],
    tools: ["Prompt files in Git", "promptfoo", "Spreadsheets for scoring", "Claude Console / playgrounds"],
    check: ["Do you have a test set for every production prompt?", "Can you show a before-and-after score?", "Does your prompt let the model say 'unknown'?"],
    project: ["Invoice extractor", ["Versioned prompts", "30-example test set", "Score per version", "Write-up of each improvement"]],
    iq: ["Your prompt works in testing but fails on 20% of real data. What do you do?", "How do you stop a model from inventing missing fields?"]
  },
  {
    t: "Retrieval-augmented generation (RAG)", lvl: "Advanced", hrs: 30,
    goal: "Ground AI answers in the customer's own documents.",
    why: "The most common enterprise AI request is 'Let staff ask questions about our documents.' RAG makes that possible, and most RAG failures are search failures, not model failures. FDEs who can debug retrieval are in high demand.",
    concepts: [
      ["Embeddings", "Turning text into vectors so similar meanings end up close together."],
      ["Chunking", "Splitting documents into pieces. Size and overlap matter, and so does respecting headings and tables."],
      ["Vector search", "Finding the chunks closest to the question."],
      ["Hybrid search", "Combining vector and keyword search, which catches product codes, names and exact terms."],
      ["Re-ranking", "A second model reorders the top results for relevance."],
      ["Citations", "Every answer points to its source, which builds trust and makes errors checkable."],
      ["Access control", "Users only retrieve documents they're allowed to see."]
    ],
    path: [
      "Build a basic RAG pipeline over 20 PDFs.",
      "Measure retrieval: is the right chunk in the top 5?",
      "Add hybrid search and re-ranking, then measure again.",
      "Add citations and an 'I don't know' path."
    ],
    exercise: [
      "Collect 30 public policy or manual PDFs.",
      "Build a Q&A app that cites the document and page for each answer.",
      "Write 40 test questions with known answers, including 5 that can't be answered.",
      "Report retrieval hit rate and answer accuracy, and improve both."
    ],
    mistakes: [
      "Tuning the prompt when retrieval is the real problem.",
      "Chunking tables and lists into meaningless fragments.",
      "Ignoring permissions, so users see documents they shouldn't."
    ],
    scenario: ["A law firm's knowledge assistant gives confident but wrong answers about client contracts. Partners are furious.", "Your retrieval test shows the right clause is in the top 5 only 55% of the time, because the contracts are chunked mid-clause. Re-chunk by clause headings, add keyword search for defined terms and require citations. Hit rate rises to 92%, and unanswerable questions now get 'not found in the documents'."],
    tools: ["pgvector / Qdrant / Pinecone", "Embedding models", "BM25 / hybrid search", "Re-rankers", "LlamaIndex / LangChain (optional)"],
    check: ["Do you measure retrieval separately from answer quality?", "Does every answer cite a source?", "Does your app say 'I don't know' when it should?"],
    project: ["Document Q&A with citations", ["Hybrid search", "Citations with page numbers", "40-question eval with results", "Permission filter demo"]],
    iq: ["Your RAG system gives wrong answers. How do you work out whether retrieval or generation is at fault?", "How would you handle documents that update daily?"]
  },
  {
    t: "Agents, tool use & MCP", lvl: "Advanced", hrs: 25,
    goal: "Let AI take actions safely, not just talk.",
    why: "Customers increasingly want AI that does work: updates the CRM, drafts replies, files tickets. Action brings risk, so the FDE's job is to design narrow tools, human approvals and full audit trails, so automation is trusted.",
    concepts: [
      ["Tool calling", "The model asks to run a function you define, with structured arguments."],
      ["Agent loop", "Think, call a tool, read the result, repeat until done, with a step limit."],
      ["MCP (Model Context Protocol)", "A standard way to expose tools and data to AI applications, so one connector works across many apps."],
      ["Least-privilege tools", "Narrow tools like 'draft_email', not broad ones like 'run_sql'."],
      ["Human-in-the-loop", "Approval gates before irreversible actions."],
      ["Audit logs", "A record of every tool call, argument and result."]
    ],
    path: [
      "Give a model one read-only tool, such as a database lookup.",
      "Add a write tool behind an approval step.",
      "Package your tools as an MCP server.",
      "Add step limits, error handling and an audit log."
    ],
    exercise: [
      "Build an agent with 3 tools: search customers, draft an email, create a follow-up task.",
      "Require human approval before sending or creating anything.",
      "Log every tool call.",
      "Try to trick it into misusing a tool, and fix what you find."
    ],
    mistakes: [
      "Giving an agent broad access 'to make the demo impressive'.",
      "No step limit, so the agent loops and burns money.",
      "No audit trail, so nobody can explain what happened afterwards."
    ],
    scenario: ["A sales team wants an AI that updates their CRM after every call. The CRM admin is terrified it will corrupt data.", "Design narrow tools (add a note, update next step, suggest a stage change), make stage changes require one-click approval and log everything. After two weeks of clean logs, the admin turns on auto-approve for notes only."],
    tools: ["Claude tool use", "MCP SDKs", "OpenAI function calling", "LangGraph (optional)"],
    check: ["Does every irreversible action need approval?", "Can you replay exactly what your agent did from the logs?", "Are your tools as narrow as possible?"],
    project: ["Approval-gated CRM agent", ["3 narrow tools", "Approval step for writes", "MCP server packaging", "Audit log viewer", "Red-team notes"]],
    iq: ["How would you stop an agent from taking a harmful action?", "When should you not use an agent at all?"]
  },
  {
    t: "Evals", lvl: "Advanced", hrs: 25,
    goal: "Prove the AI works, with numbers.",
    why: "'It looks good' doesn't survive an executive review or a renewal conversation. A simple eval report turns AI from a risky experiment into a measured system. It's also how you know whether a change helped or hurt.",
    concepts: [
      ["Golden datasets", "Real inputs with expected outputs, agreed with the customer's experts."],
      ["Metrics", "Accuracy, precision and recall, faithfulness to sources, refusal rate, latency and cost."],
      ["Automatic grading", "Exact match, rules, or an LLM judge with a clear rubric."],
      ["Human review", "Experts grade a sample to calibrate the automatic graders."],
      ["Regression testing", "Run the evals on every prompt or model change."],
      ["Online monitoring", "Track quality in production through user feedback and sampled reviews."]
    ],
    path: [
      "Build a 50-example golden set for your RAG app.",
      "Write automatic graders for correctness and citation accuracy.",
      "Run evals in CI on every change.",
      "Create a one-page results dashboard."
    ],
    exercise: [
      "Create 50 test questions with expected answers and sources.",
      "Score your current system automatically.",
      "Make two improvements and score each one.",
      "Present a before-and-after chart as if to an executive."
    ],
    mistakes: [
      "Evaluating only on examples you wrote yourself.",
      "Trusting an LLM judge without checking it against human grades.",
      "Changing prompts and models without re-running evals."
    ],
    scenario: ["At a quarterly review, an insurer's CFO asks: 'Is this AI actually better than our old process?' The project's future depends on the answer.", "Show the eval dashboard: 91% correct claim categorisation against 84% for the manual baseline, measured on 400 expert-labelled cases, with error types broken down. The project is expanded to two more departments."],
    tools: ["promptfoo", "Inspect / OpenAI Evals (concepts)", "Spreadsheets", "LLM-as-judge rubrics", "Langfuse / Arize (monitoring)"],
    check: ["Can you state your system's accuracy with a number and a test-set size?", "Do evals run automatically on every change?", "Have you validated your automatic grader against humans?"],
    project: ["Eval harness & dashboard", ["50+ example golden set", "Automatic graders", "Runs in CI", "Before-and-after results chart"]],
    iq: ["How do you evaluate a system whose answers are open-ended text?", "Your eval score went up but users complain more. What's going on?"]
  },
  {
    t: "AI safety & guardrails", lvl: "Advanced", hrs: 18,
    goal: "Deploy AI that security and legal teams will approve.",
    why: "Enterprise AI projects are often blocked by security and legal, not by technology. FDEs who arrive with a threat model, PII handling and audit logs get to production. The others stay stuck in pilots.",
    concepts: [
      ["Prompt injection", "Malicious instructions hidden in documents, emails or web pages that try to hijack the model."],
      ["Data leakage", "The model revealing information the user shouldn't see."],
      ["PII handling", "Detecting and redacting personal data before it reaches models or logs."],
      ["Output filtering", "Checking responses for unsafe content, policy violations or wrong formats."],
      ["Permission-aware retrieval", "Enforcing access rules before content reaches the model."],
      ["Threat modeling", "Listing what could go wrong, how likely it is and how you mitigate it."]
    ],
    path: [
      "Read about common LLM application risks, such as the OWASP Top 10 for LLM apps.",
      "Attack your own RAG app with injection attempts.",
      "Add PII redaction to inputs and logs.",
      "Write a one-page threat model."
    ],
    exercise: [
      "Hide malicious instructions inside a test document in your RAG corpus.",
      "Check whether your app follows them, then add defences.",
      "Redact emails, phone numbers and IDs from logs.",
      "Document every attack you tried and the result."
    ],
    mistakes: [
      "Trusting content from documents as if it were instructions.",
      "Logging full prompts that contain personal data.",
      "Treating safety as a last-minute checklist."
    ],
    scenario: ["A bank's security team blocks your AI assistant's launch with a 40-question AI risk questionnaire.", "Because you threat-modelled from day one, you answer it in two days with evidence: injection test results, PII redaction, permission-filtered retrieval and full audit logs. Launch is approved at the next security review."],
    tools: ["OWASP LLM Top 10", "Presidio (PII)", "Guardrail libraries", "Audit logging"],
    check: ["Have you attacked your own system?", "Is personal data kept out of your logs?", "Do you have a written threat model?"],
    project: ["Hardened AI assistant", ["Injection test suite", "PII redaction", "Permission-aware retrieval", "Threat model document"]],
    iq: ["How would you defend a RAG system against prompt injection?", "A user asks the assistant for a colleague's salary. What should happen, and how do you make sure it does?"]
  }
  ]
}
);
