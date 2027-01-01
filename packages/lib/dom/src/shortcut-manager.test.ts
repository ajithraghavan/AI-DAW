// @vitest-environment jsdom

import {expect, it, vi} from "vitest"
import {Key} from "./key"
import {Shortcut, ShortcutManager} from "./shortcut-manager"

it("leaves Enter available to the browser when a shortcut guard declines the event", () => {
    const manager = ShortcutManager.get()
    const consume = vi.fn()
    const registration = manager.global.register(Shortcut.of(Key.Enter), consume, {
        when: event => !event.isComposing
    })
    const press = (isComposing: boolean): KeyboardEvent => {
        const event = new KeyboardEvent("keydown", {code: Key.Enter, key: Key.Enter, cancelable: true, isComposing})
        manager.handleEvent(event)
        return event
    }
    expect(press(true).defaultPrevented).toBe(false)
    expect(consume).not.toHaveBeenCalled()
    expect(press(false).defaultPrevented).toBe(true)
    expect(consume).toHaveBeenCalledTimes(1)
    registration.terminate()
})
