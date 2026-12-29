import type { ReactNode } from 'react'
import { routes, type RoutePath } from '@/shared/config/routes'
import { ConnectScene, InStepScene, ReviewScene, RulesScene, SameWayScene, SetupCheckScene, SmoothRunScene } from './serviceScenes'
import { TeamScene } from './team'

interface Drawings {
  top: ReactNode
  outcomes: ReactNode
  unsure?: ReactNode
  team: ReactNode
}

/** The drawings of each service page, by its address. */
export const servicePageDrawings: Partial<Record<RoutePath, Drawings>> = {
  [routes.linnworksOptimisationServices]: {
    top: <SetupCheckScene />,
    outcomes: <SmoothRunScene />,
    unsure: <ReviewScene />,
    team: <TeamScene page="optimisation" tall />,
  },
  [routes.linnworksAutomationRulesEngine]: {
    top: <RulesScene />,
    outcomes: <SameWayScene />,
    team: <TeamScene page="automation" tall />,
  },
  [routes.linnworksApiIntegration]: {
    top: <ConnectScene />,
    outcomes: <InStepScene />,
    team: <TeamScene page="api" tall />,
  },
}
