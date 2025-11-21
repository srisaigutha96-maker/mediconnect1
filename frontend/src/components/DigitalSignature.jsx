import React, { useRef, useState } from 'react';
import {
  Box,
  Button,
  Paper,
  Typography
} from '@mui/material';
import { Clear, Save } from '@mui/icons-material';

const DigitalSignature = ({ onSave, signature, setSignature }) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const startDrawing = (e) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setSignature('');
  };

  const saveSignature = () => {
    const canvas = canvasRef.current;
    const dataURL = canvas.toDataURL();
    setSignature(dataURL);
    onSave?.(dataURL);
  };

  return (
    <Box>
      <Typography variant="subtitle1" gutterBottom>
        Digital Signature
      </Typography>
      <Paper
        sx={{
          border: '2px dashed',
          borderColor: 'divider',
          p: 2,
          mb: 2
        }}
      >
        <canvas
          ref={canvasRef}
          width={500}
          height={200}
          style={{
            border: '1px solid #ccc',
            cursor: 'crosshair',
            width: '100%',
            height: '200px'
          }}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
        />
      </Paper>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button
          variant="outlined"
          startIcon={<Clear />}
          onClick={clearSignature}
        >
          Clear
        </Button>
        <Button
          variant="contained"
          startIcon={<Save />}
          onClick={saveSignature}
        >
          Save Signature
        </Button>
      </Box>
    </Box>
  );
};

export default DigitalSignature;

