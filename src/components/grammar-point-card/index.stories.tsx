import type { Meta, StoryObj } from '@storybook/react-vite';
import { GrammarPointCard } from '@/components/grammar-point-card';

const meta = {
  title: 'Components/GrammarPointCard',
  component: GrammarPointCard,
  parameters: {
    layout: 'padded'
  },
  args: {
    number: '1',
    point: {
      pattern: 'N は N です',
      title: 'A là B (câu khẳng định)',
      explanation: 'Dùng は để đánh dấu chủ đề và です để khẳng định một cách lịch sự.',
      examples: [
        {
          ja: '私は学生です。',
          meaning: 'Tôi là học sinh.'
        },
        {
          ja: 'これは本です。',
          meaning: 'Đây là quyển sách.'
        }
      ]
    }
  }
} satisfies Meta<typeof GrammarPointCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const RedundantTitleHidden: Story = {
  args: {
    number: '4',
    point: {
      pattern: 'どこ / どちら',
      title: 'どこ / どちら',
      explanation:
        'どこ hỏi nơi chốn. どちら lịch sự hơn và cũng hỏi được phương hướng hoặc địa điểm.',
      examples: [
        {
          ja: 'お手洗いは どこですか。',
          meaning: 'Nhà vệ sinh ở đâu?'
        }
      ]
    }
  }
};

export const MiniDialogue: Story = {
  args: {
    number: '12',
    point: {
      pattern: '〜 ね',
      title: 'ね (nhỉ / đúng không ạ)',
      explanation:
        'Thêm ね cuối câu để xin đồng ý, thể hiện đồng cảm, hoặc xác nhận lại — giống "nhỉ", "đúng không" trong tiếng Việt.',
      examples: [
        {
          ja: '毎日 １０時まで 勉強します。',
          meaning: 'Hàng ngày tôi học đến 10 giờ.',
          dialogueGroup: 'sympathy'
        },
        {
          ja: '大変ですね。',
          meaning: 'Vất vả quá nhỉ.',
          dialogueGroup: 'sympathy'
        },
        {
          ja: '山田さんの 電話番号は ８７１ の ６８１３ です。',
          meaning: 'Số điện thoại của anh Yamada là 871-6813.',
          dialogueGroup: 'confirm'
        },
        {
          ja: '８７１ の ６８１３ ですね。',
          meaning: '871-6813, đúng không ạ.',
          dialogueGroup: 'confirm'
        }
      ]
    }
  }
};
