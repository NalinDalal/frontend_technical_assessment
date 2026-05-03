// ConditionalNode.js - A node that evaluates conditions and routes data

import { createBaseNode, Position } from './BaseNode';

export const ConditionalNode = createBaseNode({
  label: 'Conditional',
  defaultData: { condition: 'equals', compareValue: '' },
  colorType: 'conditional',
  inputFields: [
    {
      name: 'condition',
      label: 'Condition',
      type: 'select',
      defaultValue: 'equals',
      options: [
        { value: 'equals', label: 'Equals' },
        { value: 'notEquals', label: 'Not Equals' },
        { value: 'contains', label: 'Contains' },
        { value: 'greaterThan', label: 'Greater Than' },
        { value: 'lessThan', label: 'Less Than' },
      ],
    },
    {
      name: 'compareValue',
      label: 'Compare Value',
      type: 'text',
      defaultValue: '',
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
      id: 'true',
      props: { style: { top: '30%' } },
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'false',
      props: { style: { top: '70%' } },
    },
  ],
});