import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "Dubai Coin Ecosystem",
    description:
      "A comprehensive Solana-based Web3 ecosystem built with MERN stack and Rust Anchor framework. Includes a Token 22 staking site, NFT marketplace, pre-sale platform, and DAO site. Currently developing a Launchpad project to expand the ecosystem.",
    tags: ["Solana", "Rust", "Anchor", "MERN", "Web3"],
    url: "https://benxchain.com/",
  },
  {
    id: "proj-2",
    title: "NFT Marketplace",
    description:
      "A web-based site where users can create NFT, buy or sell their NFT with their token and can check how many NFTs they have in their wallet, and can bid on any NFT. Site built in React.js, Node.js, JavaScript, RUST, Solidity and tested with Postman.",
    tags: ["React", "Node.js", "Solana", "EVM", "Rust", "Solidity"],
    url: "#",
  },
  {
    id: "proj-3",
    title: "Twitter Shilling",
    description:
      "Twitter-based platform where users can buy or sell engagement actions such as retweets, likes, and shares on posts. The entire system is built on the EVM blockchain, ensuring transparency, decentralization, and secure transactions.",
    tags: ["EVM", "Solidity", "Web3", "Twitter API", "Blockchain"],
    url: "#",
  },
  {
    id: "proj-4",
    title: "HNW dApp",
    description:
      "Enhanced the Refinery Module, focusing on refining its functionality and integrating smart contracts. Optimized function calls and bug fixes, notably improving the filter card design. Fostered user engagement and financial participation by ensuring a streamlined user interface and seamless functionality.",
    tags: ["DeFi", "Smart Contracts", "React", "UI/UX"],
    url: "#",
  },
  {
    id: "proj-5",
    title: "ShitCoinX",
    description:
      "Built a MERN-based token swap platform enabling users to exchange Ethereum and Polygon tokens for brand coupons (e.g., Nike). Integrated Solidity smart contracts, web3, and Etherscan/Polygonscan APIs to ensure secure, transparent transactions with a user-friendly interface.",
    tags: ["MERN", "Solidity", "Web3", "Ethereum", "Polygon"],
    url: "https://shitcoinx.gitbook.io/docs",
  },
  {
    id: "proj-6",
    title: "TrustCoin Dapp",
    description:
      "Decentralized app where users can exchange their tokens, buy tokens, and create their blockchain account and handle them.",
    tags: ["Web3", "Blockchain", "Smart Contracts", "React"],
    url: "#",
  },
  {
    id: "proj-7",
    title: "Gamma R&D (E-shopping site)",
    description:
      "E-shopping site where users can buy or purchase clothes with ERC20 tokens or ERC721/1155 tokens (NFTs) where users connect their wallet and check the Token balance then purchase the items.",
    tags: ["E-commerce", "ERC20", "ERC721", "NFT", "Web3"],
    url: "#",
  },
  {
    id: "proj-8",
    title: "ValueConn Project",
    description:
      "A MERN stack application with TypeScript, designed for content creators and users. Content creators can sell their content on the platform, with payments handled securely via Stripe Connect. The platform facilitates a split of purchase amounts between the admin and content creators, and supports group join referrals.",
    tags: ["MERN", "TypeScript", "Stripe", "Content Platform"],
    url: "https://valueconn.com/",
  },
  {
    id: "proj-9",
    title: "Serverless Project",
    description:
      "A MERN stack application leveraging AWS Serverless and Cognito. The admin manages user creation and project assignments via AWS Cognito. Users can upload IFC files, which are then processed by an ECS service running a Python script. The script generates a PDF result file, which is returned to the user. Admins can generate reports and update project statuses.",
    tags: ["AWS Lambda", "AWS Amplify", "AWS Cognito", "ECS", "Serverless"],
    url: "#",
  },
];
