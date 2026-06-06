# iXluda-Tech Modern React App (CI/AWS)

Welcome to the **iXluda-Tech** React application. This project has been modernized to use React 18 and is designed with a robust CI/CD pipeline targeting AWS Elastic Beanstalk.

## 🚀 Overview

This application serves as a modern foundation for React projects, featuring:
- **React 18**: Utilizing the latest features like `createRoot` and Functional Components with Hooks.
- **Dockerized**: Fully containerized for both development and production environments.
- **CI/CD Integrated**: Automated testing and deployment via Travis CI.
- **Cloud Ready**: Configured for seamless deployment to AWS Elastic Beanstalk using Nginx.

## 🛠 Prerequisites

Ensure you have the following installed:
- [Node.js 18+](https://nodejs.org/)
- [Docker](https://www.docker.com/get-started) & [Docker Compose](https://docs.docker.com/compose/install/)
- [Yarn](https://yarnpkg.com/) or NPM

## 💻 Local Development

### Installation

```bash
yarn install
# or
npm install
```

### Running the App

```bash
yarn start
# or
npm start
```
The app will be available at [http://localhost:3000](http://localhost:3000).

### Running Tests

```bash
yarn test
# or
npm test
```

## 🐳 Docker Usage

### Development Environment

To start the development server with hot-reloading:
```bash
docker-compose up
```

### Production Build

To build the production-ready image:
```bash
docker build -t ixluda-react-app .
```

To run the production container:
```bash
docker run -p 8080:80 ixluda-react-app
```
Access the app at [http://localhost:8080](http://localhost:8080).

## 🏗 CI/CD Pipeline

The project uses **Travis CI** for continuous integration. The workflow includes:
1.  **Build**: Building the Docker image.
2.  **Test**: Running the test suite with coverage reporting.
3.  **Deploy**: Automatically deploying successful builds to **AWS Elastic Beanstalk**.

### Environment Variables for CI
- `AWS_ACCESS_KEY`: Your AWS access key.
- `AWS_ACCESS_SECRET_KEY`: Your AWS secret access key.

## 📄 License & Ownership

This project is maintained and owned by **iXluda-Tech**.
