// textNode.js

import { useState, useMemo, useEffect } from 'react';
import { Handle, Position } from 'reactflow';

const VARIABLE_PATTERN = /\{\{([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [textareaHeight, setTextareaHeight] = useState(60);

  const variables = useMemo(() => {
    const matches = [];
    let match;
    const regex = new RegExp(VARIABLE_PATTERN);
    while ((match = regex.exec(currText)) !== null) {
      if (!matches.find(v => v.name === match[1])) {
        matches.push({ name: match[1], id: `${id}-${match[1]}` });
      }
    }
    return matches;
  }, [currText, id]);

  useEffect(() => {
    const lines = currText.split('\n').length;
    const newHeight = Math.max(60, Math.min(200, 20 + lines * 20));
    setTextareaHeight(newHeight);
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <div className="styled-node text-node" style={{ minHeight: textareaHeight }}>
      <div className="node-header text">
        {variables.map((variable, index) => (
          <Handle
            key={variable.id}
            type="target"
            position={Position.Left}
            id={variable.id}
            className="node-handle target"
            style={{
              left: '-6px',
              top: `${30 + index * 20}%`,
            }}
          />
        ))}
        <span>Text</span>
        <Handle type="source" position={Position.Right} id={`${id}-output`} className="node-handle" />
      </div>
      <div className="node-body">
        <textarea
          value={currText}
          onChange={handleTextChange}
          className="node-textarea"
          style={{ height: textareaHeight }}
          placeholder="Enter text with {{variable}} references..."
          rows={Math.max(2, currText.split('\n').length)}
        />
      </div>
    </div>
  );
}