# 🛡️ ShipGuard AI

### Know what to fix before you ship.

ShipGuard AI is a developer-focused security scanning platform designed to help developers and indie founders identify potential security issues in their code before releasing their applications.

The mission is simple: **make security easier to understand, easier to act on, and accessible to every developer — not just large engineering teams.**

> 🚧 **Currently in development:** ShipGuard AI is being built as an early-stage prototype. The goal is to validate it with real developers, learn from their workflows, and improve it based on actual needs.

---

## 💡 Why ShipGuard AI?

Shipping software is easier than ever. Making sure it's ready to ship is a different challenge.

Developers work with dependencies, configuration files, secrets, and rapidly evolving codebases. Security findings can be overwhelming, difficult to prioritize, or hard to translate into practical fixes.

ShipGuard AI aims to help developers answer three questions:

- **What could be wrong?**
- **What should I fix first?**
- **What should I do before shipping?**

## ✨ Features

- 🔍 **Repository scanning** — Scan supported public GitHub repositories.
- 🛡️ **Security analysis** — Integrate Trivy to detect supported vulnerabilities, exposed secrets, and configuration issues.
- 📊 **Security dashboard** — View security information through a centralized workspace.
- 📁 **Repository management** — Organize repositories you want to analyze.
- 🧾 **Scan findings** — Review reported issues and their severity.
- 🔐 **Authentication** — JWT-based authentication in the application.
- ⚙️ **Developer workspace** — Navigate between dashboards, repositories, scans, settings, and the real scanner.

*Feature availability depends on the current implementation and configuration. Not every workflow is production-ready yet.*

## 🧰 Tech Stack

| Layer            | Technology              |
| ---------------- | ----------------------- |
| Frontend         | React, TypeScript, Vite |
| Styling          | Tailwind CSS            |
| Routing          | React Router            |
| Icons            | Lucide React            |
| API              | ASP.NET Core Web API    |
| Language         | C#                      |
| Database         | MongoDB                 |
| Security scanner | Trivy                   |
| API testing      | Swagger / OpenAPI       |
| Version control  | Git and GitHub          |

## 🏗️ Architecture

```text
Developer
   |
   v
ShipGuard AI Frontend
React + TypeScript + Tailwind
   |
   v
ASP.NET Core Web API
   |
   +------> MongoDB
   |        Application data
   |
   +------> GitHub Repository
              |
              v
          Trivy Scanner
              |
              v
       Security Scan Report
```

This is the intended high-level workflow. Persistence of real scanner reports and integration with scan history are still areas to verify as development progresses.

## 🚀 Getting Started

### Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/)
- [.NET SDK](https://dotnet.microsoft.com/download)
- [MongoDB](https://www.mongodb.com/try/download/community) or a compatible MongoDB deployment
- [Git](https://git-scm.com/downloads)
- [Trivy](https://trivy.dev/) for repository scanning
- GitHub access for your repositories

### 1. Clone the frontend

```bash
git clone https://github.com/YOUR_USERNAME/shipguard-ai.git
cd shipguard-ai
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a local `.env` file in the frontend root:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Replace the URL with the actual address and port of your ASP.NET Core API.

**Never commit real credentials, access tokens, JWT signing keys, or database connection strings.** Keep local environment files out of Git.

### 4. Start the frontend

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal.

### 5. Run the backend

Open the backend project separately:

```bash
cd path/to/ShipGuard.Api
dotnet restore
dotnet run
```

Use the actual path to your backend project and configure MongoDB, JWT authentication, and the Trivy executable path through local configuration or environment variables.

Check the API's configured Swagger URL to explore available endpoints.

> **Note:** The exact configuration keys and API port depend on your backend setup. Use your project's actual settings rather than assuming the example port is correct.

## 🔐 Security and Responsible Use

ShipGuard AI is intended to help developers improve their software security.

- Scan only repositories you own or have permission to assess.
- Treat scan results as guidance, not a guarantee that an application is secure.
- Review findings and validate recommended fixes before applying them.
- Avoid exposing secrets in scan output, logs, or reports.
- Before offering public scanning, implement authentication, rate limits, resource limits, isolated scan execution, and appropriate access controls.

A clean scan does not prove that software is free of vulnerabilities.



## 🎯 Who Is It For?

ShipGuard AI is being explored for:

- Indie hackers and solo founders
- Freelance developers
- Small SaaS teams
- Full-stack developers
- Developers building AI-powered applications

The initial focus is to learn whether a simpler security workflow can help these users ship with greater confidence.

## 🤝 Feedback and Early Testing

ShipGuard AI is an early-stage project, and feedback from developers is part of the build process.

If you test the prototype, feedback on scan accuracy, confusing findings, missing features, and real-world usefulness is especially valuable.

Please open a GitHub issue to share feedback or report a reproducible bug. Do not include private source code, credentials, or sensitive scan results in public issues.

## 💚 A Special Message

**ShipGuard AI is being built on a simple belief: security should not be a privilege reserved for companies with large engineering teams.**

Every developer deserves tools that help them understand risks before those risks reach users.

This project is more than a security dashboard. It is an attempt to make shipping software responsibly a little easier for the people building the next generation of products.

The goal isn't to promise perfect security.

The goal is to help developers ask better questions, catch problems earlier, and ship with more confidence — one scan at a time.

**Build boldly. Check carefully. Ship confidently.**

— *The ShipGuard AI project*

---

## 📄 License

No license has been selected yet. Until one is added, do not assume that others have permission to reuse, modify, or redistribute this code.

## 📌 Project Status

ShipGuard AI is under active development. Features, APIs, and workflows may change as the prototype evolves and feedback is collected.
