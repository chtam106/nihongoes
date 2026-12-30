import { describe, expect, it, vi } from 'vitest';
import { chatGptAsk, chatGptUrl, googleTranslateUrl, openChatGpt } from './study-menu.ts';

function params(url: string) {
  return new URL(url).searchParams;
}

describe('chatGptAsk', () => {
  it('names the word and gives the meaning on the card to compare', () => {
    const prompt = chatGptAsk('できます [道が〜]', {
      locale: 'vi',
      type: 'vocab',
      context: { meaning: 'được xây xong' }
    });

    expect(prompt).toMatch(/^Từ tiếng Nhật: できます \[道が〜\]\n/);
    expect(prompt).toContain('- Nghĩa: được xây xong\n');
  });
});

describe('openChatGpt', () => {
  it('copies the prompt before it opens ChatGPT', () => {
    const steps: string[] = [];
    document.execCommand = vi.fn(() => {
      const event = new Event('copy', { bubbles: true }) as ClipboardEvent;
      Object.defineProperty(event, 'clipboardData', {
        value: { setData: (_type: string, text: string) => steps.push(text) }
      });
      return document.dispatchEvent(event);
    });
    const open = vi.spyOn(window, 'open').mockImplementation((url) => {
      steps.push(String(url));
      return null;
    });

    openChatGpt('鳥', {
      locale: 'vi',
      type: 'vocab',
      context: { meaning: 'chim' }
    });

    const options = {
      locale: 'vi',
      type: 'vocab',
      context: { meaning: 'chim' }
    } as const;
    expect(steps).toEqual([chatGptAsk('鳥', options), chatGptUrl('鳥', options)]);
    open.mockRestore();
  });
});

describe('chatGptUrl', () => {
  it('carries the prompt in ?prompt=, not ?q=, which ChatGPT drops', () => {
    const url = params(
      chatGptUrl('鳥', {
        locale: 'vi',
        type: 'vocab'
      })
    );

    expect(url.has('q')).toBe(false);
    expect(url.get('prompt')).toBe(
      chatGptAsk('鳥', {
        locale: 'vi',
        type: 'vocab'
      })
    );
  });
});

describe('googleTranslateUrl', () => {
  it('translates Japanese into the page language', () => {
    const vi = params(googleTranslateUrl('私は学生です', 'vi'));
    expect(vi.get('sl')).toBe('ja');
    expect(vi.get('tl')).toBe('vi');
    expect(vi.get('text')).toBe('私は学生です');

    expect(params(googleTranslateUrl('アメリカ', 'vi')).get('tl')).toBe('vi');
  });

  it('translates into English on an English page', () => {
    expect(params(googleTranslateUrl('アメリカ', 'en')).get('tl')).toBe('en');
  });

  it('translates a meaning (no Japanese) into Japanese', () => {
    const url = params(googleTranslateUrl('bạn, anh/chị', 'vi'));
    expect(url.get('sl')).toBe('auto');
    expect(url.get('tl')).toBe('ja');
    expect(url.get('text')).toBe('bạn, anh/chị');
  });
});
