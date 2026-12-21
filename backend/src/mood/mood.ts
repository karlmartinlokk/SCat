import { EmitterWebhookEvent } from '@octokit/webhooks'
import { CatState, type GitEventName, type Mood } from '../types/types.js'
import { userReviewRequested } from './filters.js'

const toMood = (event: EmitterWebhookEvent<GitEventName>, viewerId: number): Mood => {
    const { name, payload } = event

    if (name === 'push') return (payload.sender?.id === viewerId) ? {state: null, reaction: null} : {state: null, reaction: 'watch'}

    if (name === 'pull_request') {
        if (payload.action === 'opened') return (payload.sender?.id === viewerId) ? {state: null, reaction: null} : {state: null, reaction: 'curious_generic'}
        if (payload.action === 'review_requested') {
            if (payload.sender.id === viewerId) return {state: null, reaction: null}
            return userReviewRequested(payload, viewerId) ? {state: 'curious_request', reaction: null} : {state: null, reaction: 'curious_generic'}
        }
        if (payload.action === 'closed') return {state: null, reaction: 'celebrate'}
    }

    if (name === 'workflow_run' && payload.action === 'completed') {
        return (payload.workflow_run.actor?.id === viewerId) ? {state: 'sick', reaction: null} : {state: null, reaction: null} // success is omitted, so this event is always CI fail
    }

    return {state: null, reaction: null}
}

const prioritizeState = (isSick: boolean, hasPendingReview: boolean): CatState => { // sick > curious_request > neutral
    if (isSick) return 'sick'
    if (hasPendingReview) return 'curious_request'
    return 'neutral'
}

export { toMood, prioritizeState }