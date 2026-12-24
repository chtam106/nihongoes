import { rubyPlain, rubySegments } from '@/utils/ruby-text.ts';
import type { ReactNode } from 'react';
import { Stack, Typography } from '@mui/material';
import {
  DialogueLineLayout,
  dialogueJapaneseTypographySx
} from '@/components/dialogue-line-layout';
import { SpeakerIconColumn, SpeakerIconSpacer } from '@/components/dialogue-speaker-icon';
import type { ConversationLine, ConversationSpeaker } from '@/constants/courses/index.ts';
import { SpeakableSurface } from '@/components/speakable-surface';
import { playingLineSx } from '@/components/dialogue-play-button';
import { conversationVoices, type DialogueVoiceOrder } from '@/constants/voicevox.ts';
import { renderRubyText } from '@/utils/japanese-text.tsx';
import type { Locale } from '@/types/i18n.ts';

export type ConversationTurn = {
  speakerId: string;
  speakerName: string;
  color: string;
  /** VOICEVOX voice for this speaker in the scene. */
  voice?: number;
  lines: ConversationLine[];
};

/** Groups consecutive lines by speaker into dialogue turns. */
export function groupConversationTurns(
  lines: ConversationLine[],
  speakerById: Map<string, ConversationSpeaker>,
  colorMap: Map<string, string>,
  fallbackColor: string,
  mainVoices: DialogueVoiceOrder
): ConversationTurn[] {
  const turns: ConversationTurn[] = [];
  const voices = conversationVoices([...speakerById.values()], lines, mainVoices);

  for (const line of lines) {
    const speaker = speakerById.get(line.speakerId);

    if (!speaker) {
      continue;
    }

    const last = turns[turns.length - 1];

    if (last && last.speakerId === line.speakerId) {
      last.lines.push(line);
      continue;
    }

    turns.push({
      speakerId: line.speakerId,
      speakerName: speaker.name,
      color: colorMap.get(line.speakerId) ?? fallbackColor,
      voice: voices.get(line.speakerId),
      lines: [line]
    });
  }

  return turns;
}

const speakableSurfaceSx = {
  boxShadow: 'none',
  bgcolor: 'transparent',
  borderRadius: 1,
  px: 0.5,
  mx: -0.5
} as const;

type ConversationLineRowProps = {
  line: ConversationLine;
  locale: Locale;
  showTranslation: boolean;
  icon: ReactNode;
  voice?: number;
  /** The line is being read by the scene's read-all button. */
  playing: boolean;
};

function ConversationLineRow({
  line,
  locale,
  showTranslation,
  icon,
  voice,
  playing
}: ConversationLineRowProps) {
  const hasRuby = Boolean(rubySegments(line.ja));

  return (
    <DialogueLineLayout
      icon={icon}
      japanese={
        <SpeakableSurface
          text={rubyPlain(line.ja)}
          voice={voice}
          sx={[speakableSurfaceSx, playing && playingLineSx]}
        >
          <Typography variant="body1" lang="ja" sx={dialogueJapaneseTypographySx(hasRuby)}>
            {renderRubyText(line.ja)}
          </Typography>
        </SpeakableSurface>
      }
      translation={
        showTranslation && (
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.35 }}>
            {line.meaning[locale]}
          </Typography>
        )
      }
    />
  );
}

type ConversationTurnGroupProps = {
  turn: ConversationTurn;
  locale: Locale;
  showTranslation: boolean;
  /** The line being read by the scene's read-all button, if it is in this turn. */
  playingLine?: ConversationLine;
};

/** One speaker turn: consecutive lines with a colored speaker icon. */
export function ConversationTurnGroup({
  turn,
  locale,
  showTranslation,
  playingLine
}: ConversationTurnGroupProps) {
  return (
    <Stack spacing={1}>
      {turn.lines.map((line, index) => (
        <ConversationLineRow
          key={`${line.ja}-${index}`}
          line={line}
          locale={locale}
          showTranslation={showTranslation}
          voice={turn.voice}
          playing={line === playingLine}
          icon={
            index === 0 ? (
              <SpeakerIconColumn
                color={turn.color}
                label={turn.speakerName}
                hasRuby={Boolean(rubySegments(line.ja))}
              />
            ) : (
              <SpeakerIconSpacer />
            )
          }
        />
      ))}
    </Stack>
  );
}
