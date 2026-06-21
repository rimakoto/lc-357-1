import { create } from 'zustand';

interface AsciiState {
  image: HTMLImageElement | null;
  imageUrl: string | null;
  asciiText: string;
  density: number;
  charSetKey: string;
  invert: boolean;
  fontSize: number;

  setImage: (image: HTMLImageElement | null, imageUrl: string | null) => void;
  setAsciiText: (text: string) => void;
  setDensity: (density: number) => void;
  setCharSetKey: (key: string) => void;
  setInvert: (invert: boolean) => void;
  setFontSize: (size: number) => void;
}

export const useAsciiStore = create<AsciiState>((set) => ({
  image: null,
  imageUrl: null,
  asciiText: '',
  density: 50,
  charSetKey: 'standard',
  invert: false,
  fontSize: 12,

  setImage: (image, imageUrl) => set({ image, imageUrl }),
  setAsciiText: (text) => set({ asciiText: text }),
  setDensity: (density) => set({ density }),
  setCharSetKey: (key) => set({ charSetKey: key }),
  setInvert: (invert) => set({ invert }),
  setFontSize: (fontSize) => set({ fontSize }),
}));
