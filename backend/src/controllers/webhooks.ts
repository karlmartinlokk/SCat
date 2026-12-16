import { Webhooks, createNodeMiddleware } from '@octokit/webhooks'
import { WEBHOOK_SECRET } from '../utils/config.js'
import toMood from '../mood/mood.js'
import toLabel from '../mood/label.js'
import { webhookFilter } from '../mood/events.js'

const webhooks = new Webhooks({ secret: WEBHOOK_SECRET })

webhooks.on(['push', 'pull_request.opened' , 'pull_request.review_requested' , 'pull_request.closed', 'workflow_run.completed'], (event) => {
    if (!webhookFilter(event)) return
    
    console.log(toMood(event))
    console.log(toLabel(event)) 
})

webhooks.onError((error) => {
    console.error('webhook handler error:', error)
})

export const webhooksMiddleware = createNodeMiddleware(webhooks, { path: '/webhooks' })