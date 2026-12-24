import { describe, expect, it } from 'vite-plus/test'
import { createBrowserContextOptions } from './browser-mode'
import { PageParser } from './utils/page-parser'

describe('createBrowserContextOptions', () => {
  it('uses a portrait mobile context for saizeriya4', () => {
    expect(
      createBrowserContextOptions('https://example.com/saizeriya4/?session-token'),
    ).toMatchObject({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    })
  })

  it('leaves non-saizeriya4 contexts unchanged', () => {
    expect(createBrowserContextOptions('https://example.com/saizeriya3/?session-token')).toEqual({})
  })

  it('allows page transitions that omit table metadata', () => {
    const parser = new PageParser('<form id="frm_ctrl" action="./?next-action"></form>')

    expect(parser.getOptionalShopId()).toBeUndefined()
    expect(parser.getOptionalTableNo()).toBeUndefined()
  })
})
