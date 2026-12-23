import type { MockMondaiKind } from '@/types/mock-test.ts';

/** The official Japanese name of each question type (問題), as JLPT documents call it. */
export const MOCK_MONDAI_NAMES: Record<MockMondaiKind, string> = {
  kanjiReading: '漢字読み',
  orthography: '表記',
  contextualVocab: '文脈規定',
  paraphrase: '言い換え類義',
  usage: '用法',
  grammarForm: '文の文法1（文法形式の判断）',
  sentenceComposition: '文の文法2（文の組み立て）',
  textGrammar: '文章の文法',
  shortReading: '内容理解（短文）',
  midReading: '内容理解（中文）',
  infoRetrieval: '情報検索',
  taskListening: '課題理解',
  pointListening: 'ポイント理解',
  utteranceListening: '発話表現',
  quickResponse: '即時応答'
};
