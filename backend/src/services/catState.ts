import { prioritizeState } from "../mood/mood.js"
import { CatState } from "../types/types.js"
import { hasPendingReview, isSick } from "./db/events.js"
import { setState } from "./db/follows.js"

const recomputeState = async (viewerId: number, repoGithubId: number): Promise<CatState | null> => {
    const sick = await isSick(viewerId, repoGithubId) 
    const pendingReview = await hasPendingReview(viewerId, repoGithubId)

    const state = prioritizeState(sick, pendingReview)
    const moodChanged = await setState(state, viewerId, repoGithubId)

    return moodChanged ? state : null
}

export { recomputeState }