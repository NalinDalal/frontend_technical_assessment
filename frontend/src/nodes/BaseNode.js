// BaseNode.js - Abstract node component for creating new nodes

import { useState } from 'react';
import { Handle, Position } from 'reactflow';

const baseColors = {
  apiRequest: '#f472b6',
  split: '#fb923c',
  merge: '#a855f7',
  conditional: '#22d3ee',
  number: '#22c55e',
};

export const createBaseNode = ({ 
  label,
  inputFields = [],
  handles = [],
  defaultData = {},
  colorType = 'primary',
}) => {
  const headerColor = baseColors[colorType] || '#6366f1';
  const gradient = `linear-gradient(90deg, ${headerColor}33 0%, ${headerColor}22 100%)`;

  return ({ id, data }) => {
    const initialData = { ...defaultData, ...data };
    const [fieldValues, setFieldValues] = useState(initialData);

    const handleFieldChange = (fieldName, value) => {
      setFieldValues(prev => ({ ...prev, [fieldName]: value }));
    };

    const renderInputField = (field) => {
      const value = fieldValues[field.name] ?? field.defaultValue ?? '';
      
      if (field.type === 'select') {
        return (
          <label key={field.name} className="node-label">
            {field.label}:
            <select 
              value={value} 
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              className="node-select"
            >
              {field.options.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </label>
        );
      }
      
      return (
        <label key={field.name} className="node-label">
          {field.label}:
          <input
            type={field.type || 'text'}
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            className="node-input"
          />
        </label>
      );
    };

    const renderHandle = (handleConfig, index) => {
      const sideHandles = handles.filter(h => h.position === handleConfig.position);
      const handleProps = {
        type: handleConfig.type,
        position: handleConfig.position,
        id: `${id}-${handleConfig.id}`,
        className: handleConfig.type === 'target' ? 'node-handle target' : 'node-handle',
        ...handleConfig.props,
      };
      
      if (handleConfig.position === Position.Left) {
        handleProps.style = { 
          top: handleConfig.props?.style?.top || `${(index + 1) * 100 / (sideHandles.length + 1)}%`,
          left: '-6px',
          ...handleConfig.props?.style 
        };
      } else {
        handleProps.style = { 
          top: handleConfig.props?.style?.top || `${(index + 1) * 100 / (sideHandles.length + 1)}%`,
          right: '-6px',
          ...handleConfig.props?.style 
        };
      }
      
      return <Handle key={handleConfig.id} {...handleProps} />;
    };

    return (
      <div className="styled-node">
        <div className="node-header" style={{ background: gradient, borderLeft: `3px solid ${headerColor}` }}>
          {handles.filter(h => h.position === Position.Left).map((h, i) => renderHandle(h, i))}
          <span>{label}</span>
          {handles.filter(h => h.position === Position.Right).map((h, i) => renderHandle(h, i))}
        </div>
        <div className="node-body">
          {inputFields.length > 0 ? (
            inputFields.map(renderInputField)
          ) : (
            <span className="node-text">No configuration</span>
          )}
        </div>
      </div>
    );
  };
};

export const PositionEnum = Position;
export { Position };