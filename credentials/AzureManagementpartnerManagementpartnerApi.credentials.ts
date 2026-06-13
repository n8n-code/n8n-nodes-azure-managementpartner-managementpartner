import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureManagementpartnerManagementpartnerApi implements ICredentialType {
        name = 'N8nDevAzureManagementpartnerManagementpartnerApi';

        displayName = 'Azure Managementpartner Managementpartner API';

        icon: Icon = { light: 'file:../nodes/AzureManagementpartnerManagementpartner/azure-managementpartner-managementpartner.png', dark: 'file:../nodes/AzureManagementpartnerManagementpartner/azure-managementpartner-managementpartner.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Managementpartner Managementpartner API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
