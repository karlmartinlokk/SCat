import { Webhooks, createNodeMiddleware } from '@octokit/webhooks'
import { WEBHOOK_SECRET } from '../utils/config.js'
import { toReaction } from '../mood/mood.js'
import { toLabel } from '../mood/label.js'
import { webhookFilter } from '../mood/filters.js'
import { deleteInstallation, addRepos, removeRepos, createInstallation } from '../services/db/installations.js'
import { AccountType, GitHubEvent, Installation, Repo } from '../types/types.js'
import { addEvent } from '../services/db/events.js'
import { getFollowers } from '../services/db/follows.js'
import { recomputeState } from '../services/catState.js'
import { sendToUser } from '../services/sse.js'

const webhooks = new Webhooks({ secret: WEBHOOK_SECRET })

webhooks.on(['push', 'pull_request.opened' , 'pull_request.reopened', 'pull_request.review_requested', 'pull_request.review_request_removed', 'pull_request_review.submitted' , 'pull_request.closed', 'workflow_run.completed'], async (event) => {
    const payload = event.payload

    if (!payload.installation?.id) {
        console.warn(`No installation id found for event '${event.id}'`)
        return
    }
    if (!payload.sender) {
        console.warn(`No sender found for event '${event.id}'`)
        return
    }

    const action = ('action' in payload) ? payload.action : null
    const newEvent: GitHubEvent = {
        deliveryId: event.id,
        type: event.name,
        action: action,
        actorGithubId: payload.sender.id,
        actorUsername: payload.sender.login,
        payload: payload
    }

    const repo: Repo = {
        githubId: payload.repository.id,
        fullName: payload.repository.full_name,
    }

    const receivedAt = await addEvent(newEvent, repo, payload.installation.id)
    if (!receivedAt) { // redeliveries don't return timestamp
        console.log(`Redelivery of event '${event.id}'`)
        return
    }

    const followerIds = await getFollowers(repo.githubId)
    const relevant = webhookFilter(event)
    for (const viewerId of followerIds) {
        let label = toLabel(event, viewerId)

        if (event.name === 'workflow_run' || event.name === 'pull_request' || event.name === 'pull_request_review') {
            const state = await recomputeState(viewerId, repo.githubId)
            if (state !== null) {
                const stateLabel = state === 'neutral' ? null : label
                if (stateLabel) label = null // if state gets a label, then reaction shouldnt get a duplicate

                const ssePayload = {
                    repoGithubId: repo.githubId,
                    state,
                    label: stateLabel,
                    receivedAt
                }
                sendToUser(viewerId, 'state', ssePayload)
                console.log(`State changed to ${state}, user ${viewerId}`)
            }
        }
        if (!relevant) continue

        const reaction = toReaction(event, viewerId)
        const ssePayload = {
            repoGithubId: repo.githubId,
            reaction: reaction ?? null,
            label,
            receivedAt
        }
        if (reaction || label) {
            sendToUser(viewerId, 'reaction', ssePayload)
            if (reaction) console.log(`${reaction} for user ${viewerId}`)
            if (label) console.log(`${label} for user ${viewerId}`)
        }
    }
})

webhooks.on('installation.created', async ({ payload }) => {
    const account = payload.installation.account
    const install_id = payload.installation.id

    if (account === null) {
        console.warn(`No account for installation (installation id: ${install_id})`)
        return
    }
    if (!('type' in account)) { // enterprise accounts have no 'type' field
        console.warn(`No type in installation account, possible enterprise account (installation id: ${install_id})`)
        return
    }

    let accountType: AccountType
    if (account.type === 'Organization') {
        accountType = 'Organization'
    } else if (account.type === 'User') {
        accountType = 'User'
    } else {
        console.warn(`Unsupported account type ${account.type} (installation id: ${install_id})`)
        return
    }

    const installation: Installation = {
        githubId: install_id,
        accountName: account.login,
        accountType: accountType
    }

    const addedRepos: Repo[] = payload.repositories?.map(r => ({
            githubId: r.id,
            fullName: r.full_name
        })
    ) ?? [] // repos don't have to be added during installation
    await createInstallation(installation, addedRepos)

    console.log(`New installation ${install_id} from user '${account.login}'`)
})

webhooks.on('installation.deleted', async ({ payload }) => {
    await deleteInstallation(payload.installation.id)

    console.log(`Installation ${payload.installation.id} deleted`)
})

webhooks.on('installation_repositories.added', async ({ payload }) => {
    const addedRepos: Repo[] = payload.repositories_added.map(r => ({
        githubId: r.id,
        fullName: r.full_name
    }))
    await addRepos(addedRepos, payload.installation.id)

    console.log(`${addedRepos.length} repo(s) added to installation ${payload.installation.id}`)

})

webhooks.on('installation_repositories.removed', async ({ payload }) => {
    const removedRepoIds = payload.repositories_removed.map(r => r.id)
    await removeRepos(removedRepoIds)

    console.log(`${removedRepoIds.length} repo(s) removed from installation ${payload.installation.id}`)
})

webhooks.onError((error) => {
    console.error('webhook handler error:', error)
})

export const webhooksMiddleware = createNodeMiddleware(webhooks, { path: '/webhooks' })