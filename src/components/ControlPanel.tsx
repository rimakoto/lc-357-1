import { useAsciiStore } from '@/store/useAsciiStore';
import { CHAR_SETS, CHAR_SET_NAMES } from '@/utils/asciiUtils';
import { GripVertical, FlipVertical2 } from 'lucide-react';

export default function ControlPanel() {
  const density = useAsciiStore((state) => state.density);
  const charSetKey = useAsciiStore((state) => state.charSetKey);
  const invert = useAsciiStore((state) => state.invert);
  const setDensity = useAsciiStore((state) => state.setDensity);
  const setCharSetKey = useAsciiStore((state) => state.setCharSetKey);
  const setInvert = useAsciiStore((state) => state.setInvert);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
            <GripVertical className="w-4 h-4 text-emerald-400" />
            字符密度
          </label>
          <span className="text-sm text-emerald-400 font-mono font-bold">
            {density}
          </span>
        </div>
        <input
          type="range"
          min="10"
          max="200"
          value={density}
          onChange={(e) => setDensity(Number(e.target.value))}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>粗糙</span>
          <span>细腻</span>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-300 mb-3 block">
          字符集
        </label>
        <div className="grid grid-cols-3 gap-2">
          {Object.keys(CHAR_SETS).map((key) => (
            <button
              key={key}
              onClick={() => setCharSetKey(key)}
              className={`
                py-2 px-3 rounded-lg text-sm font-medium
                transition-all duration-200
                ${charSetKey === key
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-lg shadow-emerald-500/10'
                  : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600 hover:text-gray-300'
                }
              `}
            >
              {CHAR_SET_NAMES[key]}
            </button>
          ))}
        </div>
        <div className="mt-3 p-3 bg-gray-800/50 rounded-lg font-mono text-xs text-gray-400 overflow-x-auto whitespace-nowrap">
          {CHAR_SETS[charSetKey].trim() || '(空)'}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-300 mb-3 block">
          显示效果
        </label>
        <button
          onClick={() => setInvert(!invert)}
          className={`
            w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg
            transition-all duration-200 font-medium text-sm
            ${invert
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
              : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600'
            }
          `}
        >
          <FlipVertical2 className="w-4 h-4" />
          {invert ? '反转：开' : '反转：关'}
        </button>
      </div>
    </div>
  );
}
