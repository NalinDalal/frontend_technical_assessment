// MergeNode.js - A node that merges multiple inputs into one

import { createBaseNode, Position } from './BaseNode';

export const MergeNode = createBaseNode({
  label: 'Merge',
  defaultData: { separator: '' },
  colorType: 'merge',
  inputFields: [
    {
      name: 'separator',
      label: 'Separator',
      type: 'text',
      defaultValue: '',
    },
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: 'input1',
    },
    {
      type: 'target',
      position: Position.Left,
      id: 'input2',
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'output',
    },
  ],
});