import { EmitterWebhookEvent } from '@octokit/webhooks'
import { type GitEventName } from '../types/types.js'
import { userReviewRequested } from './filters.js'

const toLabel = (event: EmitterWebhookEvent<GitEventName>, viewerId: number) => {
    const { name, payload } = event

    if (name === 'push') {
        return `${payload.sender?.login} pushed ${payload.commits.length} commit(s) to branch ${payload.ref.replace('refs/heads/', '')} in ${payload.repository.name}`
    }

    if (name === 'pull_request') {
        if (payload.action === 'opened') {
            return `New PR ${payload.pull_request.title} (#${payload.pull_request.number}) in ${payload.repository.name} from ${payload.pull_request.user.login}`
        }

        if (payload.action === 'review_requested') {
            if (userReviewRequested(payload, viewerId)) {
                return `Your review requested for PR ${payload.pull_request.title} (#${payload.pull_request.number}) in ${payload.repository.name}`
            }
            // octokit typing is weird, teams are normally in requested_teams, but octokit types requested_reviewers as users OR teams
            // spreading both into one array also lets the null filter narrow properly
            const reviewers = [...payload.pull_request.requested_reviewers, ...payload.pull_request.requested_teams]
                .filter(r => r !== null)
                .filter(r => r.id !== viewerId)
                .map(r => 'login' in r ? r.login : `team ${r.name}`)
                .join(', ')
            return `New PR ${payload.pull_request.title} (#${payload.pull_request.number}) in ${payload.repository.name} from ${payload.pull_request.user?.login}. Review requested from ${reviewers}.`
        }

        if (payload.action === 'closed' && payload.pull_request.merged) {
            return `PR ${payload.pull_request.title} (#${payload.pull_request.number}) merged to ${payload.pull_request.base.ref}`
        }
    }

    if (name === 'workflow_run') {
        if (payload.action === 'completed' && payload.workflow_run.conclusion === 'failure') {
            return `CI fail on ${payload.workflow_run.name} at ${payload.workflow_run.head_branch} in ${payload.repository.name}`
        }
    }

    return null
}

export { toLabel }