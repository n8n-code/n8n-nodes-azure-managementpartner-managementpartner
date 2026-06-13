import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureManagementpartnerManagementpartner implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Managementpartner Managementpartner',
                name: 'N8nDevAzureManagementpartnerManagementpartner',
                icon: { light: 'file:./azure-managementpartner-managementpartner.png', dark: 'file:./azure-managementpartner-managementpartner.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'API for ACE Provisioning Management Partner.',
                defaults: { name: 'Azure Managementpartner Managementpartner' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureManagementpartnerManagementpartnerApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
