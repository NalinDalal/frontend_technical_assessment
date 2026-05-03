// llmNode.js

import { Handle, Position } from 'reactflow';

export const LLMNode = ({ id, data }) => {

  return (
    <div className="styled-node">
      <div className="node-header llm">
        <Handle type="target" position={Position.Left} id={`${id}-system`} style={{top: '33%'}} className="node-handle target" />
        <Handle type="target" position={Position.Left} id={`${id}-prompt`} style={{top: '66%'}} className="node-handle target" />
        <span>LLM</span>
        <Handle type="source" position={Position.Right} id={`${id}-response`} className="node-handle" />
      </div>
      <div className="node-body">
        <span className="node-text">This is a LLM.</span>
      </div>
    </div>
  );
}