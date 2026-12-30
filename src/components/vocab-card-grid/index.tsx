'use client';

import { spokenWord } from '@/utils/ruby-text.ts';
import { Box, Typography } from '@mui/material';
import { RubyProse } from '@/components/ruby-prose';
import { WordKanjiGlossList } from '@/components/kanji-gloss';
import { SpeakableSurface } from '@/components/speakable-surface';
import { VocabHeadword } from '@/components/vocab-headword';
import { cardVoice } from '@/constants/voicevox.ts';
import type { FlashcardCardType } from '@/constants/flashcards/collections.ts';
import { SaveableCard } from '@/features/flashcards/save-card-gesture.tsx';
import type { FlashcardItem } from '@/constants/flashcards/card-item.ts';
import { WORD_CARD_JA_FONT_SIZE, WORD_CARD_PADDING } from '@/theme/word-card.ts';

type VocabGridCard = {
  id: string;
  type: FlashcardCardType;
  /** A course word passes `vocabFlashcardItem(item)`. */
  item: FlashcardItem;
};

type VocabCardGridProps = {
  cards: VocabGridCard[];
};

export function VocabCardGrid({ cards }: VocabCardGridProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)'
        },
        gap: 1.5
      }}
    >
      {cards.map((card, index) => {
        const headword = card.item;

        return (
          <SaveableCard
            key={`vocab-${index}-${headword.kana}`}
            cardId={card.id}
            cardType={card.type}
            askText={headword.kanji ?? headword.kana}
            askContext={{ meaning: card.item.meaning }}
          >
            <SpeakableSurface
              text={spokenWord(headword)}
              voice={cardVoice(card)}
              sx={{
                p: WORD_CARD_PADDING,
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <VocabHeadword item={headword} sx={{ fontSize: WORD_CARD_JA_FONT_SIZE }} />
              <Typography variant="body2" sx={{ mt: 0.5 }}>
                <RubyProse text={card.item.meaning} />
              </Typography>
              <WordKanjiGlossList word={headword.kanji} cardPadding={WORD_CARD_PADDING} />
            </SpeakableSurface>
          </SaveableCard>
        );
      })}
    </Box>
  );
}
