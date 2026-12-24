import { PageParser } from './utils/page-parser'

export const processQR = async (qrURL: string, fetch: typeof globalThis.fetch) => {
  const qrResponse = await fetch(qrURL, {
    redirect: 'manual',
  })
  const firstLocation = qrResponse.headers.get('location')
  // saizeriya2/3 QR URLs return a redirect. saizeriya4 opens the order
  // page directly, so its response itself is the first page to parse.
  const nextLocation = new URL((firstLocation ?? qrResponse.url) || qrURL, qrURL)
  const pageHTML = firstLocation
    ? await fetch(nextLocation.toString()).then((response) => response.text())
    : await qrResponse.text()

  const parser = new PageParser(pageHTML)

  return {
    id: parser.getNextActionId(),
    baseURL: `${nextLocation.origin}${nextLocation.pathname}`,
    shopId: parser.getShopId(),
    tableNo: parser.getTableNo(),
    peopleCount: parser.getPeopleCount(),
    pageKind: parser.getPageKind(),
  }
}
