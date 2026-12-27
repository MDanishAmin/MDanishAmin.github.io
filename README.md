# Muhammad Danish Amin | DevOps & Cloud Portfolio

[Live portfolio](https://mdanishamin.github.io/) · [LinkedIn](https://www.linkedin.com/in/muhammaddanishamin/)

This repository contains the source for my portfolio. It covers my work in IT operations and hands-on projects in cloud infrastructure, deployment automation and Linux administration.

## Selected projects

- [GitHub Actions and Amazon EKS](https://mdanishamin.github.io/projects/aws-cicd/) — A six-stage delivery pipeline with a self-hosted EC2 runner and Terraform-managed infrastructure.
- [Self-managed Kubernetes](https://mdanishamin.github.io/projects/kubernetes/) — A GitLab runner, control plane and worker on three separate EC2 instances.
- [Nginx load balancing](https://mdanishamin.github.io/projects/nginx/) — A two-backend test that handled 200 requests with no failures.

## Architecture

A Node.js build generates the homepage and individual project pages from a single content source. The same project data drives the navigation, structured metadata and sitemap. Each page includes the full text in its HTML, so the portfolio remains readable without JavaScript.

## Deployment

On each push to `main`, [GitHub Actions](.github/workflows/pages.yml) builds the site and publishes the contents of `dist/` to GitHub Pages.
