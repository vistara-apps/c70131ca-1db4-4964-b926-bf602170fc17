# AI Resume Tailor & Verifier

A Next.js Base Mini App for optimizing resumes with AI and building verifiable onchain professional credentials.

## Features

- **Instant Resume Preview**: Upload resume and job description for immediate analysis
- **Keyword Optimization**: AI-powered keyword matching and suggestions
- **Skill Endorsements**: Create Farcaster Frames for skill endorsements
- **Tokenized Credentials**: Earn ERC-721 badges on Base for achievements
- **Gasless Transactions**: Powered by Coinbase Developer Platform Paymaster
- **Farcaster Integration**: Share achievements and get endorsed by your network

## Tech Stack

- Next.js 15 with App Router
- React 19
- OnchainKit for Base integration
- Farcaster Frame SDK
- Tailwind CSS
- TypeScript

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Add your Coinbase Developer Platform API key to `.env.local`:
```
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── layout.tsx          # Root layout with providers
├── page.tsx            # Home page
├── optimize/           # Resume optimization page
├── skills/             # Skills & endorsements page
├── profile/            # User profile page
└── providers.tsx       # OnchainKit provider setup

components/
├── Header.tsx          # Navigation header
├── Hero.tsx            # Hero section
├── Features.tsx        # Features showcase
├── HowItWorks.tsx      # Process explanation
├── OptimizeResume.tsx  # Resume optimization interface
├── SkillEndorsements.tsx # Skills management
└── ProfileView.tsx     # User profile display
```

## Base Mini App Integration

This app uses:
- OnchainKit for wallet connection and transactions
- Farcaster Frame SDK for social features
- Base blockchain for credential storage
- CDP Paymaster for gasless transactions

## License

MIT
