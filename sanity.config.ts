import { defineConfig, definePlugin } from 'sanity'
import { vercelDeployTool } from 'sanity-plugin-vercel-deploy'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schema/index'
import { structure } from './structure'
import { media } from 'sanity-plugin-media'
import { RocketIcon } from '@sanity/icons'
import React from 'react'

export default defineConfig({
	name: 'default',
	title: 'Marketing Content',

	projectId: 'shqlxfqc',
	dataset: 'production',

	plugins: [
		structureTool({
			title: 'Content',
			// defaultDocumentNode: defaultDocumentNode,
			structure: structure,
		}),
		media(),
		vercelDeployTool(),
		visionTool(),
	],

	schema: {
		types: schemaTypes as any,
	},
})
