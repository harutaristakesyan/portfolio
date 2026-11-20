/** Public profile and CV-backed experience. */
export const site = {
  name: "Harut Aristakesyan",
  fullName: "Harutyun Aristakesyan",
  title: "Lead Software Engineer | Java, Spring Boot & AWS",
  description:
    "Lead software engineer in Yerevan. I build Java and Spring Boot services, event-driven systems and TypeScript backends on AWS. Explore my projects, code and CV.",
  email: "aristakesyan@harut.dev",
  linkedin: "https://www.linkedin.com/in/harutaristakesyan/",
  github: "https://github.com/harutaristakesyan",
  repo: "https://github.com/harutaristakesyan/portfolio",
  cv: "/resume.pdf",
  location: "Yerevan, Armenia",
} as const;

export const javaSample = "https://github.com/harutaristakesyan/compliance-case-service";
export const redeliveryTest = `${javaSample}/blob/main/src/test/java/com/aristakesyan/compliance/infrastructure/messaging/DocumentAttachedListenerIT.java`;

export const experience = [
  {
    role: "Lead Software Engineer",
    company: "EPAM Systems",
    period: "Jul 2022 – present",
    summary:
      "I lead Java services that handle over a million requests a day. I helped move a legacy platform to AWS and automated builds, tests and deployment, bringing release cycles down from days to under an hour. I also mentor engineers and lead design reviews.",
  },
  {
    role: "Senior Software Engineer",
    company: "IUNetworks (contract)",
    period: "Aug 2021 – May 2023",
    summary:
      "I replaced synchronous calls between Spring Boot services with Kafka and ActiveMQ messaging. Profiling the application and tuning its database queries cut processing time by about 40%.",
  },
  {
    role: "Java Software Engineer",
    company: "Upwork (freelance)",
    period: "Dec 2020 – 2024",
    summary:
      "I built Spring Boot and Micronaut APIs for international clients, worked with them on requirements and stayed involved through releases and production support.",
  },
  {
    role: "Java Backend Developer",
    company: "ITHD",
    period: "Jul 2019 – Dec 2020",
    summary:
      "I built REST APIs with Spring Boot and Hibernate and introduced automated tests with JUnit and Mockito.",
  },
] as const;

export const stack = [
  {
    group: "Backend architecture",
    items: "Java, Spring Boot, Micronaut, TypeScript, Node.js, domain-driven design, REST and gRPC",
  },
  {
    group: "Messaging & data",
    items: "Kafka, ActiveMQ, SQS, PostgreSQL, MySQL, MongoDB, DynamoDB and transactional outboxes",
  },
  {
    group: "Cloud & delivery",
    items:
      "AWS Lambda, API Gateway, Aurora, CloudFront, CDK, SST, Docker, Kubernetes and GitHub Actions",
  },
  {
    group: "Testing",
    items:
      "JUnit, Mockito, Testcontainers, integration tests, contract tests and architecture tests",
  },
  {
    group: "Web & mobile",
    items: "React, Next.js, Angular, Astro, SwiftUI, Core Data and CloudKit",
  },
  {
    group: "Working languages",
    items: "English (professional), Russian (fluent) and Armenian (native)",
  },
] as const;
