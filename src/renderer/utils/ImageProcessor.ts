export class ImageProcessor {
  /**
   * Beautifies handwriting by applying various image processing techniques
   * This implementation uses canvas-based image processing
   */
  async beautify(imageDataUrl: string): Promise<string> {
    return new Promise((resolve, reject) => {
      const img = new Image();

      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');

          if (!ctx) {
            reject(new Error('Could not get canvas context'));
            return;
          }

          canvas.width = img.width;
          canvas.height = img.height;

          // Draw original image
          ctx.drawImage(img, 0, 0);

          // Get image data
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imageData.data;

          // Apply beautification techniques
          this.enhanceContrast(data);
          this.smoothLines(imageData);
          this.sharpenEdges(imageData);
          this.removeNoise(data);

          // Put processed image back
          ctx.putImageData(imageData, 0, 0);

          // Convert to data URL
          resolve(canvas.toDataURL('image/png'));
        } catch (error) {
          reject(error);
        }
      };

      img.onerror = () => {
        reject(new Error('Failed to load image'));
      };

      img.src = imageDataUrl;
    });
  }

  /**
   * Enhance contrast to make handwriting more visible
   */
  private enhanceContrast(data: Uint8ClampedArray): void {
    const contrast = 1.3;
    const factor = (259 * (contrast + 255)) / (255 * (259 - contrast));

    for (let i = 0; i < data.length; i += 4) {
      data[i] = this.clamp(factor * (data[i] - 128) + 128);     // R
      data[i + 1] = this.clamp(factor * (data[i + 1] - 128) + 128); // G
      data[i + 2] = this.clamp(factor * (data[i + 2] - 128) + 128); // B
    }
  }

  /**
   * Smooth lines to make handwriting look cleaner
   */
  private smoothLines(imageData: ImageData): void {
    const width = imageData.width;
    const height = imageData.height;
    const data = imageData.data;
    const tempData = new Uint8ClampedArray(data);

    // Apply Gaussian blur
    const kernel = [
      [1, 2, 1],
      [2, 4, 2],
      [1, 2, 1]
    ];
    const kernelSum = 16;

    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        let r = 0, g = 0, b = 0;

        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) {
            const idx = ((y + ky) * width + (x + kx)) * 4;
            const weight = kernel[ky + 1][kx + 1];
            r += tempData[idx] * weight;
            g += tempData[idx + 1] * weight;
            b += tempData[idx + 2] * weight;
          }
        }

        const idx = (y * width + x) * 4;
        data[idx] = r / kernelSum;
        data[idx + 1] = g / kernelSum;
        data[idx + 2] = b / kernelSum;
      }
    }
  }

  /**
   * Sharpen edges to make text more readable
   */
  private sharpenEdges(imageData: ImageData): void {
    const width = imageData.width;
    const height = imageData.height;
    const data = imageData.data;
    const tempData = new Uint8ClampedArray(data);

    // Sharpen kernel
    const kernel = [
      [0, -1, 0],
      [-1, 5, -1],
      [0, -1, 0]
    ];

    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        let r = 0, g = 0, b = 0;

        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) {
            const idx = ((y + ky) * width + (x + kx)) * 4;
            const weight = kernel[ky + 1][kx + 1];
            r += tempData[idx] * weight;
            g += tempData[idx + 1] * weight;
            b += tempData[idx + 2] * weight;
          }
        }

        const idx = (y * width + x) * 4;
        data[idx] = this.clamp(r);
        data[idx + 1] = this.clamp(g);
        data[idx + 2] = this.clamp(b);
      }
    }
  }

  /**
   * Remove noise from the image
   */
  private removeNoise(data: Uint8ClampedArray): void {
    for (let i = 0; i < data.length; i += 4) {
      const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;

      // If pixel is very close to white (noise threshold), make it pure white
      if (avg > 240) {
        data[i] = 255;
        data[i + 1] = 255;
        data[i + 2] = 255;
      }
      // If pixel is very close to black, make it pure black
      else if (avg < 15) {
        data[i] = 0;
        data[i + 1] = 0;
        data[i + 2] = 0;
      }
    }
  }

  /**
   * Clamp value between 0 and 255
   */
  private clamp(value: number): number {
    return Math.max(0, Math.min(255, value));
  }
}
