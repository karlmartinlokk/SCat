import { Webhooks, createNodeMiddleware } from '@octokit/webhooks'
import { WEBHOOK_SECRET } from '../utils/config.js'
import toMood from '../mood/mood.js'
import toLabel from '../mood/label.js'

const webhooks = new Webhooks({ secret: WEBHOOK_SECRET })

webhooks.on('push', (event) => {
    if (!event.payload.ref.startsWith('refs/heads/')) return // push event also triggers when pushing a tag; we only want branches
    if (event.payload.commits.length === 0 || event.payload.deleted) return // we dont want to notify for branch deletions or empty branch creations

    console.log(toMood(event))
    console.log(toLabel(event)) 
})

webhooks.on('pull_request.opened', (event) => {
    console.log(toLabel(event))
    console.log(toMood(event))
})

webhooks.on('pull_request.review_requested', (event) => {
    console.log(toLabel(event))
    console.log(toMood(event))
})

webhooks.on('pull_request.closed', (event) => {
    if (!event.payload.pull_request.merged) return   // PR closed without merging
    console.log(toLabel(event))
    console.log(toMood(event))
})

webhooks.on('workflow_run.completed', (event) => {
    if (event.payload.workflow_run.conclusion !== 'failure') return
    console.log(toLabel(event))
    console.log(toMood(event))
})

webhooks.onError((error) => {
    console.error('webhook handler error:', error)
})

export const webhooksMiddleware = createNodeMiddleware(webhooks, { path: '/webhooks' })