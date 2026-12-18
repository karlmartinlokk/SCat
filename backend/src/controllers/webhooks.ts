import { Webhooks, createNodeMiddleware } from '@octokit/webhooks'
import { WEBHOOK_SECRET } from '../utils/config.js'
import toMood from '../mood/mood.js'
import toLabel from '../mood/label.js'
import { webhookFilter } from '../mood/events.js'
import { deleteInstallation, addRepos, removeRepos, createInstallation } from '../services/installations.js'
import { AccountType, Installation, Repo } from '../types/types.js'

const webhooks = new Webhooks({ secret: WEBHOOK_SECRET })

webhooks.on(['push', 'pull_request.opened' , 'pull_request.review_requested' , 'pull_request.closed', 'workflow_run.completed'], (event) => {
    if (!webhookFilter(event)) return
    
    console.log(toMood(event))
    console.log(toLabel(event)) 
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