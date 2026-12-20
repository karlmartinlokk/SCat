import { EmitterWebhookEvent } from '@octokit/webhooks'
import { Mood, type GitEventName } from '../types/types.js'
import { userReviewRequested } from './filters.js'

const toMood = (event: EmitterWebhookEvent<GitEventName>, viewerId: number): Mood | null => {
    const { name, payload } = event

    if (name === 'push') return (payload.sender?.id === viewerId) ? null : 'watch'

    if (name === 'pull_request') {
        if (payload.action === 'opened') return (payload.sender?.id === viewerId) ? null : 'curious_generic'
        if (payload.action === 'review_requested') {
            if (payload.sender.id === viewerId) return null
            return userReviewRequested(payload, viewerId) ? 'curious_request' : 'curious_generic'
        }
        if (payload.action === 'closed') return 'celebrate'
    }

    if (name === 'workflow_run' && payload.action === 'completed') return (payload.workflow_run.actor?.id === viewerId) ? 'sick' : null // success is omitted, so this event is always CI fail

    return null
}

export default toMood