
# Newgreen Farm — Interactive 3D Agricultural Website

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?logo=three.js&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?logo=netlify&logoColor=white)

**Developer:** James Mwaura

**Live application:** [Newgreen Farm](https://newgreen-farm.netlify.app/)

---

## Table of Contents

- [Project Overview](#project-overview)
- [Project Objectives](#project-objectives)
- [Technology Stack](#technology-stack)
- [Key Features](#key-features)
- [Application Architecture](#application-architecture)
- [Architectural Principles](#architectural-principles)
- [Technical Implementation](#technical-implementation)
  - [Bulb Geometry](#bulb-geometry)
  - [Procedural Onion Neck](#procedural-onion-neck)
  - [Root System](#root-system)
  - [Materials and Textures](#materials-and-textures)
  - [Lighting and Rendering](#lighting-and-rendering)
  - [State Management](#state-management)
  - [Interactive Hotspots](#interactive-hotspots)
- [Project Structure](#project-structure)
- [Engineering Challenges and Solutions](#engineering-challenges-and-solutions)
- [Responsive Design](#responsive-design)
- [Accessibility](#accessibility)
- [Performance Considerations](#performance-considerations)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Clone the Repository](#clone-the-repository)
  - [Install Dependencies](#install-dependencies)
  - [Run the Application](#run-the-application)
  - [Create a Production Build](#create-a-production-build)
  - [Preview the Production Build](#preview-the-production-build)
- [Version Control](#version-control)
- [Deployment](#deployment)
- [Testing and Quality Assurance](#testing-and-quality-assurance)
- [Known Limitations](#known-limitations)
- [Future Enhancements](#future-enhancements)
- [Skills Demonstrated](#skills-demonstrated)
- [Author](#author)
- [Project Status](#project-status)

---

## Project Overview

Newgreen Farm is an interactive agricultural website developed to showcase the produce, farming practices and crop production processes of an agricultural enterprise based in Elementaita, Nakuru County, Kenya.

The application combines modern frontend engineering with real-time 3D visualisation, allowing users to explore a procedurally modelled red bulb onion directly within their web browser.

Rather than relying entirely on externally generated 3D models, the application uses mathematical modelling, procedural geometry, custom materials and interactive rendering techniques to represent agricultural produce.

The project demonstrates the practical application of software engineering principles, computer graphics, component-based architecture and responsive interface development to a real-world business.

---

## Project Objectives

- Develop a modern agricultural website for a real-world business.
- Implement interactive 3D product visualisation using WebGL.
- Create realistic agricultural models using procedural geometry.
- Apply mathematical concepts to computer graphics programming.
- Develop reusable, maintainable and strongly typed React components.
- Integrate educational content with interactive 3D elements.
- Establish a modular architecture that supports future expansion.
- Deploy the application to a cloud hosting platform.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based frontend development |
| TypeScript | Static typing and maintainability |
| Three.js | 3D geometry, materials and rendering |
| React Three Fiber | Declarative integration of Three.js with React |
| React Three Drei | Camera controls and 3D utilities |
| WebGL | Hardware-accelerated graphics rendering |
| Vite | Development server and build tooling |
| CSS3 | Responsive layouts and component styling |
| Lucide React | Lightweight SVG interface icons |
| Oxlint | Static code analysis |
| Git | Distributed version control |
| GitHub | Source code repository hosting |
| Netlify | Cloud hosting and deployment |

---

## Key Features

### Interactive 3D Visualisation

- Custom procedurally generated red bulb onion.
- Interactive 360-degree model inspection.
- Mouse and touch-based camera controls.
- Zooming and vertical camera movement.
- Automatic model rotation.
- Pause and resume functionality.
- Camera reset functionality.
- Interactive educational hotspots.
- Scene lighting and contact shadows.

### Agricultural Content

- Farm background and location.
- Agricultural produce catalogue.
- Onion nursery management.
- Transplanting and cultivation.
- Harvesting.
- Post-harvest curing.
- Grading and market preparation.
- Authentic farm photography.

### User Interface

- Responsive desktop, tablet and mobile layouts.
- Sticky navigation header.
- Collapsible mobile navigation.
- Reusable agricultural content cards.
- Component-specific stylesheets.
- Consistent visual design tokens.
- Footer navigation.
- Back-to-top functionality.

---

## Application Architecture

The application follows a modular, component-based architecture that separates presentation, application data, 3D rendering and styling responsibilities.

```mermaid
flowchart TD
    A[React Application] --> B[Header]
    A --> C[Main Content]
    A --> D[Footer]

    C --> E[Interactive Onion Viewer]
    C --> F[About Section]
    C --> G[Produce Section]
    C --> H[Farming Section]

    E --> I[React Three Fiber Canvas]

    I --> J[Onion Model]
    I --> K[Lighting]
    I --> L[Camera Controls]

    J --> M[Bulb Geometry]
    J --> N[Onion Neck]
    J --> O[Root System]
    J --> P[Interactive Hotspots]

    G --> Q[Produce Card]
    H --> R[Farming Stage Card]

    S[Typed Produce Data] --> G
    T[Typed Farming Data] --> H
```

The architecture allows individual components to be developed, maintained and extended independently.

---

## Architectural Principles

### Separation of Concerns

Application data, presentation components, styling and 3D rendering logic are organised into independent modules.

This reduces unnecessary dependencies between components and improves maintainability.

### Component Reusability

Reusable components such as `ProduceCard` and `FarmingStageCard` allow additional agricultural products and farming stages to be introduced without duplicating presentation logic.

### Type Safety

TypeScript interfaces define the structure of application data and component properties.

Static type checking helps identify incompatible data structures and incorrect component properties during development.

### Data-Driven Rendering

Agricultural content is maintained separately from presentation components.

Structured data collections are mapped dynamically into reusable React components.

This approach simplifies content updates and supports future integration with external APIs.

### Local State Management

React hooks manage component-specific behaviour without introducing unnecessary global state management dependencies.

### Modular Styling

Component-specific stylesheets isolate styling responsibilities.

Global CSS custom properties provide consistent colours, typography, spacing, border radii and shadows throughout the application.

---

## Technical Implementation

### Bulb Geometry

The main onion bulb is constructed using Three.js `LatheGeometry`.

A two-dimensional profile is rotated around a vertical axis to generate a three-dimensional surface.

The mathematical profile is refined to approximate the natural shape of a red bulb onion rather than relying on a generic spherical mesh.

This approach demonstrates:

- Mathematical profile generation.
- Three-dimensional coordinate systems.
- Rotational geometry.
- Mesh construction.
- Surface refinement.
- Geometry resolution considerations.

### Procedural Onion Neck

The dried onion neck is constructed using custom Three.js `BufferGeometry`.

Mathematical transformations are applied to generate organic surface characteristics, including:

- Surface folds.
- Twisting.
- Natural curvature.
- Irregular edges.
- Gradual colour transitions.
- Dried fibrous structures.

The implementation demonstrates vertex-level geometry manipulation and procedural modelling techniques.

### Root System

The onion root system uses Three.js `CatmullRomCurve3` to construct curved root structures.

Individual curves introduce variation in root direction, shape and curvature to create a more natural appearance.

This demonstrates the application of spline interpolation and mathematical curves in computer graphics.

### Materials and Textures

Three.js physically based materials and texture mapping are used to improve the visual representation of the onion.

Material properties are adjusted to approximate the appearance of agricultural produce.

These include:

- Surface colour.
- Roughness.
- Metalness.
- Texture mapping.
- Environmental light response.

### Lighting and Rendering

The application uses React Three Fiber to integrate Three.js with the React component architecture.

The rendering environment incorporates:

- Scene lighting.
- Contact shadows.
- ACES filmic tone mapping.
- Configurable device pixel ratio.
- Perspective camera controls.

The rendering configuration balances visual quality with browser-based performance considerations.

### State Management

React hooks manage interactive application behaviour.

| React Hook | Application |
|---|---|
| useState | Mobile navigation, rotation state and hotspot selection |
| useRef | References to camera controls |
| useMemo | Memoisation of geometry and computed values |

State management coordinates the interaction between the user interface and the 3D rendering environment.

Automatic rotation pauses when an educational hotspot is selected, allowing the user to inspect the model without unnecessary movement.

### Interactive Hotspots

The application includes four educational hotspots positioned around the onion model.

| Hotspot | Description |
|---|---|
| Onion Neck | Explains the importance of proper neck drying |
| Protective Skin | Describes protection against moisture loss and physical damage |
| Onion Bulb | Explains nutrient and carbohydrate storage |
| Root System | Describes water and nutrient absorption |

Each hotspot displays contextual information through an HTML interface integrated into the 3D environment.

---

## Project Structure

```text
newgreen-farm/
├── public/
│   ├── images/
│   ├── logo/
│   └── textures/
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Header.css
│   │   │   ├── Footer.tsx
│   │   │   └── Footer.css
│   │   │
│   │   ├── sections/
│   │   │   ├── AboutSection.tsx
│   │   │   ├── AboutSection.css
│   │   │   ├── ProduceSection.tsx
│   │   │   ├── ProduceSection.css
│   │   │   └── FarmingSection.tsx
│   │   │
│   │   ├── ui/
│   │   │   ├── ProduceCard.tsx
│   │   │   ├── ProduceCard.css
│   │   │   └── FarmingStageCard.tsx
│   │   │
│   │   ├── OnionViewer.tsx
│   │   ├── OnionViewer.css
│   │   ├── OnionModel.tsx
│   │   ├── OnionNeck.tsx
│   │   ├── OnionRoots.tsx
│   │   ├── OnionHotspot.tsx
│   │   └── OnionLighting.tsx
│   │
│   ├── data/
│   │   ├── produce.ts
│   │   └── farming.ts
│   │
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## Engineering Challenges and Solutions

| Engineering Challenge | Implemented Solution |
|---|---|
| Creating realistic onion geometry | Procedural modelling using LatheGeometry |
| Representing organic dried structures | Custom BufferGeometry and mathematical transformations |
| Creating natural-looking roots | CatmullRomCurve3 spline-based modelling |
| Coordinating 3D interactions | React state management |
| Preventing rotation during inspection | Conditional automatic rotation |
| Supporting different screen sizes | Responsive CSS and adaptive viewer dimensions |
| Maintaining consistent styling | Global CSS variables and modular stylesheets |
| Supporting additional agricultural products | Typed data structures and reusable components |
| Diagnosing image loading failures | File signature inspection and correction of mismatched image formats |
| Deploying the application | Vite production builds and Netlify hosting |

---

## Responsive Design

The application uses responsive web design techniques to accommodate different device sizes.

The implementation incorporates:

- CSS Grid.
- CSS Flexbox.
- Responsive media queries.
- Fluid container widths.
- Adaptive typography.
- Responsive image containers.
- Mobile navigation.
- Adaptive 3D viewer dimensions.

The objective is to provide a consistent user experience across desktop, tablet and mobile devices.

---

## Accessibility

Accessibility considerations include:

- Semantic HTML elements.
- Alternative text for agricultural photographs.
- Accessible navigation labels.
- Keyboard-accessible buttons and links.
- Visible keyboard focus indicators.
- ARIA attributes for mobile navigation.
- Reduced-motion CSS preferences.

Further accessibility improvements include comprehensive keyboard testing, screen reader testing and reduced-motion support for automatic 3D rotation.

Formal accessibility compliance has not yet been assessed.

---

## Performance Considerations

Real-time 3D rendering introduces additional computational requirements compared with conventional websites.

The application incorporates several performance-conscious techniques:

- Hardware-accelerated rendering through WebGL.
- Configurable device pixel ratio.
- Lazy loading of agricultural photographs.
- Asynchronous image decoding.
- WebP image assets.
- React Suspense for loading 3D content.
- Memoisation of computed geometry where appropriate.
- Vite production bundling.

Further optimisation will focus on JavaScript bundle size, texture compression, geometry complexity and adaptive rendering quality.

---

## Getting Started

Follow the instructions below to run the application locally.

### Prerequisites

Ensure the following software is installed:

- Node.js compatible with the project's Vite version.
- npm.
- Git.
- A modern browser with WebGL support.

Verify your installation:

```bash
node --version
npm --version
git --version
```

### Clone the Repository

```bash
git clone https://github.com/J-Mwaura/newgreen_farm.git
```

Navigate to the project directory:

```bash
cd newgreen_farm
```

### Install Dependencies

```bash
npm install
```

### Run the Application

Start the Vite development server:

```bash
npm run dev
```

Open the local development URL displayed in the terminal.

The default Vite development address is:

```text
http://localhost:5173
```

### Create a Production Build

```bash
npm run build
```

The production-ready application is generated in the `dist` directory.

### Preview the Production Build

```bash
npm run preview
```

This serves the generated production build locally for verification before deployment.

---

## Version Control

The project uses Git for distributed version control and GitHub for remote repository hosting.

Check the current repository status:

```bash
git status
```

Stage changes:

```bash
git add .
```

Create a descriptive commit:

```bash
git commit -m "feat: implement new application functionality"
```

Push committed changes to the configured remote branch:

```bash
git push
```

### Commit Conventions

The following commit conventions are recommended to maintain a clear development history.

| Prefix | Purpose |
|---|---|
| feat | Introduce new functionality |
| fix | Resolve a defect |
| refactor | Improve existing code structure |
| style | Update styling or formatting |
| perf | Improve application performance |
| docs | Update technical documentation |
| test | Add or update automated tests |
| chore | Update dependencies or configuration |

---

## Deployment

The application is hosted on Netlify, with source code maintained in a GitHub repository.

**Live application:**

https://newgreen-farm.netlify.app/

### Deployment Configuration

| Configuration | Value |
|---|---|
| Hosting provider | Netlify |
| Repository provider | GitHub |
| Build tool | Vite |
| Build command | npm run build |
| Publish directory | dist |
| Application type | Static frontend application |

The deployment workflow is designed to support automated builds from the configured GitHub production branch.

```mermaid
flowchart LR
    A[Local Development] --> B[Git Commit]
    B --> C[GitHub Repository]
    C --> D[Netlify Build]
    D --> E[Production Deployment]
```

---

## Testing and Quality Assurance

The development workflow includes TypeScript compilation, production build validation and manual verification of application functionality.

Manual verification covers:

- Application rendering.
- Navigation behaviour.
- Interactive 3D controls.
- Hotspot selection.
- Image loading.
- Responsive layouts.

### Planned Automated Testing

| Technology | Intended Purpose |
|---|---|
| Vitest | Unit testing |
| React Testing Library | Component and interaction testing |
| Playwright | End-to-end browser testing |
| GitHub Actions | Automated build and test validation |
| Lighthouse | Performance and accessibility auditing |

Automated test coverage and formal performance measurements will be documented once implemented.

---

## Known Limitations

- Real-time 3D rendering may require additional resources on lower-powered devices.
- JavaScript bundle size requires further optimisation.
- Some agricultural photographs are awaiting collection.
- Automated test coverage has not yet been established.
- Formal accessibility and performance audits are pending.
- The application currently operates as a standalone frontend without a dedicated backend API.

---

## Future Enhancements

### Frontend Development

- [ ] Complete agricultural photography collection.
- [ ] Add official contact information.
- [ ] Implement customer enquiry functionality.
- [ ] Improve search engine optimisation.
- [ ] Introduce additional agricultural products.
- [ ] Explore multilingual support.

### Computer Graphics

- [ ] Improve onion surface realism.
- [ ] Introduce additional procedural agricultural models.
- [ ] Implement adaptive rendering quality.
- [ ] Explore texture compression.
- [ ] Optimise geometry complexity.
- [ ] Explore GLTF and GLB model integration.

### Software Engineering

- [ ] Implement unit testing using Vitest.
- [ ] Implement React component testing.
- [ ] Introduce end-to-end testing using Playwright.
- [ ] Configure continuous integration using GitHub Actions.
- [ ] Implement JavaScript code splitting.
- [ ] Conduct Lighthouse performance audits.
- [ ] Conduct accessibility audits.
- [ ] Introduce automated regression testing.

### Backend Integration

- [ ] Explore Java Spring Boot REST API integration.
- [ ] Introduce dynamic agricultural content management.
- [ ] Explore PostgreSQL database integration.
- [ ] Develop agricultural product availability functionality.
- [ ] Explore integration with a farm management platform.

---

## Skills Demonstrated

This project demonstrates practical experience in the following software engineering disciplines:

### Frontend Engineering

- React.
- TypeScript.
- Component-based architecture.
- State management.
- Responsive web development.
- Data-driven user interfaces.

### Computer Graphics

- Three.js.
- WebGL.
- Procedural geometry generation.
- Mathematical modelling.
- Spline interpolation.
- Vertex manipulation.
- Texture mapping.
- Material configuration.
- Lighting and rendering.
- Interactive 3D visualisation.

### Software Engineering Principles

- Separation of concerns.
- Component reusability.
- Type safety.
- Modular architecture.
- Maintainability.
- Debugging and problem-solving.
- Technical documentation.

### Development and Deployment

- Git version control.
- GitHub repository management.
- Static code analysis.
- Production build tooling.
- Cloud deployment.

---

## Author

**James Mwaura**

Computer Science and Software Engineering Graduate

Technical interests include:

- Java and Spring Boot.
- Full-stack software development.
- React and TypeScript.
- Interactive 3D applications.
- Computer graphics.
- REST API development.
- Cloud-based software solutions.

**GitHub:** https://github.com/J-Mwaura

---

## Project Status

The application is under active development, with ongoing improvements to visual realism, agricultural content, accessibility, performance and software quality.

Newgreen Farm serves both as a real-world agricultural website and a practical software engineering portfolio project.

---

[Back to Top](#newgreen-farm--interactive-3d-agricultural-website)
