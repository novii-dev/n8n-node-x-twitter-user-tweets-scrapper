# n8n node: X.com Twitter User Tweets Scraper

Scrape the tweets of any public X (Twitter) profile by handle or URL. Get full text, views, likes, retweets, replies, bookmarks and author data, with optional replies and a monitoring mode that returns only new tweets on scheduled runs.

This community node runs the [X.com Twitter User Tweets Scraper](https://apify.com/xtdata/twitter-x-user-tweets-scraper?fpr=7hce1m) Actor on [Apify](https://apify.com?fpr=7hce1m) and
returns its results to your workflow, one n8n item per result. It also works as a tool for the n8n
AI Agent.

## Installation

1. In n8n, go to **Settings > Community Nodes**.
2. Select **Install**, enter `n8n-nodes-twitter-x-user-tweets` and confirm.

For self-hosted n8n you can also run `npm install n8n-nodes-twitter-x-user-tweets` in your n8n custom nodes folder.
See the [n8n community nodes docs](https://docs.n8n.io/integrations/community-nodes/installation/).

## Credentials

You need an [Apify account](https://console.apify.com/sign-up?fpr=7hce1m). In the node, pick one of:

- **API Key**: paste your token from [Apify Console > Settings > API & Integrations](https://console.apify.com/settings/integrations).
- **OAuth2**: sign in with Apify (n8n cloud).

The Actor is billed to your Apify account. See the pricing on the [Actor page](https://apify.com/xtdata/twitter-x-user-tweets-scraper?fpr=7hce1m).

## Parameters

Only the fields you fill in are sent to the Actor; empty fields use the Actor's own defaults.

| Parameter | Type | Default | Description |
|---|---|---|---|
| **Start URLs**<br>`startUrls` | List |  | Twitter (X) profile URLs, for example https://x.com/apify. Both x.com and twitter.com work. Other URLs (searches, lists, single tweets) are skipped with a warning. |
| **Twitter handles (usernames)**<br>`twitterHandles` | List |  | Usernames to get tweets from, with or without @. |
| **Maximum number of tweets per user**<br>`maxItems` | Number | `50` | Maximum number of tweets for EACH user, counting the pinned tweet. To limit the whole run, use the maximum charged results or maximum cost in the run options. Default: 50. |
| **Include replies**<br>`includeReplies` | Boolean | `false` | Also returns the replies of each user (the "Tweets & replies" tab of the profile). |
| **Only new tweets (monitoring)**<br>`onlyNewTweets` | Boolean | `false` | The first run returns tweets as usual and remembers them in your account. Later runs return only tweets not returned before. |
| **Monitor name**<br>`monitorName` | Text |  | Optional name. Runs with different names remember tweets separately. |
| **Custom map function**<br>`customMapFunction` | Text |  | Function that takes each tweet as argument and returns the object to save. It runs in an isolated process with plain JavaScript only (no modules, timers, Buffer or import). See the README for the available globals. It is not intended for filtering: if it returns nothing or fails, the original tweet  |

## Output example

Each dataset item becomes one n8n item. A shortened example (the real items have more fields):

```json
{
  "id": "2120431328458076315",
  "url": "https://x.com/n8n_io/status/2120431328458076315",
  "twitterUrl": "https://twitter.com/n8n_io/status/2120431328458076315",
  "author": {
    "blocked_by": false,
    "blocking": false,
    "can_media_tag": true,
    "created_at": "Fri Nov 30 12:20:32 +0000 2018",
    "default_profile_image": false,
    "description": "Build AI agents and workflows you can understand and control",
    "entities": {},
    "fast_followers_count": 0
  },
  "full_text": "Meet Nod, your own open-source personal agent from n8n Labs\n\nAsk it to prep your calls, collect invoices or cancel a ...",
  "favorite_count": 1765,
  "retweet_count": 170,
  "reply_count": 288,
  "quote_count": 280,
  "bookmark_count": 1194,
  "bookmarked": false,
  "conversation_id_str": "2120431328458076315",
  "created_at": "Wed Nov 11 08:19:59 +0000 2026",
  "display_text_range": [
    0,
    256
  ],
  "entities": {
    "media": [
      {}
    ]
  },
  "extended_entities": {
    "media": [
      {}
    ]
  },
  "favorited": false,
  "id_str": "2120431328458076315",
  "is_quote_status": false,
  "lang": "en",
  "possibly_sensitive": false,
  "possibly_sensitive_editable": true,
  "retweeted": false,
  "user_id_str": "1068479892537384960",
  "viewCount": 6715348
}
```

## How it works

The node starts a run of the Actor with your parameters, waits for it to finish, and returns the
items of the run's dataset. If the run fails without producing any items, the node throws an error
with the run's status message (enable **Continue On Fail** to keep the workflow going).

## Changelog

- **0.1.1** (2026-12-31): fix the credential test, which called a non-existent Apify endpoint.
- **0.1.0** (2026-12-02): all current Actor input fields; one n8n item per result (before, a single item with the results under keys "0", "1", ...); the Actor's example (prefill) values are no longer added to your input; failed runs now raise a clear error.

## Links

- [Actor on Apify Store](https://apify.com/xtdata/twitter-x-user-tweets-scraper?fpr=7hce1m)
- [Apify integration with n8n](https://docs.apify.com/platform/integrations/n8n)
- [Report an issue](https://apify.com/xtdata/twitter-x-user-tweets-scraper/issues)

## License

[MIT](LICENSE.md)
