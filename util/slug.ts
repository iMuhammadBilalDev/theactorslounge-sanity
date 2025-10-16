import { client } from './client'
import { Page, Slug } from '../sanity.types'

interface ParentPage {
	slug?: Slug
}

export async function resolveSlug(doc: Page): Promise<string> {
	if (doc.isHomePage) {
		return '/'
	}

	let parentSlug = ''

	// If a parent page is selected, fetch its slug
	if (doc.parent?._ref) {
		const parent: ParentPage | null = await client.fetch(
			'*[_id == $id][0]{slug}',
			{ id: doc.parent._ref },
		)

		if (parent?.slug?.current) {
			parentSlug = `${parent.slug.current}/`
		}
	}

	// Generate the page slug based on the title
	const pageSlug = doc.title?.toLowerCase().replace(/\s+/g, '-').slice(0, 96)

	// Return the combined slug (parent/child)
	return `${parentSlug}${pageSlug}`
}
