// NumberNode.js - A node for numerical input and calculations

import { createBaseNode, Position } from './BaseNode';

export const NumberNode = createBaseNode({
  label: 'Number',
  defaultData: { value: 0 },
  colorType: 'number',
  inputFields: [
    {
      name: 'value',
      label: 'Value',
      type: 'number',
      defaultValue: 0,
    },
  ],
  handles: [
    {
      type: 'source',
      position: Position.Right,
      id: 'output',
    },
  ],
});