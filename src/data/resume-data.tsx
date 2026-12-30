import {
  ConsultlyLogo,
  JojoMobileLogo,
  ParabolLogo,
} from "@/images/logos";
import { GitHubIcon, LinkedInIcon, XIcon, CVIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Carlos Marí Noguera",
  initials: "CMN",
  location: "Atlanta, GA, USA, ET",
  locationLink: "https://www.google.com/maps/place/Atlanta,+GA",
  about:
    "Electronics & Machine Learning Engineer · MS ECE, Georgia Tech",
  summary:
    "Engineer with graduate study in ECE at Georgia Tech and telecommunication engineering at Comillas ICAI. My research applies machine learning where data is sensitive, from privacy-preserving federated learning to AI for health. I also work at the hardware level: RTL design in VHDL, cleanroom microelectronics and lab bench work. Most recently I was a Product Engineer at Invopop (YC 23), writing Go for e-invoicing integrations.",
  avatarUrl: "https://avatars.githubusercontent.com/u/97597629?v=4",
  personalWebsiteUrl: "carlosmari.com",
  contact: {
    email: "carlosmari@utexas.edu",
    
    social: [
      {
        name: "GitHub",
        url: "https://github.com/CarlosMari",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/carlos-mar%C3%AD-noguera",
        icon: LinkedInIcon,
      },
      {
        name: "X",
        url: "https://twitter.com/_carlosmn",
        icon: XIcon,
      },
      {
        name: "CV",
        url: "./resume.pdf",
        icon: CVIcon,
      },
    ],
  },
  education: [
    {
      school: "Georgia Institute of Technology",
      degree: "MSc in Electrical and Computer Engineering, Thesis Option",
      gpa: "4.0",
      coursework: "Thesis: Privacy-Personalization Trade-off in Federated Learning. Coursework: Microelectronics, Optoelectronics, Advanced Wireless Networks",
      start: "2025",
      end: "2026",
    },
    {
      school: "Universidad Pontificia de Comillas ICAI",
      degree: "MSc in Telecommunication Engineering",
      gpa: "",
      coursework: "",
      start: "2024",
      end: "2026",
    },

    {
      school: "Universidad Pontificia de Comillas ICAI",
      degree: "Bachelor's Degree in Telecommunication Technologies Engineering",
      gpa: "Grade: 7.9/10",
      coursework: "Coursework: Algorithms, Digital Systems I, Digital Systems II, Software Engineering, Signals and Systems, Communication Theory, Radiation and Propagation, Electromagnetic Fields",
      start: "2020",
      end: "2024",
    },
    {
      school: "The University of Texas at Austin",
      degree: "Bachelor's Degree in Electrical and Computer Engineering (Exchange)",
      gpa: "GPA: 3.92",
      coursework: "Coursework: Digital Image Processing, Edge AI, Reinforcement Learning, Probability and Random Processes",
      start: "2023",
      end: "2024",
    },
  ],
  work: [
    {
      company: "Invopop (YC 23)",
      link: "https://invopop.com",
      badges: [],
      title: "Product Engineer",
      start: "May 2026",
      end: "July 2026",
      description:
        "Led the integration of NemHandel, Denmark's national e-invoicing network, into Invopop's platform, written in Go. Triaged and fixed customer support issues across the Go and Python codebases.",
    },
    {
      company: "OLIVES Lab, Georgia Tech",
      link: "https://alregib.ece.gatech.edu",
      badges: [],
      title: "Graduate Researcher",
      start: "2025",
      end: "2026",
      description:
        "Research on federated learning for seismic interpretation, published at IMAGE 2026. Master's thesis on the privacy-personalization trade-off in federated learning.",
    },
    {
      company: "Instituto de Investigación Tecnológica",
      link: "https://www.iit.comillas.edu",
      badges: [],
      title: "Research Assistant",
      start: "Sept 2024",
      end: "December 2025",
      description:
        "Research on the use of autoencoders and diffusion in timeseries forecasting",
    },

    {
      company: "Tower Consultores",
      link: "https://www.towerconsultores.com/en/home/",
      badges: [],
      title: "Summer Intern",
      logo: ParabolLogo,
      start: "Jun 2023",
      end: "July 2023",
      description:
        "Worked on full stack development and business intelligence",
    },
    {
      company: "Universidad Pontificia de Comillas ICAI",
      link: "https://comillas.edu/",
      badges: [],
      title: "Collaborator Student",
      logo: JojoMobileLogo,
      start: "Sept 2022",
      end: "May 2023",
      description:
        "Worked on the development of internal tools to aid the universities international department",
    },
  ],
  skills: [
    "Python",
    "Pytorch",
    "Tensorflow",
    "C",
    "Java",
    "VHDL",
    "JavaScript",
    "ONNX",
    "Go",
    "FastAPI",
    "C++",
    "CUDA",
    "MATLAB",
    "SQL",
    "Docker",
    "FPGA",
  ],
  languages: ["Spanish (native)", "Catalan (native)", "English (C2)"],
  research: [
    {
      title: "Privacy-Personalization Trade-off in Federated Learning",
      venue: "MS Thesis · Georgia Tech, OLIVES Lab",
      description:
        "Personalized federated learning for cross-silo seismic interpretation when the parties don't trust each other. Combines split learning, knowledge personalization and information-bottleneck / differential-privacy defenses, and measures leakage against feature-inversion attacks.",
    },
    {
      title: "AI for Health",
      venue: "MSc Thesis (TFM) · Comillas ICAI",
      description:
        "Master's thesis in telecommunication engineering applying machine learning to healthcare. Defense scheduled for January 2027.",
    },
    {
      title: "The Effectiveness of Federated Learning in Seismic Interpretation",
      venue: "IMAGE 2026",
      description:
        "Studies whether federated training can match centralized models for seismic segmentation while keeping each survey's data private.",
      link: "https://alregib.ece.gatech.edu/image-2026-papers/the-effectiveness-of-federated-learning-in-seismic-interpretation/",
    },
  ],
  electronics: [
    {
      title: "RISC32 CPU in VHDL",
      area: "Digital design / RTL",
      description:
        "Designed the datapath and control logic of a 32-bit RISC processor at register-transfer level and verified instruction execution in simulation. Also programmed FPGAs.",
    },
    {
      title: "Cleanroom & LED Fabrication",
      area: "Microelectronics / optoelectronics",
      description:
        "Hands-on cleanroom work in a Georgia Tech microelectronics lab, including LED manufacturing, alongside graduate coursework in optoelectronics.",
    },
    {
      title: "Analog & Transistor-Level Circuits",
      area: "Analog / IC design",
      description:
        "Transistor-level and IC design labs, AM radio receivers, and bench work with oscilloscopes, spectrum analyzers and SMT soldering.",
    },
    {
      title: "Yagi-Uda Antenna & PRIME PLC",
      area: "RF / DSP",
      description:
        "Characterized a Yagi-Uda antenna with S-parameters, and implemented the PRIME powerline communication standard in MATLAB.",
    },
    {
      title: "Machine Learning on Edge Hardware",
      area: "Embedded · UT Austin",
      description:
        "Deployed ONNX models on Raspberry Pi and Odroid boards under latency and power constraints. Placed 1st in class.",
    },
  ],
  projects: [
    {
      title: "sop-runtime: Reliable LLM Agents from YAML Procedures",
      techStack: [
        "Python",
        "FastAPI",
        "LLMs",
      ],
      description: "YAML-defined procedures for LLM agents: code enforces identity checks, confirmations and data access; the model only reads and phrases. Guardrails, journey tests and pass^k evals.",
      logo: ConsultlyLogo,
      link: {
        label: "sop-runtime",
        href: "https://github.com/CarlosMari/sop-runtime",
      },
    },
    {
      title: "Timeseries forecasting",
      techStack: [
        "PyTorch",
        "Python",
      ],
      description: "Use of autoencoders and diffusion to forecast timeseries",
      logo: ConsultlyLogo,
      link: {
        label: "Autoencoders",
        href: "https://github.com/CarlosMari/TimeSeries",
      },
    },

    {
      title: "Neural Network Library from Scratch [WIP]",
      techStack: [
        "C++",
        "CUDA",
      ],
      description: "Developed a bare C++ neural network library to learn about C++ and CUDA integrations",
      logo: ConsultlyLogo,
      link: {
        label: "neuralc",
        href: "https://github.com/CarlosMari/neuralc/",
      },
    },

    {
      title: "Diffusion Model from Scratch",
      techStack: [
        "PyTorch",
        "Python",
      ],
      description: "Developed a diffusion model based on the UNet architecture from scratch to generate movie posters.",
      logo: ConsultlyLogo,
      link: {
        label: "MovieGen",
        href: "https://github.com/anforsm/movie-diffusion/",
      },
    },

    {
      title: "Federated Learning Framework",
      techStack: [
        "PyTorch",
        "Python",
      ],
      description: "Capstone project: a hierarchical federated learning framework built on Flower.",
      logo: ConsultlyLogo,
      link: {
        label: "FL Framework",
        href: "https://github.com/rmahendra9/EE364D",
      },
    },

    {
      title: "CFR-RL Generalization",
      techStack: [
        "PyTorch",
        "Python",
      ],
      description: "Research on the use of Reinforcement Learning for Network Optimization. Based on the CFR-RL algorithm working on a model that is able to generalize to any topology.",
      logo: ConsultlyLogo,
      link: {
        label: "Generalized CFR-RL",
        href: "https://github.com/CarlosMari/CFR-RL",
      },
    },
 
   ],
} as const;
