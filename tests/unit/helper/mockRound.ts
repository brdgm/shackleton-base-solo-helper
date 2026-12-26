import { BotPersistence, MaintenanceInput, Round, Turn } from '@/store/state'
import mockBotPersistence from './mockBotPersistence'

export default function mockRound(params?: MockRoundParams) : Round {
  return {
    round: params?.round ?? 1,
    shuttleBot: params?.shuttleBot ?? 3,
    shuttleOptions: params?.shuttleOptions ?? [1, 5],
    shuttlePlayer: params?.shuttlePlayer ?? 1,
    initialBotPersistence: params?.initialBotPersistence ?? mockBotPersistence(),
    turns: params?.turns ?? [],
    maintenance: params?.maintenance
  }
}

export interface MockRoundParams {
  round?: number
  shuttleBot?: number
  shuttleOptions?: number[]
  shuttlePlayer?: number
  initialBotPersistence?: BotPersistence
  turns?: Turn[]
  maintenance?: MaintenanceInput
}
