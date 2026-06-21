import { useEffect } from 'react';
import { useAsciiStore } from '@/store/useAsciiStore';
import { imageToAscii, CHAR_SETS } from '@/utils/asciiUtils';
import { ImageOff } from 'lucide-react';

export default function AsciiPreview() {
  const image = useAsciiStore((state) => state.image);
  const asciiText = useAsciiStore((state) => state.asciiText);
  const density = useAsciiStore((state) => state.density);
  const charSetKey = useAsciiStore((state) => state.charSetKey);
  const invert = useAsciiStore((state) => state.invert);
  const fontSize = useAsciiStore((state) => state.fontSize);
  const setAsciiText = useAsciiStore((state) => state.setAsciiText);

  useEffect(() => {
    if (!image) return;

    const charSet = CHAR_SETS[charSetKey] || CHAR_SETS.standard;
    const text = imageToAscii(image, density, charSet, invert);
    setAsciiText(text);
  }, [image, density, charSetKey, invert, setAsciiText]);

  if (!image || !asciiText) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-500">
        <ImageOff className="w-16 h-16 mb-4 opacity-50" />
        <p className="text-lg">请上传一张图片开始体验</p>
        <p className="text-sm mt-2">支持拖拽上传或点击选择文件</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-auto bg-[#0a0a0f] rounded-lg p-4 border border-gray-800">
        <pre
          className="font-mono whitespace-pre leading-[1.2] select-all"
          style={{
            fontSize: `${fontSize}px`,
            color: '#00ff88',
            textShadow: '0 0 5px rgba(0, 255, 136, 0.5)',
          }}
        >
          {asciiText}
        </pre>
      </div>
      <div className="mt-2 text-xs text-gray-500 flex justify-between">
        <span>字符数: {asciiText.replace(/\n/g, '').length}</span>
        <span>行数: {asciiText.split('\n').length - 1}</span>
      </div>
    </div>
  );
}
