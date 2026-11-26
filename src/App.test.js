import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";
import { SERVICES, SKILLS_CATEGORIZED, PROJECTS, CERTIFICATES, EDUCATION } from "./data/portfolioData";

let mockReducedMotion = false;

beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query) => ({
      matches: query.includes("prefers-reduced-motion") ? mockReducedMotion : false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });

  global.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  global.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  if (!HTMLDialogElement.prototype.showModal) {
    HTMLDialogElement.prototype.showModal = function showModal() {
      this.open = true;
    };
  }
  if (!HTMLDialogElement.prototype.close) {
    HTMLDialogElement.prototype.close = function close() {
      this.open = false;
    };
  }
});

beforeEach(() => {
  mockReducedMotion = false;
  window.localStorage.clear();
  document.documentElement.classList.remove("dark", "light");
});

test("preserves all personal data, services, skills, experience, projects, certs, and education", async () => {
  render(<App />);

  expect(screen.getAllByText(/Rithwik Srivastav/i).length).toBeGreaterThan(0);
  expect(screen.getAllByRole("link", { name: /Resume/i })[0]).toHaveAttribute(
    "href",
    "/Rithwik_software_engineer.pdf"
  );

  for (const service of SERVICES) {
    expect(screen.getAllByText(service.title).length).toBeGreaterThan(0);
  }

  for (const cat of SKILLS_CATEGORIZED) {
    expect(screen.getByRole("tab", { name: cat.category })).toBeInTheDocument();
  }

  expect(screen.getByText(/GISFY Pvt\. Ltd\./i)).toBeInTheDocument();
  expect(screen.getByText(/Quality Thoughts Pvt\. Ltd/i)).toBeInTheDocument();

  for (const project of PROJECTS) {
    expect((await screen.findAllByText(project.title)).length).toBeGreaterThan(0);
  }

  for (const cert of CERTIFICATES) {
    expect((await screen.findAllByText(cert.name)).length).toBeGreaterThan(0);
  }

  for (const edu of EDUCATION) {
    expect((await screen.findAllByText(edu.school)).length).toBeGreaterThan(0);
  }
});

test("supports category filtering, case study modal, certificate modal, and dark mode", async () => {
  render(<App />);

  // Theme toggle
  const toggleBtn = screen.getByRole("button", { name: /Switch to dark mode/i });
  fireEvent.click(toggleBtn);
  expect(document.documentElement.classList.contains("dark")).toBe(true);

  // Skill filter tab
  fireEvent.click(screen.getByRole("tab", { name: "Cloud" }));
  expect(screen.getByText(/Amazon Web Services \(EKS, EC2, S3, IAM, CloudWatch\)/i)).toBeInTheDocument();

  // Hero CTA & Contact heading
  expect(screen.getByRole("link", { name: /Explore My Work/i })).toHaveAttribute("href", "#projects");
  expect(screen.getByRole("heading", { name: /Let's build something meaningful\./i })).toBeInTheDocument();

  // Open project case study dialog
  const caseStudyBtns = await screen.findAllByRole("button", { name: /Read Case Study/i });
  fireEvent.click(caseStudyBtns[0]);
  expect(screen.getByText(/System Architecture/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Close project case study/i })).toBeInTheDocument();

  // Open certificate lightbox dialog
  const openCertBtn = await screen.findByRole("button", { name: /Open Full Preview/i });
  fireEvent.click(openCertBtn);
  expect(screen.getByText(/Verified Credential Document/i)).toBeInTheDocument();
});

test("validates contact form only after blur or submit attempt and supports mobile drawer", async () => {
  render(<App />);

  // Mobile drawer open & close
  const menuBtn = screen.getByRole("button", { name: /Open navigation menu/i });
  fireEvent.click(menuBtn);
  expect(screen.getByLabelText(/Mobile navigation drawer/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /Close menu/i }));

  // Contact validation: no premature errors before interaction
  expect(screen.queryByText(/Please enter your name\./i)).not.toBeInTheDocument();

  const emailInput = screen.getByLabelText(/Your Email/i);
  fireEvent.change(emailInput, { target: { value: "not-an-email" } });
  expect(screen.queryByText(/Enter an email address in the format/i)).not.toBeInTheDocument();

  fireEvent.blur(emailInput);
  expect(screen.getByText(/Enter an email address in the format/i)).toBeInTheDocument();

  const submitBtn = screen.getByRole("button", { name: /Send Message via Email/i });
  fireEvent.click(submitBtn);
  expect(screen.getAllByText(/Please enter your name\./i).length).toBeGreaterThan(0);

  await screen.findByText(/Trinity College of Engineering and Technology/i);
});

test("respects prefers-reduced-motion by rendering static fallbacks", async () => {
  mockReducedMotion = true;
  render(<App />);

  expect(screen.queryByRole("button", { name: /Pause Motion/i })).not.toBeInTheDocument();
  expect((await screen.findAllByText(/DRUPAL: SHOC/i)).length).toBeGreaterThan(0);
});
