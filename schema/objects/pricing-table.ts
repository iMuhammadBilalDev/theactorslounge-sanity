import { defineField, defineType } from 'sanity'

export const pricingTable = defineType({
	name: 'pricingTable',
	title: 'Pricing Table',
	type: 'object',
	fields: [
		defineField({
			name: 'fullPrice',
			title: 'Full Price',
			type: 'string',
		}),
		defineField({
			name: 'depositAmount',
			title: 'Deposit Amount',
			type: 'string',
		}),
		defineField({
			name: 'remainingBalance',
			title: 'Remaining Balance',
			type: 'string',
		}),
		defineField({
			name: 'balanceDueDate',
			title: 'Remaining Balance Due Date',
			type: 'string',
		}),
		defineField({
			name: 'instalmentPayments',
			title: 'No. of Instalment Payments',
			type: 'number',
		}),
		defineField({
			name: 'instalmentAmount',
			title: 'Instalment Amount',
			type: 'string',
		}),
		defineField({
			name: 'smallPrint',
			title: 'Small Print',
			type: 'string',
		}),
	],
})
