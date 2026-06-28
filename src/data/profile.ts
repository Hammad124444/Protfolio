import type { Profile } from "@/types";
import ProfilePicture from "./Profile.png";

export const profile: Profile = {
  name: "Hammad Shabir",
  firstName: "Hammad",
  lastName: "Shabir",
  title: "Full-Stack Engineer | Web3 & Blockchain Architect | AWS Serverless Specialist",
  headline: {
    line1: "Building scalable",
    line2Prefix: "between",
    line2Highlight: "web2",
    line3: "& web3 ecosystems",
  },
  summary:
    "I help startups and businesses transform ideas into high-performance web, mobile, and Web3 products. From intuitive user interfaces to scalable backend systems and smart contracts, I build solutions that are secure, reliable, and ready for growth..",
  email: "hh2714187@gmail.com",
  location: "Lahore, Pakistan",
  avatar: ProfilePicture || "https://avatars.githubusercontent.com/u/2714187?v=4",
  availableLabel: "Open to Opportunities",
  stats: [
    { value: "6+", label: "Years of Experience" },
    { value: "30+", label: "Projects Delivered" },
    { value: "7+", label: "Awards Won" },
  ],
  aboutHeadline:
    "Full-Stack Engineer specializing in Web3 ecosystems and AWS serverless architectures.",
  aboutParagraphs: [
    {
      text: "I'm Hammad Shabir, a Full-Stack Engineer with expertise in Web3 ecosystems (Solana & EVM), blockchain development, smart contracts, and decentralized applications. I excel in building production-grade backend systems using AWS serverless architectures.",
      boldParts: ["Hammad Shabir"],
    },
    {
      text: "I've worked with Hivellos, Project Seed, Myro, HNW, and ShitCoinX — building NFT marketplaces, cross-chain bridges, DeFi protocols, and hybrid Web2/Web3 applications with secure authentication.",
      boldParts: ["Hivellos", "Project Seed", "Myro", "HNW", "ShitCoinX"],
    },
    {
      text: "My work spans Solana and EVM blockchains, MERN and Next.js stacks, AWS Lambda and Amplify, and secure authentication with AWS Cognito. I'm passionate about delivering high-quality, innovative solutions in fast-paced environments.",
      boldParts: ["Solana", "EVM", "MERN", "Next.js", "AWS Lambda", "AWS Cognito"],
    },
  ],
  skillTags: [
    "JavaScript",
    "TypeScript",
    "Rust",
    "Solidity",
    "React JS",
    "Next JS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Solana",
    "EVM",
    "Anchor (Rust)",
    "Layer Zero",
    "Smart Contracts",
    "AWS Lambda",
    "AWS Amplify",
    "AWS Cognito",
    "Serverless Architecture",
  ],
  highlights: [
    {
      icon: "⛓️",
      title: "Web3 & Blockchain Expert",
      description:
        "Specializing in Solana and EVM ecosystems, smart contracts, DeFi protocols, and decentralized applications with security-first principles.",
    },
    {
      icon: "☁️",
      title: "AWS Serverless Architect",
      description:
        "Building production-grade backend systems using AWS Lambda, Amplify, and Cognito for secure authentication in hybrid Web2/Web3 applications.",
    },
    {
      icon: "🎯",
      title: "Full Stack Development",
      description:
        "Expertise in MERN and Next.js stacks, building complete solutions from database design and APIs to polished frontends.",
    },
    {
      icon: "🏆",
      title: "Award-Winning Engineer",
      description:
        "Received 7+ consecutive awards (Employee of the Month, Rising Star, Best Performance of the Year, Best Team Player) for outstanding contributions.",
    },
  ],
  openToWorkRoles: [
    "Full Stack Engineer",
    "Blockchain Developer",
    "Smart Contract Engineer",
    "Web3 Developer",
    "AWS Serverless Architect",
  ],
  contactHeading: "Let's connect and build something awesome.",
  contactDescription:
    "Whether you need a full-stack engineer, blockchain specialist, or AWS serverless architect for your next project — I'd love to hear from you.",
  socialLinks: [
    {
      name: "LinkedIn",
      handle: "Hammad Shabir",
      url: "https://linkedin.com/in/hammad-shabir-330418146",
      icon: "in",
    },
    {
      name: "Email",
      handle: "hh2714187@gmail.com",
      url: "mailto:hh2714187@gmail.com",
      icon: "✉",
    },
    {
      name: "Phone",
      handle: "+92 3160411646",
      url: "tel:+923160411646",
      icon: "📞",
    },
  ],
};
