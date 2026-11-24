import { EmitterWebhookEvent } from "@octokit/webhooks"
type gitEvent = 'push' | 'pull_request.opened' | 'pull_request.review_requested' | 'pull_request.closed' | 'workflow_run.completed'

const userReviewRequested = (payload: EmitterWebhookEvent<'pull_request.review_requested'>['payload']) => {
    return 'requested_reviewer' in payload && payload.requested_reviewer?.login === 'karlmartinlokk' //temp hard check
}

export { gitEvent, userReviewRequested }
