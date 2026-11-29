---
title: Visual Vulnerable Web App
summary: A local web-security lab that shows every step of an exploit, and of its fix, on a sample e-commerce app.
status: shipped
kind: SEC
stack: [React, TypeScript, FastAPI, PostgreSQL, Docker]
year: 2026
featured: true
order: 1
repo: https://github.com/buidaotac1337/visual-vulnerable-webapp
---

## Overview

VVWA (Visual Vulnerable Web App) is a web-security lab that runs locally. On a sample shop called **MiniShop**, it shows exactly what happens when a vulnerability is exploited and when the patched version blocks it: which layer the request passes through, which line of code runs, what the final SQL query looks like, and why the secure version stops the payload.

> The vulnerable code is intentionally vulnerable. VVWA is meant to run on your own machine only.

## Features

- **Vulnerable · Secure · Side by side**: switch modes without losing input. Side-by-side mode runs the same payload against both versions and aligns `vulnerable.py`, `secure.py` and the trace step by step.
- **Live trace**: the `MiniShop UI → FastAPI → PostgreSQL` pipeline and the executing line light up step by step (red when exploited, green when blocked), with real values such as the concatenated SQL.
- **Code inspector**: reads the source straight from disk, with Backend, Frontend and Diff tabs.
- **Test my fix**: edit the vulnerable file, then grade the fix against the lab's own tests in one click.
- **Login personas** for access-control labs, **one-click DB reset**, **snippet download** (vulnerable, fixed, diff, README) and **hot reload** for lab authors.

## Labs

| Lab                                 | Category       | Level        |
| ----------------------------------- | -------------- | ------------ |
| SQL injection: login and search     | Injection      | Basic        |
| Stored XSS: product reviews         | XSS            | Basic        |
| IDOR: order details                 | Access control | Basic        |
| Business logic: cart and checkout   | Business logic | Basic        |
| Mass assignment: customer profile   | Access control | Basic        |
| Path traversal: invoice download    | File handling  | Basic        |
| File upload: product images         | File handling  | Intermediate |
| Race condition: discount codes      | Business logic | Intermediate |
| SSRF: image check from external URL | SSRF           | Intermediate |

## Stack

- **Frontend**: React 19, TypeScript (strict), Vite 6, Tailwind CSS v4, Shiki
- **Backend**: Python 3.12, FastAPI, Pydantic v2, asyncpg
- **Database**: PostgreSQL 16, with separate app and admin roles
- **Runtime**: Docker Compose (frontend, backend, postgres, internal metadata service)
- **Quality**: Ruff, mypy `--strict`, ESLint, Pytest, Vitest, GitHub Actions

## Run it

Only Docker Desktop is required:

```bash
git clone https://github.com/buidaotac1337/visual-vulnerable-webapp.git
cd visual-vulnerable-webapp
docker compose up --build
```

The workspace opens at `http://localhost:5173`.
