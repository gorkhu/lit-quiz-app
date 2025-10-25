# README.md

# Lit Protocol Quiz — Next.js + Supabase

A simple, easy-to-deploy Quiz WebApp for Lit Protocol with:
- Twitter login (via Supabase OAuth)
- 30-question quiz (Lit Protocol focused)
- Points system (+10 per correct)
- Leaderboard (public)
- Responsive UI using TailwindCSS

This repo is structured for quick deploy on Vercel. Follow the steps in **SETUP.md** below.

---

## SETUP.md

1. Create a Supabase project (https://supabase.com).
2. In Supabase > Authentication > Providers, enable **Twitter** and set your Twitter API key & secret.
   - Set Redirect URL to `https://<your-domain>/api/auth/callback` (or `http://localhost:3000` for local dev if you allow it)
3. Create a table `scores` with columns:
   - id (uuid) primary key default gen_random_uuid()
   - user_id text
   - username text
   - score int
   - updated_at timestamptz default now()
4. Copy `.env.example` to `.env.local` and fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Install & run locally:
   ```bash
   npm install
   npm run dev
   ```
6. Deploy to Vercel: set the same environment variables in Vercel project settings.

---

# package.json

{
  "name": "lit-quiz",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.0.0",
    "next": "13.5.4",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "tailwindcss": "^3.5.0"
  }
}

---

# .env.example

NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

---

# tailwind.config.js

module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}', './pages/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {} },
  plugins: [],
}

---

# postcss.config.js

module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}

---

# pages/_app.tsx

import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { createBrowserSupabaseClient } from '@supabase/supabase-js'
import { useState } from 'react'
import { SupabaseProvider } from '../supabase-provider'

export default function App({ Component, pageProps }: AppProps) {
  const [supabaseClient] = useState(() => createBrowserSupabaseClient())
  return (
    <SupabaseProvider client={supabaseClient}>
      <div className="min-h-screen bg-gray-50">
        <Component {...pageProps} />
      </div>
    </SupabaseProvider>
  )
}

---

# supabase-provider.tsx

'use client'
import React, { createContext, useContext } from 'react'
import { SupabaseClient, createClient } from '@supabase/supabase-js'

const SupabaseContext = createContext<SupabaseClient | null>(null)

export const SupabaseProvider: React.FC<{ client?: SupabaseClient; children: React.ReactNode }>=({ client, children }) => {
  const supa = client ?? createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '')
  return <SupabaseContext.Provider value={supa}>{children}</SupabaseContext.Provider>
}

export const useSupabase = () => {
  const ctx = useContext(SupabaseContext)
  if (!ctx) throw new Error('Supabase client missing')
  return ctx
}

---

# src/lib/questions.ts

export type Question = {
  id: number
  q: string
  a: string[]
  correct: number // index 0..3
}

export const QUESTIONS: Question[] = [
  { id: 1, q: 'What is Lit Protocol primarily designed for?', a: ['Cloud storage','Decentralized key management and encryption','Blockchain gaming','File sharing'], correct: 1 },
  { id: 2, q: 'What is the native programming model for Lit smart contracts?', a: ['Solidity','Rust','JavaScript / TypeScript','Python'], correct: 2 },
  { id: 3, q: 'What is Lit’s decentralized network called?', a: ['LitNet','Lit Nodes','Lit Network','LitChain'], correct: 2 },
  { id: 4, q: 'Which SDK is used to interact with the Lit Network in JavaScript?', a: ['lit-sdk','lit-js-sdk','js-lit','sdk-lit'], correct: 1 },
  { id: 5, q: 'What is Spark in the Lit ecosystem?', a: ['A social platform','Lit’s developer hub and mission system','Token launchpad','A blockchain explorer'], correct: 1 },
  { id: 6, q: 'What kind of access control does Lit provide?', a: ['Token-gated & condition-based encryption','Password-based login','Biometric-based access','Centralized admin roles'], correct: 0 },
  { id: 7, q: 'Lit Protocol enables which feature on Web3 apps?', a: ['Decentralized login and encryption','NFT trading','DAO voting','Token bridging'], correct: 0 },
  { id: 8, q: 'Lit Actions are written in which language?', a: ['Solidity','Python','JavaScript','Go'], correct: 2 },
  { id: 9, q: 'What is the main use of Lit Actions?', a: ['Run off-chain computations securely','Deploy tokens','Store NFTs','Generate liquidity'], correct: 0 },
  { id: 10, q: 'What is the main goal of Spark Missions?', a: ['Educate users and reward them for learning','Launch new nodes','Host token sales','Test network stability'], correct: 0 },
  { id: 11, q: 'Where can you find developer documentation for Lit?', a: ['litprotocol.dev','litprotocol.com/docs','spark.litprotocol.com/docs','github.com/LIT-Protocol/js-sdk'], correct: 3 },
  { id: 12, q: 'What kind of network does Lit use?', a: ['Centralized cloud','Decentralized threshold network','Layer 2 Ethereum','Hybrid PoA'], correct: 1 },
  { id: 13, q: 'Lit Protocol helps developers integrate _______ into their apps.', a: ['Encrypted compute and key management','DeFi swaps','NFT minting','Staking pools'], correct: 0 },
  { id: 14, q: 'Which blockchain(s) can Lit Protocol integrate with?', a: ['Only Ethereum','Multichain support','Only Solana','Only Polygon'], correct: 1 },
  { id: 15, q: 'Spark Missions reward users with:', a: ['Tokens or points','NFTs only','Gas refunds','Testnet ETH'], correct: 0 },
  { id: 16, q: 'What’s the main GitHub repository for Lit’s JS SDK?', a: ['github.com/LIT-Protocol/js-sdk','github.com/lit/js','gitlab.com/lit','github.com/litprotocol/sdk'], correct: 0 },
  { id: 17, q: 'What’s the purpose of “Access Control Conditions” in Lit?', a: ['Define rules for who can decrypt data','Change blockchain states','Manage token prices','Create wallets'], correct: 0 },
  { id: 18, q: 'What type of encryption standard does Lit use?', a: ['RSA only','AES with threshold decryption','SHA256','None'], correct: 1 },
  { id: 19, q: 'Lit Nodes work together to:', a: ['Store NFTs','Perform distributed key generation','Mine tokens','Run validator pools'], correct: 1 },
  { id: 20, q: 'Lit’s decentralized auth replaces what?', a: ['OAuth2 and centralized logins','Token bridges','Smart contract wallets','API keys'], correct: 0 },
  { id: 21, q: 'Which wallet connection is compatible with Lit?', a: ['MetaMask','Phantom','Rainbow','All of the above'], correct: 3 },
  { id: 22, q: 'Spark Missions are available at:', a: ['https://litprotocol.com','https://x.com/LitProtocol','https://spark.litprotocol.com','https://github.com/LIT-Protocol/js-sdk'], correct: 2 },
  { id: 23, q: 'What is “Programmable Encryption” in Lit?', a: ['Encryption logic embedded in code','Random encryption','Hardware encryption','Manual keys'], correct: 0 },
  { id: 24, q: 'Can Lit be used for NFT-gated content?', a: ['Yes','No','Only on testnet','Only with a paid plan'], correct: 0 },
  { id: 25, q: 'What is one key benefit of using Lit in Web3 social apps?', a: ['Encrypt DMs and profiles','Faster RPC calls','Lower gas fees','Auto-mint NFTs'], correct: 0 },
  { id: 26, q: 'Who controls decryption keys in Lit?', a: ['Individual users','Lit Network nodes collectively','Project admin','Centralized key vault'], correct: 1 },
  { id: 27, q: 'What is Lit’s approach to privacy?', a: ['On-chain computation of private data','Off-chain threshold cryptography','No privacy focus','Only IP masking'], correct: 1 },
  { id: 28, q: 'Can developers use Lit without running a node?', a: ['Yes','No','Only with paid node','Only on mainnet'], correct: 0 },
  { id: 29, q: 'Lit Protocol bridges Web2 and Web3 through:', a: ['Decentralized identity and access control','Token launches','AI integrations','Web hosting'], correct: 0 },
  { id: 30, q: 'What’s the Lit Protocol slogan conceptually?', a: ['"Encrypt the internet"','"Powering access control for Web3"','"Own your data"','"The decentralized encryption layer for Web3"'], correct: 3 },
]

---

# components/QuestionCard.tsx

import React from 'react'
import { Question } from '../src/lib/questions'

export default function QuestionCard({ q, onAnswer }: { q: Question; onAnswer: (correct: boolean) => void }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">{q.id}. {q.q}</h3>
      <div className="grid gap-3">
        {q.a.map((opt, i) => (
          <button key={i} onClick={() => onAnswer(i === q.correct)} className="text-left p-3 rounded border hover:bg-gray-50">
            <span className="mr-3 font-medium">{String.fromCharCode(65 + i)}.</span>{opt}
          </button>
        ))}
      </div>
    </div>
  )
}

---

# pages/index.tsx

import Link from 'next/link'
import { useSupabase } from '../supabase-provider'
import { useEffect, useState } from 'react'

export default function Home() {
  const supabase = useSupabase()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    supabase.auth.getUser().then(r => setUser(r.data.user))
    const { data: sub } = supabase.auth.onAuthStateChange((_event, sess) => {
      setUser(sess?.user ?? null)
    })
    return () => sub?.subscription?.unsubscribe()
  }, [supabase])

  const signIn = async () => {
    await supabase.auth.signInWithOAuth({ provider: 'twitter' })
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  return (
    <main className="container mx-auto p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Lit Protocol Quiz</h1>
        <div>
          {user ? (
            <div className="flex items-center gap-3">
              <span>{user.user_metadata?.full_name || user.email || user.id}</span>
              <button onClick={signOut} className="px-3 py-1 bg-red-500 text-white rounded">Sign out</button>
            </div>
          ) : (
            <button onClick={signIn} className="px-4 py-2 bg-blue-600 text-white rounded">Login with Twitter</button>
          )}
        </div>
      </div>

      <section className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold">How it works</h2>
          <ol className="list-decimal pl-6 mt-3 space-y-2">
            <li>Login with Twitter</li>
            <li>Take the 30-question quiz</li>
            <li>Each correct answer = <strong>10 points</strong></li>
            <li>Submit score to leaderboard</li>
          </ol>
          <div className="mt-4 flex gap-3">
            <Link href="/quiz"><a className="px-4 py-2 bg-green-600 text-white rounded">Start Quiz</a></Link>
            <Link href="/leaderboard"><a className="px-4 py-2 bg-gray-200 rounded">Leaderboard</a></Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold">About</h2>
          <p className="mt-3">This quiz tests knowledge of Lit Protocol (Spark, js-sdk, access control, encryption patterns). Use it to onboard your team — scores are public on the leaderboard.</p>
        </div>
      </section>
    </main>
  )
}

---

# pages/quiz.tsx

import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import QuestionCard from '../components/QuestionCard'
import { QUESTIONS } from '../src/lib/questions'
import { useSupabase } from '../supabase-provider'

export default function QuizPage() {
  const router = useRouter()
  const supabase = useSupabase()
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    supabase.auth.getUser().then(r => setUser(r.data.user))
  }, [supabase])

  const handleAnswer = (correct: boolean) => {
    if (correct) setScore(s => s + 10)
    if (index + 1 >= QUESTIONS.length) setCompleted(true)
    else setIndex(i => i + 1)
  }

  const submitScore = async () => {
    if (!user) return alert('Please login first')
    const payload = { user_id: user.id, username: user.user_metadata?.screen_name || user.user_metadata?.name || 'anon', score }
    await supabase.from('scores').upsert(payload, { onConflict: 'user_id' })
    router.push('/leaderboard')
  }

  if (completed) {
    return (
      <main className="container mx-auto p-6">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-bold">Quiz completed!</h2>
          <p className="mt-3">Your score: <strong>{score}</strong></p>
          <div className="mt-4 flex gap-3">
            <button onClick={() => { setIndex(0); setScore(0); setCompleted(false) }} className="px-4 py-2 bg-gray-200 rounded">Retake</button>
            <button onClick={submitScore} className="px-4 py-2 bg-blue-600 text-white rounded">Submit to Leaderboard</button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">Question {index + 1} / {QUESTIONS.length}</h1>
        <div>Score: <strong>{score}</strong></div>
      </div>
      <QuestionCard q={QUESTIONS[index]} onAnswer={handleAnswer} />
    </main>
  )
}

---

# pages/leaderboard.tsx

import { useEffect, useState } from 'react'
import { useSupabase } from '../supabase-provider'

export default function Leaderboard() {
  const supabase = useSupabase()
  const [rows, setRows] = useState<any[]>([])

  useEffect(() => {
    fetchScores()
    const channel = supabase.channel('public:scores')
    // Optional: setup realtime listener using Supabase Realtime or Edge functions if configured
    return () => { channel.unsubscribe() }
  }, [supabase])

  const fetchScores = async () => {
    const { data } = await supabase.from('scores').select('*').order('score', { ascending: false })
    setRows(data ?? [])
  }

  return (
    <main className="container mx-auto p-6">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold">Leaderboard</h2>
        <p className="text-sm text-gray-500">Public leaderboard — everyone can view ranks</p>
        <div className="mt-4">
          <table className="w-full table-auto">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2">Rank</th>
                <th>Username</th>
                <th>Score</th>
                <th>Updated</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.id} className="border-b">
                  <td className="py-2">{i + 1}</td>
                  <td>{r.username}</td>
                  <td>{r.score}</td>
                  <td>{new Date(r.updated_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}

---

# styles/globals.css

@tailwind base;
@tailwind components;
@tailwind utilities;

body { @apply bg-gray-50 text-gray-900 }

---

# NOTES

- This is a minimal working prototype. For production, add input validation, rate-limiting, and stronger upsert logic so users can't spam scores.
- Supabase `upsert` uses `onConflict: 'user_id'` to update existing users; ensure your `scores` table has a unique constraint on `user_id`.
- If you prefer not to use Supabase, swap in Firebase or a simple serverless function + Postgres.

---

# Quick deploy checklist

1. Create Supabase project & enable Twitter Oauth
2. Create `scores` table and add unique constraint on user_id
3. Set env vars in Vercel
4. Deploy


