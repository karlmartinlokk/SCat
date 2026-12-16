import { EmitterWebhookEvent } from "@octokit/webhooks"
type gitEvent = 'push' | 'pull_request.opened' | 'pull_request.review_requested' | 'pull_request.closed' | 'workflow_run.completed'

const userReviewRequested = (payload: EmitterWebhookEvent<'pull_request.review_requested'>['payload']) => {
    return 'requested_reviewer' in payload && payload.requested_reviewer?.login === 'karlmartinlokk' //temp hard check
}

const webhookFilter = (event: EmitterWebhookEvent<gitEvent>) => {
    if (event.name === 'push') {
        if (!event.payload.ref.startsWith('refs/heads/')) return false// push event also triggers when pushing a tag; we only want branches
        if (event.payload.commits.length === 0 || event.payload.deleted) return false// we dont want to notify for branch deletions or empty branch creations        
    }

    if (event.name === 'pull_request' && event.payload.action === 'closed') {
        if (!event.payload.pull_request.merged) return false   // PR closed without merging
    }
    if (event.name === 'workflow_run' && event.payload.action === 'completed') {
        if (event.payload.workflow_run.conclusion !== 'failure') return false
    }

    return true
}

export { gitEvent, userReviewRequested , webhookFilter}
