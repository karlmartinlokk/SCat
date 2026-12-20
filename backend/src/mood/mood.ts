import { EmitterWebhookEvent } from '@octokit/webhooks'
import { type GitEventName } from '../types/types.js'
import { userReviewRequested } from './filters.js'

const toMood = (event: EmitterWebhookEvent<GitEventName>) => {
    const { name, payload } = event

    if (name === 'push') return 'watch'

    if (name === 'pull_request') {
        if (payload.action === 'opened') return 'curious_generic'
        if (payload.action === 'review_requested') return userReviewRequested(payload) ? 'curious_request' : 'curious_generic'
        if (payload.action === 'closed') return 'celebrate'
    }
    
    if (name === 'workflow_run' && payload.action === 'completed') return 'sick' // success is omitted, so this event is always CI fail
}

export default toMood