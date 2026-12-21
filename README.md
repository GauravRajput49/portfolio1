# Gaurav Kumar - Portfolio

Personal portfolio for Gaurav Kumar, a Computer Science graduate seeking an entry-level Java Developer role.

## About

The portfolio presents Gaurav's experience, education, skills, projects and contact details. It includes a downloadable resume, an interactive project showcase, and a contact form.

## Tech Stack

- React
- GSAP
- Framer Motion
- EmailJS

## Run Locally

```bash
git clone https://github.com/GauravRajput49/portfolio.git
cd portfolio
npm install
```

Create a `.env` file from `.env.example` and add the EmailJS credentials to enable the contact form:

```text
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_PUBLIC_API=your_public_key
```

Then start the development server:

```bash
npm start
```

## Deployment

Docker deployment examples are in `devops/`. Replace `your-domain.example` and `your-email@example.com` in the production compose and Nginx configs with your deployment details before use.

## Build

```bash
npm run build
```
