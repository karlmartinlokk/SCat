import { prioritizeState } from "../mood/mood.js"
import { CatState } from "../types/types.js"
import { hasPendingReview, isSick } from "./db/events.js"
import { setState } from "./db/follows.js"

const recomputeState = async (viewerId: number, repoGithubId: number, label: string | null, receivedAt: Date | null): Promise<{ state: CatState | null, stateLabel: string | null}> => {
    const sick = await isSick(viewerId, repoGithubId) 
    const pendingReview = await hasPendingReview(viewerId, repoGithubId)

    const state = prioritizeState(sick, pendingReview)
    const stateLabel = state === 'neutral' ? null : label

    return await setState(state, stateLabel, receivedAt, viewerId, repoGithubId) ? { state, stateLabel } : { state: null, stateLabel: null }
}

export { recomputeState }