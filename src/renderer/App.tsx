import React, { useState, useEffect } from 'react';
import { Stack, PrimaryButton, DefaultButton, Spinner, SpinnerSize, Text, MessageBar, MessageBarType } from '@fluentui/react';
import { HandwritingCanvas } from './components/HandwritingCanvas';
import { ImageProcessor } from './utils/ImageProcessor';
import './styles/App.css';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [beautifiedImage, setBeautifiedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: MessageBarType } | null>(null);
  const [canvasData, setCanvasData] = useState<string | null>(null);

  const imageProcessor = new ImageProcessor();

  useEffect(() => {
    // Listen for theme changes
    window.electronAPI.onThemeChanged((theme: string) => {
      document.body.className = theme === 'dark' ? 'dark-theme' : 'light-theme';
    });

    // Set initial theme
    window.electronAPI.getTheme().then((theme: string) => {
      document.body.className = theme === 'dark' ? 'dark-theme' : 'light-theme';
    });

    // Check for updates
    window.electronAPI.onUpdateAvailable((info: any) => {
      setMessage({ text: 'A new update is available!', type: MessageBarType.info });
    });
  }, []);

  const handleCanvasChange = (dataUrl: string) => {
    setCanvasData(dataUrl);
    setOriginalImage(dataUrl);
    setBeautifiedImage(null);
  };

  const handleOpenImage = async () => {
    try {
      const result = await window.electronAPI.openImage();
      if (result.success && result.data) {
        setOriginalImage(result.data);
        setBeautifiedImage(null);
        setMessage({ text: 'Image loaded successfully!', type: MessageBarType.success });
      }
    } catch (error) {
      setMessage({ text: 'Error opening image', type: MessageBarType.error });
    }
  };

  const handleBeautify = async () => {
    if (!originalImage) {
      setMessage({ text: 'Please draw or load an image first', type: MessageBarType.warning });
      return;
    }

    setIsProcessing(true);
    setMessage(null);

    try {
      const result = await imageProcessor.beautify(originalImage);
      setBeautifiedImage(result);
      setMessage({ text: 'Handwriting beautified successfully!', type: MessageBarType.success });
    } catch (error) {
      setMessage({ text: 'Error processing image', type: MessageBarType.error });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSave = async () => {
    const imageToSave = beautifiedImage || originalImage;
    if (!imageToSave) {
      setMessage({ text: 'No image to save', type: MessageBarType.warning });
      return;
    }

    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const suggestedName = `handwriting-${timestamp}.png`;
      const result = await window.electronAPI.saveImage(imageToSave, suggestedName);

      if (result.success) {
        setMessage({ text: 'Image saved successfully!', type: MessageBarType.success });
      } else if (!result.canceled) {
        setMessage({ text: 'Error saving image', type: MessageBarType.error });
      }
    } catch (error) {
      setMessage({ text: 'Error saving image', type: MessageBarType.error });
    }
  };

  const handleClear = () => {
    setOriginalImage(null);
    setBeautifiedImage(null);
    setCanvasData(null);
    setMessage(null);
  };

  return (
    <div className="app-container">
      <div className="title-bar">
        <Text variant="xLarge" className="app-title">AI Handwriting Beautifier</Text>
      </div>

      <div className="content">
        {message && (
          <MessageBar
            messageBarType={message.type}
            onDismiss={() => setMessage(null)}
            dismissButtonAriaLabel="Close"
          >
            {message.text}
          </MessageBar>
        )}

        <Stack horizontal tokens={{ childrenGap: 20 }} className="main-content">
          <Stack.Item grow className="canvas-section">
            <Text variant="large" className="section-title">Draw or Load Image</Text>
            <HandwritingCanvas
              onChange={handleCanvasChange}
              externalImage={originalImage}
            />
            <Stack horizontal tokens={{ childrenGap: 10 }} className="button-row">
              <PrimaryButton text="Open Image" onClick={handleOpenImage} />
              <DefaultButton text="Clear" onClick={handleClear} />
            </Stack>
          </Stack.Item>

          <Stack.Item grow className="preview-section">
            <Text variant="large" className="section-title">Beautified Result</Text>
            <div className="preview-container">
              {isProcessing ? (
                <div className="spinner-container">
                  <Spinner size={SpinnerSize.large} label="Processing..." />
                </div>
              ) : beautifiedImage ? (
                <img src={beautifiedImage} alt="Beautified" className="preview-image" />
              ) : (
                <div className="placeholder">
                  <Text variant="large">Click "Beautify" to process your handwriting</Text>
                </div>
              )}
            </div>
            <Stack horizontal tokens={{ childrenGap: 10 }} className="button-row">
              <PrimaryButton
                text="Beautify"
                onClick={handleBeautify}
                disabled={!originalImage || isProcessing}
              />
              <DefaultButton
                text="Save"
                onClick={handleSave}
                disabled={!originalImage && !beautifiedImage}
              />
            </Stack>
          </Stack.Item>
        </Stack>
      </div>
    </div>
  );
};

export default App;
