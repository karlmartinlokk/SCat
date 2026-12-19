import { describe, test, expect } from "vitest";
import toMood from "../src/mood/mood.js";
import { EmitterWebhookEvent } from "@octokit/webhooks";
import { GitEventName } from "../src/types/types.js";

test('push event returns "watch"', () => {
    const mockEvent = {
        name: 'push'
    } as EmitterWebhookEvent<GitEventName>

    const res = toMood(mockEvent)
    expect(res).toBe('watch')
})

describe('pull request event', () => {
    test('returns "curious_generic" on PR opened', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'opened'
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toMood(mockEvent)
        expect(res).toBe('curious_generic')
    })

    test('returns "curious_request" on PR review requested from user', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'review_requested',
                requested_reviewer: {
                    login: 'karlmartinlokk'
                }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toMood(mockEvent)
        expect(res).toBe('curious_request')
    })
    test('returns "curious_generic" on PR review with review requested NOT from user', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'review_requested',
                requested_reviewer: {
                    login: 'johndoe'
                }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toMood(mockEvent)
        expect(res).toBe('curious_generic')
    })
    test('returns "curious_generic" on PR review with team request or no review request at all', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'review_requested'
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toMood(mockEvent)
        expect(res).toBe('curious_generic')
    })
    test('returns "celebrate" on PR merged', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'closed'
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toMood(mockEvent)
        expect(res).toBe('celebrate')
    })
})

test('CI fail event returns "sick"', () => {
    const mockEvent = {
        name: 'workflow_run',
        payload: {
            action: 'completed'
        }
    } as EmitterWebhookEvent<GitEventName>

    const res = toMood(mockEvent)
    expect(res).toBe('sick')
})