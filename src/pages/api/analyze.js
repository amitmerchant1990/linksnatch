import * as cheerio from 'cheerio'

const MAX_CONTENT_LENGTH = 3000

export default async function handler(req, res) {
    const { url } = req.query

    let response

    try {
        response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Linkeep/1.0)' } })
    } catch (error) {
        return res.status(400).json({ error: 'Failed to fetch the page.' })
    }

    if (!response.ok) {
        return res.status(response.status).json({ error: 'Failed to fetch the page.' })
    }

    const $ = cheerio.load(await response.text())

    // 본문과 관계없는 태그 제거
    $('script, style, noscript, svg, nav, header, footer').remove()

    // 태그 사이 단어가 붙지 않도록 띄어쓰기 추가
    $('body *').append(' ')

    const title = $('meta[property="og:title"]').attr('content') || $('title').text().trim() || url

    // 본문 텍스트가 없으면 meta description으로 대체
    const content = $('body').text().replace(/\s+/g, ' ').trim()
        || $('meta[property="og:description"]').attr('content')
        || $('meta[name="description"]').attr('content')
        || ''

    res.status(200).json({
        title,
        url,
        content: content.slice(0, MAX_CONTENT_LENGTH),
    })
}
