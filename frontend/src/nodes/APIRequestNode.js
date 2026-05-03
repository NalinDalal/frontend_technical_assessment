// APIRequestNode.js - A node for making HTTP API requests

import { createBaseNode, Position } from './BaseNode';

export const APIRequestNode = createBaseNode({
  label: 'API Request',
  defaultData: { method: 'GET', url: 'https://api.example.com' },
  colorType: 'apiRequest',
  inputFields: [
    {
      name: 'method',
      label: 'Method',
      type: 'select',
      defaultValue: 'GET',
      options: [
        { value: 'GET', label: 'GET' },
        { value: 'POST', label: 'POST' },
        { value: 'PUT', label: 'PUT' },
        { value: 'DELETE', label: 'DELETE' },
      ],
    },
    {
      name: 'url',
      label: 'URL',
      type: 'text',
      defaultValue: 'https://api.example.com',
    },
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: 'input',
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'response',
    },
  ],
});