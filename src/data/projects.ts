export const projects = [
	{
		title: "scavenger.news",
		description: `Python service for scraping and viewing content from an instagram profile. 
				The posts are scraped from the profile using a Kubernetes CronJob that runs a Django management
				command. The application is broken out such that the user-facing UI and admin site 
				is served from a Django application. The code for scraping from instagram is broken out into it's
				own python package that is a requirement in the Django application.`,
		links: [
			{
				href: "https://scavenger.news",
				text: "view site"
			},
			{
				href: "https://github.com/ryechus/scavenger",
				text: "source code"
			}
		],
		languages: [
			"Python/Django"
		]
	},
	{
		title: "Feature Flag Service",
		description: `Feature flag service. Includes percentage and rule-based rollouts.`,
		links: [
			{
				href: "https://github.com/ryechus/gof-server",
				text: "source code",
			}
		],
		languages: [
			"Go",
		],
	},
	{
		title: "image resizer",
		description: `
		Service for resizing images via API. Submit an image through an easy-to-use 
		POST endpoint. Stored images can then be resized using an intuitive API endpoint. 
		Images are served through a Cloudfront distribution. Used in the scavenger.news CMS 
		for creating thumbnails and generating right-sized images for the front-facing site.`,
		links: [
			{
				href: "https://github.com/ryechus/scavenger-services/tree/main/image-service-0.1/src/image_service",
				text: "source code"
			}
		],
		languages: [
			"Python",
		],
	},
	{
		title: "fortune cookie generator",
		description: `API that returns random fortune cookie text. Fortune cookie text was scraped from a site 
				with ~900 different fortunes. Uses FastAPI with code generated from an OpenAPI spec.`,
		links: [
			{
				href: "https://fortune.mjhardin.dev",
				text: "view site"
			},
			{
				href: "https://github.com/ryechus/fortune-cookies",
				text: "source code"
			}
		],
		languages: [
			"Python"
		],
	},
	{
		title: "Serato crates",
		description: `Python package for programmatically updating Serato 
				<a href="https://support.serato.com/hc/en-us/articles/227561407-Crates">crates</a>.
				This library provides a python class for interacting with a user's Serato library. 
				There is a large amount of binary parsing and editing and is a good showcase of my skills 
				deconstructing unique filetypes.`,
		links: [
			{
				href: "https://github.com/ryechus/crates",
				text: "source code",
			}
		],
		languages: [
			"Python",
		],
	},
	{
		title: "Wavcrate",
		description: `One of my earliest projects that is also a full-fledged product ready for refinement.
					  A mashup of the functionality of Soundcloud, Bandcamp, and Tumblr, Wavcrate enables music creators to own the presentation of their content on the web. A user uploads their music and then constructs an album premier page using a built-in WYSIWYG. Think Squarespace, but for music creators. Additionally, pages can be templatized opening up a marketplace for web designers to distribute their designs. Modern web publishing tools are at your fingertips.`,
		links: [
			{
				href: "https://github.com/ryechus/wavcrate",
				text: "source code"
			}
		],
		languages: [
			"Python",
			"Node.js",
			"Backbone.js",
			"PHP"
		]
	}
]
