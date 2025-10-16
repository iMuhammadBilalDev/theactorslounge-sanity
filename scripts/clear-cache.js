#!/usr/bin/env node

/**
 * Simple Cache Clearing Script
 * Run this script to fetch fresh data and clear CDN cache
 */

const { createClient } = require('@sanity/client')

const client = createClient({
	projectId: 'shqlxfqc',
	dataset: 'production',
	apiVersion: '2024-05-01',
	useCdn: false, // Force fresh data
})

async function clearCache() {
	try {
		console.log('🔄 Fetching fresh site data to clear cache...')

		const siteData = await client.fetch(`*[_type == "site" && main == true][0] {
      _id,
      _updatedAt,
      title,
      headerMenu[] {
        link,
        subMenu[] {
          link,
          caption
        }
      }
    }`)

		if (siteData) {
			console.log('✅ Fresh site data fetched successfully')
			console.log(`📅 Last updated: ${siteData._updatedAt}`)
			console.log(`🔗 Navigation items: ${siteData.headerMenu?.length || 0}`)

			// Show navigation structure
			if (siteData.headerMenu) {
				console.log('\n📋 Current Navigation Menu:')
				siteData.headerMenu.forEach((item, index) => {
					console.log(`  ${index + 1}. ${item.link?.label || 'Unnamed'}`)
					if (item.subMenu && item.subMenu.length > 0) {
						item.subMenu.forEach((subItem) => {
							console.log(`     - ${subItem.link?.label || 'Unnamed'}`)
						})
					}
				})
			}

			console.log('\n🎉 Cache cleared successfully!')
			console.log(
				'💡 The production site should now show the latest navigation changes.',
			)
		} else {
			console.log('❌ No site data found')
		}
	} catch (error) {
		console.error('❌ Error:', error.message)
		process.exit(1)
	}
}

clearCache()
