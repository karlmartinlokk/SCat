import { EmitterWebhookEvent } from "@octokit/webhooks";
import { describe, test, expect } from "vitest";
import { webhookFilter } from "../src/mood/filters.js";
import { GitEventName } from "../src/types/types.js";

describe('webhookFilter returns', () => {
    test('false for tag push', () => {
        const mockEvent = {
            name: 'push',
            payload: {
                "ref": "refs/tags/v1.0",
                "deleted": false,
                "commits": [{ "id": "a1b2c3", "message": "release v1.0" }]
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = webhookFilter(mockEvent)
        expect(res).toBe(false)
    })

    test('false for push with no commits', () => {
        const mockEvent = {
            name: 'push',
            payload: {
                ref: 'refs/heads/main',
                deleted: false,
                commits: []
            }
        } as unknown as EmitterWebhookEvent<GitEventName> // TS rejects a direct cast because of the empty commits array

        const res = webhookFilter(mockEvent)
        expect(res).toBe(false)
    })

    test('false for branch deletion', () => {
        const mockEvent = {
            name: 'push',
            payload: {
                ref: 'refs/heads/main',
                deleted: true,
                commits: [{}]
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = webhookFilter(mockEvent)
        expect(res).toBe(false)
    })

    test('false for PR closed without merging', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'closed',
                pull_request: {
                    merged: false
                }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = webhookFilter(mockEvent)
        expect(res).toBe(false)
    })

    test('false for CI success', () => {
        const mockEvent = {
            name: 'workflow_run',
            payload: {
                action: 'completed',
                workflow_run: {
                    conclusion: 'success'
                }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = webhookFilter(mockEvent)
        expect(res).toBe(false)
    })

    test('true for branch push with commits', () => {
        const mockEvent = {
            name: 'push',
            payload: {
                ref: 'refs/heads/main',
                deleted: false,
                commits: [{}]
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = webhookFilter(mockEvent)
        expect(res).toBe(true)
    })

    test('true for PR opened', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'opened',
                pull_request: {
                    merged: false
                }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = webhookFilter(mockEvent)
        expect(res).toBe(true)
    })

    test('true for PR review requested', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'review_requested',
                pull_request: {
                    merged: false
                }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = webhookFilter(mockEvent)
        expect(res).toBe(true)
    })

    test('true for PR merged', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'closed',
                pull_request: {
                    merged: true
                }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = webhookFilter(mockEvent)
        expect(res).toBe(true)
    })

    test('true for CI fail', () => {
        const mockEvent = {
            name: 'workflow_run',
            payload: {
                action: 'completed',
                workflow_run: {
                    conclusion: 'failure'
                }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = webhookFilter(mockEvent)
        expect(res).toBe(true)
    })
})
