import { useId } from 'react';
import { SvgIcon, type SvgIconProps } from '@mui/material';

type ReadingIconProps = SvgIconProps & {
  /** Crossed out while the readings are hidden. */
  off?: boolean;
};

/** The slash passes under the kana, so あ stays readable. */
const SLASH = 'M3 9.5 L21 22.5';

/** A kanji with a kana above it, the look of furigana: shows or hides the readings. */
export function ReadingIcon({ off = false, ...props }: ReadingIconProps) {
  const maskId = useId();

  return (
    <SvgIcon {...props}>
      {off && (
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" />
          <path d={SLASH} stroke="#000" strokeWidth="3" fill="none" />
        </mask>
      )}
      <g mask={off ? `url(#${maskId})` : undefined}>
        <text x="12" y="8" textAnchor="middle" fontSize="9" fontWeight="700">
          あ
        </text>
        <text x="12" y="22" textAnchor="middle" fontSize="14.5" fontWeight="600">
          字
        </text>
      </g>
      {off && <path d={SLASH} stroke="currentColor" strokeWidth="1.4" fill="none" />}
    </SvgIcon>
  );
}
