import { publicRuntimeConfig } from 'next.config'

export default async function handler(req, res) {
    const apiKey = process.env.JSONLINK_API_KEY || process.env.NEXT_PUBLIC_JSONLINK_API_KEY

    if (!apiKey) {
        return res.status(500).json({ error: 'JSONLink API key is not configured.' })
    }

    const params = new URLSearchParams({ url: req.query.url, api_key: apiKey })
    const response = await fetch(publicRuntimeConfig.jsonlink_api_url + '/extract?' + params)

    const data = await response.json()

    res.status(response.status).json(data)
}
