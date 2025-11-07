<h1 align="center">aws-lambda-summarizer</h1>

<p align="center">
    <img src="https://img.shields.io/badge/Version-1.0.0-green" alt="Latest Stable Version">
</p>

<!-- TOC -->
  * [Description](#description)
    * [Key Features:](#key-features)
  * [Technologies Used](#technologies-used)
  * [Installation and Setup](#installation-and-setup)
    * [1. Configure environment variables](#1-configure-environment-variables)
    * [2. Install dependencies](#2-install-dependencies)
    * [3. Run in local classify mode](#3-run-in-local-classify-mode)
    * [4. Run in local summarize mode](#4-run-in-local-summarize-mode)
  * [AWS Deployment Guide](#aws-deployment-guide)
  * [AWS Lambda configuration](#aws-lambda-configuration)
<!-- TOC -->

## Description

An AWS Lambda function* in Node.js that classifies short texts (e.g.,
emails) into predefined topics or produces a 1–2 sentence summary.
The solution must work with one of two backends (your choice):
- **External LLM API (OpenAI / Anthropic / other):** use your own API key for
  the demo and do not include keys in the repository.
- **Local model:** bundle a small local model and code to run it offline. The
  repository must include everything needed to run locally (model file or a
  deterministic script that fetches it on first run + lockfile), without requiring
  any cloud keys.
- **AWS Lambda handler:** The solution must include an AWS Lambda handler that
  can be deployed to AWS Lambda and invoked with test events.


### Key Features:
- 📦 **Local mode** – Working with local model.
- 🌐 **OpenAI mode** – Working with OpenAI model.

## Technologies Used
* **Node.js & TypeScript** – The core technologies for the backend.
* **minimist** – This module is the guts of optimist's argument parser without all the fanciful decoration.
* **pino** – Very low overhead JavaScript logger..
* **zod** – TypeScript-first schema validation with static type inference.

## Installation and Setup

### 1. Configure environment variables
```bash
cp .env.example .env  
# Edit the .env file and set the required credentials  
```

| **Variable**               | **Description**                         |
|----------------------------|-----------------------------------------|
| BACKEND                    | Can be: local or openai                 |                                                                             |
| OPENAI_API_KEY             | Key for OpenAI API if used openai mode. |
| OPENAI_MODEL               | OpenAI Model.                           |
| LOG_LEVEL                  | Log level                               |
                                                       

### 2. Install dependencies
```bash
npm ci
```

### 3. Run in local classify mode
```bash
npm run classify
```

### 4. Run in local summarize mode
```bash
npm run summarize
```


## AWS Deployment Guide
To build the project for production, run:
```bash
// Reinstall all dependencies
rm -rf node_modules
npm ci

// Build the project
npm run build

// Remove dev dependencies before deploy
npm prune --production

// Package for deployment
zip -r deploy.zip dist node_modules package.json
```

## AWS Lambda configuration
Use default settings for set up AWS Lambda function:
- **Handler:** `dist/lambda.handler`
- **Runtime:** Node.js 22.x
- **Memory:** 128MB
- **Timeout:** 0min 3sec
- **Environment Variables:** Set the same variables as in the `.env` file.
