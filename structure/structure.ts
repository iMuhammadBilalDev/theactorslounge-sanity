import type { StructureResolver } from 'sanity/structure'
import { RocketIcon } from '@sanity/icons'
import { ClearCacheComponent } from '../components/ClearCacheComponent'

// import { VscServerProcess } from 'react-icons/vsc'
// import { BsDatabaseAdd } from 'react-icons/bs'

export const structure: StructureResolver = (S, context) =>
	S.list()
		.title('Content')
		.items([
			S.listItem()
				.title('Web Pages')
				.child(
					S.documentList()
						.title('Web Sites')
						.filter('_type == "site"')
						.child((siteId) =>
							S.documentList()
								.title('Pages')
								.filter('(_type == "page") && site._ref == $siteId')
								.params({ siteId }),
						),
				),
			S.documentTypeListItem('site').title('Channels'),
			S.divider(),
			S.documentTypeListItem('course').title('Courses'),
			S.documentTypeListItem('courseSchedule').title('Course Schedules'),
			S.documentTypeListItem('event').title('Events'),
			S.documentTypeListItem('eventType').title('Event Types'),
			S.documentTypeListItem('faq').title('FAQs'),
			S.documentTypeListItem('faqTag').title('FAQ Tags'),
			S.documentTypeListItem('person').title('People'),
			S.documentTypeListItem('post').title('Posts'),
			S.documentTypeListItem('postCategory').title('Post Categories'),
			S.documentTypeListItem('postTag').title('Post Tags'),
			S.documentTypeListItem('review').title('Reviews'),
			S.documentTypeListItem('reviewTag').title('Review Tags'),
			S.documentTypeListItem('school').title('Schools'),
			S.documentTypeListItem('vacancy').title('Vacancies'),
			S.documentTypeListItem('venue').title('Venues'),
			S.divider(),
			S.listItem()
				.title('Clear Cache')
				.icon(RocketIcon)
				.child(
					S.component({
						id: 'clear-cache',
						component: ClearCacheComponent
					})
				),
		])
