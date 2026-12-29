import type { ReactNode } from 'react'
import { routes } from '@/shared/config/routes'
import { AgentPage, HaiPage, McpPage } from './AiPages'
import { AppPage } from './AppPage'
import { agent, hai, mcp } from './data/ai'
import { activeAnts, amazonNotes, convertNotes, hyperPos, volumetricPackage } from './data/solutions'
import { hyperLook, hyperStock, revolutionizing } from './data/apps'
import { HyperLookPage } from './HyperLookPage'
import { HyperStockPage } from './HyperStockPage'
import { MacroPage } from './MacroPage'
import { RevolutionizingPage } from './RevolutionizingPage'

interface SolutionPage {
  slug: string
  metaTitle: string
  metaDescription: string
  content: ReactNode
}

const linnworks = [{ label: 'Linnworks', href: routes.linnworks }]

/** The pages that sit directly under Linnworks, outside any category. */
export const solutionPages: SolutionPage[] = [
  { ...hyperStock, content: <HyperStockPage /> },
  { ...revolutionizing, content: <RevolutionizingPage /> },
  { ...hyperLook, content: <HyperLookPage /> },
  { ...amazonNotes, content: <AppPage page={amazonNotes} /> },
  { ...convertNotes, content: <MacroPage page={convertNotes} parents={linnworks} /> },
  { ...activeAnts, content: <AppPage page={activeAnts} /> },
  { ...hyperPos, content: <AppPage page={hyperPos} /> },
  { ...volumetricPackage, content: <MacroPage page={volumetricPackage} parents={linnworks} /> },
  { ...hai, content: <HaiPage /> },
  { ...agent, content: <AgentPage /> },
  { ...mcp, content: <McpPage /> },
]
