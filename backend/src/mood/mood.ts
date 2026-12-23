import { EmitterWebhookEvent } from '@octokit/webhooks'
import { type CatReaction, CatState, type GitEventName } from '../types/types.js'
import { userReviewRequested } from './filters.js'

const toReaction = (event: EmitterWebhookEvent<GitEventName>, viewerId: number): CatReaction | null => {
    const { name, payload } = event

    if (name === 'push') return (payload.sender?.id === viewerId) ? null : 'watch'

    if (name === 'pull_request') {
        if (payload.action === 'opened') return (payload.sender?.id === viewerId) ? null : 'curious_generic'
        if (payload.action === 'review_requested') {
            if (payload.sender.id === viewerId) return null
            if (!userReviewRequested(payload, viewerId)) return 'curious_generic'
        }
        if (payload.action === 'closed') return 'celebrate'
    }

    return null
}

const prioritizeState = (isSick: boolean, hasPendingReview: boolean): CatState => { // sick > curious_request > neutral
    if (isSick) return 'sick'
    if (hasPendingReview) return 'curious_request'
    return 'neutral'
}

export { toReaction, prioritizeState }