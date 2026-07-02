require('dotenv').config()
const express = require('express')

const app = express()

const port = 4000

const githubData = {
    "login": "Mohammad-Asfin",
    "id": 182845810,
    "node_id": "U_kgDOCuYBcg",
    "avatar_url": "https://avatars.githubusercontent.com/u/182845810?v=4",
    "gravatar_id": "",
    "url": "https://api.github.com/users/Mohammad-Asfin",
    "html_url": "https://github.com/Mohammad-Asfin",
    "followers_url": "https://api.github.com/users/Mohammad-Asfin/followers",
    "following_url": "https://api.github.com/users/Mohammad-Asfin/following{/other_user}",
    "gists_url": "https://api.github.com/users/Mohammad-Asfin/gists{/gist_id}",
    "starred_url": "https://api.github.com/users/Mohammad-Asfin/starred{/owner}{/repo}",
    "subscriptions_url": "https://api.github.com/users/Mohammad-Asfin/subscriptions",
    "organizations_url": "https://api.github.com/users/Mohammad-Asfin/orgs",
    "repos_url": "https://api.github.com/users/Mohammad-Asfin/repos",
    "events_url": "https://api.github.com/users/Mohammad-Asfin/events{/privacy}",
    "received_events_url": "https://api.github.com/users/Mohammad-Asfin/received_events",
    "type": "User",
    "user_view_type": "public",
    "site_admin": false,
    "name": "Mohammad Asfin",
    "company": null,
    "blog": "",
    "location": null,
    "email": null,
    "hireable": null,
    "bio": null,
    "twitter_username": null,
    "public_repos": 16,
    "public_gists": 0,
    "followers": 0,
    "following": 1,
    "created_at": "2024-09-26T04:31:28Z",
    "updated_at": "2026-06-28T05:31:07Z"
}

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('Mohammad Asfin')
})

app.get('/login', (req, res) => {
    res.send('<h1>please login at Mr.Morningstar</h1>')
})

app.get('/youtube', (req, res) => {
    res.send("<h2>Lucifer MorningStar</h2>")
})

app.get('/github', (req, res) => {
    res.json(githubData)
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})