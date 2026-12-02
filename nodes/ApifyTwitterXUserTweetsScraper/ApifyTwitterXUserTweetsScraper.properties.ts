import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

function getFixedCollectionParam(
	context: IExecuteFunctions,
	paramName: string,
	itemIndex: number,
	optionName: string,
	transformType: 'passthrough' | 'mapValues',
): Record<string, any> {
	const param = context.getNodeParameter(paramName, itemIndex, {}) as { [key: string]: any[] };
	if (!param?.[optionName]?.length) return {};

	let result = param[optionName];
	if (transformType === 'mapValues') {
		result = result.map((item: any) => item.value).filter((value: any) => value !== '');
	}
	return result.length ? { [paramName]: result } : {};
}

function getOptionalParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	const value = context.getNodeParameter(paramName, itemIndex);
	return value !== undefined && value !== null && value !== '' ? { [paramName]: value } : {};
}

export function buildActorInput(context: IExecuteFunctions, itemIndex: number): Record<string, any> {
	return {
		// Start URLs (startUrls)
		...getFixedCollectionParam(context, 'startUrls', itemIndex, 'values', 'mapValues'),
		// Twitter handles (usernames) (twitterHandles)
		...getFixedCollectionParam(context, 'twitterHandles', itemIndex, 'values', 'mapValues'),
		// Maximum number of tweets per user (maxItems)
		maxItems: context.getNodeParameter('maxItems', itemIndex),
		// Include replies (includeReplies)
		includeReplies: context.getNodeParameter('includeReplies', itemIndex),
		// Only new tweets (monitoring) (onlyNewTweets)
		onlyNewTweets: context.getNodeParameter('onlyNewTweets', itemIndex),
		// Monitor name (monitorName)
		...getOptionalParam(context, 'monitorName', itemIndex),
		// Custom map function (customMapFunction)
		...getOptionalParam(context, 'customMapFunction', itemIndex),
	};
}

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const actorProperties: INodeProperties[] = [
  {
    "displayName": "Start URLs",
    "name": "startUrls",
    "description": "Twitter (X) profile URLs, for example https://x.com/apify. Both x.com and twitter.com work. Other URLs (searches, lists, single tweets) are skipped with a warning.",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": "",
            "placeholder": "https://twitter.com/apify"
          }
        ]
      }
    ]
  },
  {
    "displayName": "Twitter handles (usernames)",
    "name": "twitterHandles",
    "description": "Usernames to get tweets from, with or without @.",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": "",
            "placeholder": "elonmusk"
          }
        ]
      }
    ]
  },
  {
    "displayName": "Maximum number of tweets per user",
    "name": "maxItems",
    "description": "Maximum number of tweets for EACH user, counting the pinned tweet. To limit the whole run, use the maximum charged results or maximum cost in the run options. Default: 50.",
    "required": false,
    "default": 50,
    "type": "number",
    "typeOptions": {
      "minValue": 0
    }
  },
  {
    "displayName": "Include replies",
    "name": "includeReplies",
    "description": "Also returns the replies of each user (the \"Tweets & replies\" tab of the profile).",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Only new tweets (monitoring)",
    "name": "onlyNewTweets",
    "description": "The first run returns tweets as usual and remembers them in your account. Later runs return only tweets not returned before.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Monitor name",
    "name": "monitorName",
    "description": "Optional name. Runs with different names remember tweets separately.",
    "required": false,
    "default": "",
    "type": "string"
  },
  {
    "displayName": "Custom map function",
    "name": "customMapFunction",
    "description": "Function that takes each tweet as argument and returns the object to save. It runs in an isolated process with plain JavaScript only (no modules, timers, Buffer or import). See the README for the available globals. It is not intended for filtering: if it returns nothing or fails, the original tweet is saved.",
    "required": false,
    "default": "",
    "placeholder": "(object) => { return {...object} }",
    "type": "string",
    "typeOptions": {
      "rows": 5
    }
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];
