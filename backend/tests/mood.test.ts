import { describe, test, expect } from "vitest";
import { prioritizeState, toReaction } from "../src/mood/mood.js";
import { EmitterWebhookEvent } from "@octokit/webhooks";
import { GitEventName } from "../src/types/types.js";

const VIEWER_ID = 1
const OTHER_ID = 2

describe('push event', () => {
    test('returns "watch" reaction when someone else pushes', () => {
        const mockEvent = {
            name: 'push',
            payload: {
                sender: { id: OTHER_ID }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toReaction(mockEvent, VIEWER_ID)
        expect(res).toBe('watch')
    })

    test('returns no reaction on own push', () => {
        const mockEvent = {
            name: 'push',
            payload: {
                sender: { id: VIEWER_ID }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toReaction(mockEvent, VIEWER_ID)
        expect(res).toBeNull()
    })
})

describe('pull request event', () => {
    test('returns "curious_generic" reaction on PR opened by someone else', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'opened',
                sender: { id: OTHER_ID }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toReaction(mockEvent, VIEWER_ID)
        expect(res).toBe('curious_generic')
    })

    test('returns no reaction on own PR opened', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'opened',
                sender: { id: VIEWER_ID }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toReaction(mockEvent, VIEWER_ID)
        expect(res).toBeNull()
    })

    test('returns no reaction on PR review requested from viewer (curious_request comes from recomputeState)', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'review_requested',
                sender: { id: OTHER_ID },
                requested_reviewer: { id: VIEWER_ID }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toReaction(mockEvent, VIEWER_ID)
        expect(res).toBeNull()
    })

    test('returns "curious_generic" reaction on PR review requested from someone else', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'review_requested',
                sender: { id: OTHER_ID },
                requested_reviewer: { id: 3 }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toReaction(mockEvent, VIEWER_ID)
        expect(res).toBe('curious_generic')
    })

    test('returns "curious_generic" reaction on PR review with team request or no review request at all', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'review_requested',
                sender: { id: OTHER_ID }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toReaction(mockEvent, VIEWER_ID)
        expect(res).toBe('curious_generic')
    })

    test('returns no reaction when viewer requested the review', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'review_requested',
                sender: { id: VIEWER_ID },
                requested_reviewer: { id: OTHER_ID }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toReaction(mockEvent, VIEWER_ID)
        expect(res).toBeNull()
    })

    test('returns "celebrate" reaction on PR merged, also for viewers who are not the author', () => {
        const mockEvent = {
            name: 'pull_request',
            payload: {
                action: 'closed',
                sender: { id: OTHER_ID }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toReaction(mockEvent, VIEWER_ID)
        expect(res).toBe('celebrate')
    })
})

describe('CI fail event', () => {
    test('returns no reaction when viewer started the workflow run (sick comes from recomputeState)', () => {
        const mockEvent = {
            name: 'workflow_run',
            payload: {
                action: 'completed',
                workflow_run: { actor: { id: VIEWER_ID } }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toReaction(mockEvent, VIEWER_ID)
        expect(res).toBeNull()
    })

    test('returns no reaction when someone else started the workflow run', () => {
        const mockEvent = {
            name: 'workflow_run',
            payload: {
                action: 'completed',
                workflow_run: { actor: { id: OTHER_ID } }
            }
        } as EmitterWebhookEvent<GitEventName>

        const res = toReaction(mockEvent, VIEWER_ID)
        expect(res).toBeNull()
    })
})

describe('mood prioritizer picks', () => {
    test("'sick' when sick and pending review exists", () => {
        const res = prioritizeState(true, true)
        expect(res).toEqual('sick')
    })
    test("'sick' when sick and pending review does not exist", () => {
        const res = prioritizeState(true, false)
        expect(res).toEqual('sick')
    })
    test("'curious_request' when not sick and pending review exists", () => {
        const res = prioritizeState(false, true)
        expect(res).toEqual('curious_request')
    })
    test("'neutral' when neither", () => {
        const res = prioritizeState(false, false)
        expect(res).toEqual('neutral')
    })
})