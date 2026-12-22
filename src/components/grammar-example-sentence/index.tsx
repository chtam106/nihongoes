'use client';

import { rubyParts, rubyPlain } from '@/utils/ruby-text.ts';
import { useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import type { GrammarExample } from '@/types/course.ts';
import { GrammarHighlightedText } from '@/components/grammar-highlighted-text';
import { DialoguePlayButton } from '@/components/dialogue-play-button';
import { SectionHeaderWithTranslationToggle } from '@/components/section-header-with-translation';
import { SpeakableSurface } from '@/components/speakable-surface';
import { useTranslation } from '@/i18n/use-translation.ts';
import { useDialoguePlayer } from '@/utils/dialogue-player.ts';
import { formatJapaneseDisplay } from '@/utils/japanese-display.ts';
import { useUserPreferences } from '@/utils/user-preferences.ts';
import { subtleSurfaceSx } from '@/theme/surfaces.ts';

const SPEAKABLE_EXAMPLE_SX = {
  boxShadow: 'none',
  bgcolor: 'transparent',
  borderRadius: 1,
  px: 0.5,
  mx: -0.5
} as const;

type GrammarExampleSentenceProps = {
  example: GrammarExample;
};

/**
 * One example sentence in its own block, like a mini dialogue: a `Câu ví dụ` header with the play
 * button and the show/hide translation toggle, then the sentence (per the user's choice).
 */
export function GrammarExampleSentence({ example }: GrammarExampleSentenceProps) {
  const [preferences] = useUserPreferences();

  return <ExampleSentence key={String(preferences.showTranslationsByDefault)} example={example} />;
}

function ExampleSentence({ example }: GrammarExampleSentenceProps) {
  const { t, locale } = useTranslation();
  const [preferences] = useUserPreferences();
  const [showTranslation, setShowTranslation] = useState(preferences.showTranslationsByDefault);
  const spoken = rubyPlain(example.ja);
  const player = useDialoguePlayer([{ text: formatJapaneseDisplay(spoken), speaker: 'example' }]);
  // `display` (with 〔〕 for a dropped particle) carries its own ruby markup.
  const shown = rubyParts(example.display ?? example.ja);

  return (
    <Box sx={[subtleSurfaceSx, { px: 1.5, py: 1.5 }]}>
      <SectionHeaderWithTranslationToggle
        showTranslation={showTranslation}
        onToggle={
          preferences.showTranslation
            ? () => setShowTranslation((previous) => !previous)
            : undefined
        }
        action={<DialoguePlayButton status={player.status} onToggle={player.toggle} />}
        title={
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
            {t('course.grammarExampleSentence')}
          </Typography>
        }
      />
      <SpeakableSurface text={spoken} sx={SPEAKABLE_EXAMPLE_SX}>
        <GrammarHighlightedText
          text={shown.jp}
          ruby={shown.ruby}
          variant="body1"
          lang="ja"
          sx={{ fontWeight: 500 }}
        />
      </SpeakableSurface>
      {showTranslation && (
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.35 }}>
          {example.meaning[locale]}
        </Typography>
      )}
    </Box>
  );
}

type GrammarExampleListProps = {
  examples: GrammarExample[];
};

/** Stacked example sentences using the standard grammar-card presentation. */
export function GrammarExampleList({ examples }: GrammarExampleListProps) {
  return (
    <Stack spacing={2}>
      {examples.map((example, index) => (
        <GrammarExampleSentence key={`${example.ja}-${index}`} example={example} />
      ))}
    </Stack>
  );
}
