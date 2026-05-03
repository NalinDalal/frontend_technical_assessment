// SplitNode.js - A node that splits input into multiple outputs

import { createBaseNode, Position } from './BaseNode';

export const SplitNode = createBaseNode({
  label: 'Split',
  defaultData: { delimiter: ',' },
  colorType: 'split',
  inputFields: [
    {
      name: 'delimiter',
      label: 'Delimiter',
      type: 'text',
      defaultValue: ',',
    },
    {
      name: 'parts',
      label: 'Parts',
      type: 'number',
      defaultValue: 2,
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
      id: 'output1',
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'output2',
    },
  ],
});