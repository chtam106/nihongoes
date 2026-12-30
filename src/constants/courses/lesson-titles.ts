import type { Bilingual } from '@/i18n/bilingual.ts';
import type { CourseLevel, Lesson } from './types.ts';

// The menu is on every page and needs only the names of the lessons. Like `summaries.ts`, this
// DUPLICATES the data of each lesson: reading it from the lessons sent the whole course (about
// 1.4 MB of JavaScript) to every page. `lesson-titles.test.ts` fails when the two differ.

export type LessonTitle = Pick<Lesson<Bilingual>, 'id' | 'number' | 'title'>;

export const lessonTitles: Record<CourseLevel, LessonTitle[]> = {
  n5: [
    {
      id: 'lesson-1',
      number: 1,
      title: {
        vi: 'Tôi là Tanaka',
        en: "I'm Tanaka"
      }
    },
    {
      id: 'lesson-2',
      number: 2,
      title: {
        vi: 'Cái này là gì?',
        en: 'What is this?'
      }
    },
    {
      id: 'lesson-3',
      number: 3,
      title: {
        vi: 'Nhà vệ sinh ở đâu?',
        en: 'Where is the restroom?'
      }
    },
    {
      id: 'lesson-4',
      number: 4,
      title: {
        vi: 'Mấy giờ rồi?',
        en: 'What time is it?'
      }
    },
    {
      id: 'lesson-5',
      number: 5,
      title: {
        vi: 'Bạn đi đâu?',
        en: 'Where are you going?'
      }
    },
    {
      id: 'lesson-6',
      number: 6,
      title: {
        vi: 'Đi cùng tôi nhé?',
        en: 'Would you like to come with me?'
      }
    },
    {
      id: 'lesson-7',
      number: 7,
      title: {
        vi: 'Tôi được một người bạn tặng quà',
        en: 'I got a present from a friend'
      }
    },
    {
      id: 'lesson-8',
      number: 8,
      title: {
        vi: 'Kyoto yên tĩnh và đẹp',
        en: 'Kyoto is quiet and beautiful'
      }
    },
    {
      id: 'lesson-9',
      number: 9,
      title: {
        vi: 'Tôi thích món ăn Nhật Bản',
        en: 'I like Japanese food'
      }
    },
    {
      id: 'lesson-10',
      number: 10,
      title: {
        vi: 'Có con mèo ở dưới bàn',
        en: 'There is a cat under the desk'
      }
    },
    {
      id: 'lesson-11',
      number: 11,
      title: {
        vi: 'Mất bao lâu?',
        en: 'How long does it take?'
      }
    },
    {
      id: 'lesson-12',
      number: 12,
      title: {
        vi: 'Tàu hay xe buýt nhanh hơn?',
        en: 'Which is faster, the train or the bus?'
      }
    },
    {
      id: 'lesson-13',
      number: 13,
      title: {
        vi: 'Tôi muốn đi Nhật Bản',
        en: 'I want to go to Japan'
      }
    },
    {
      id: 'lesson-14',
      number: 14,
      title: {
        vi: 'Hãy rẽ phải ở đây',
        en: 'Turn right here, please'
      }
    },
    {
      id: 'lesson-15',
      number: 15,
      title: {
        vi: 'Tôi chụp ảnh ở đây được không?',
        en: 'May I take photos here?'
      }
    },
    {
      id: 'lesson-16',
      number: 16,
      title: {
        vi: 'Sáng dậy, ăn sáng rồi đi làm',
        en: 'Getting up, eating breakfast and going to work'
      }
    },
    {
      id: 'lesson-17',
      number: 17,
      title: {
        vi: 'Bạn phải uống thuốc',
        en: 'You have to take your medicine'
      }
    },
    {
      id: 'lesson-18',
      number: 18,
      title: {
        vi: 'Bạn có biết bơi không?',
        en: 'Can you swim?'
      }
    },
    {
      id: 'lesson-19',
      number: 19,
      title: {
        vi: 'Bạn đã từng leo núi Phú Sĩ chưa?',
        en: 'Have you ever climbed Mount Fuji?'
      }
    },
    {
      id: 'lesson-20',
      number: 20,
      title: {
        vi: 'Mai đi uống cà phê không?',
        en: 'Want to get coffee tomorrow?'
      }
    },
    {
      id: 'lesson-21',
      number: 21,
      title: {
        vi: 'Tôi nghĩ ngày mai trời sẽ mưa',
        en: 'I think it will rain tomorrow'
      }
    },
    {
      id: 'lesson-22',
      number: 22,
      title: {
        vi: 'Cái bánh mẹ tôi làm',
        en: 'The cake my mother made'
      }
    },
    {
      id: 'lesson-23',
      number: 23,
      title: {
        vi: 'Bấm nút này là cửa mở',
        en: 'Press this button and the door opens'
      }
    },
    {
      id: 'lesson-24',
      number: 24,
      title: {
        vi: 'Một người bạn đã xách túi giúp tôi',
        en: 'A friend carried my bag for me'
      }
    },
    {
      id: 'lesson-25',
      number: 25,
      title: {
        vi: 'Dù trời mưa tôi vẫn đi',
        en: "I'll go even if it rains"
      }
    }
  ],
  n4: [
    {
      id: 'lesson-26',
      number: 26,
      title: {
        vi: 'Sao bạn đến muộn thế?',
        en: 'Why were you late?'
      }
    },
    {
      id: 'lesson-27',
      number: 27,
      title: {
        vi: 'Tôi nói được một chút tiếng Nhật',
        en: 'I can speak a little Japanese'
      }
    },
    {
      id: 'lesson-28',
      number: 28,
      title: {
        vi: 'Vừa uống cà phê vừa đọc sách',
        en: 'Reading while drinking coffee'
      }
    },
    {
      id: 'lesson-29',
      number: 29,
      title: {
        vi: 'Tôi để quên ô trên tàu mất rồi',
        en: 'I left my umbrella on the train'
      }
    },
    {
      id: 'lesson-30',
      number: 30,
      title: {
        vi: 'Tôi đã mua sẵn vé rồi',
        en: 'I already bought the tickets'
      }
    },
    {
      id: 'lesson-31',
      number: 31,
      title: {
        vi: 'Sang năm tôi định đi du học',
        en: "I'm thinking of studying abroad next year"
      }
    },
    {
      id: 'lesson-32',
      number: 32,
      title: {
        vi: 'Bạn nên đi ngủ sớm',
        en: 'You should go to bed early'
      }
    },
    {
      id: 'lesson-33',
      number: 33,
      title: {
        vi: 'Biển báo này nghĩa là gì?',
        en: 'What does this sign mean?'
      }
    },
    {
      id: 'lesson-34',
      number: 34,
      title: {
        vi: 'Làm theo đúng như tôi đã chỉ',
        en: 'Do it just as I showed you'
      }
    },
    {
      id: 'lesson-35',
      number: 35,
      title: {
        vi: 'Càng luyện tập càng giỏi',
        en: 'The more you practice, the better you get'
      }
    },
    {
      id: 'lesson-36',
      number: 36,
      title: {
        vi: 'Tôi đã đọc được chữ Hán rồi',
        en: 'I can read kanji now'
      }
    },
    {
      id: 'lesson-37',
      number: 37,
      title: {
        vi: 'Tôi bị thầy mắng',
        en: 'I was scolded by my teacher'
      }
    },
    {
      id: 'lesson-38',
      number: 38,
      title: {
        vi: 'Tôi quên tắt đèn mất rồi',
        en: 'I forgot to turn off the light'
      }
    },
    {
      id: 'lesson-39',
      number: 39,
      title: {
        vi: 'Vì trời mưa nên tôi đến muộn',
        en: 'I was late because of the rain'
      }
    },
    {
      id: 'lesson-40',
      number: 40,
      title: {
        vi: 'Tôi thử hỏi nhân viên xem sao',
        en: "I'll try asking the staff"
      }
    },
    {
      id: 'lesson-41',
      number: 41,
      title: {
        vi: 'Thầy đã sửa giúp bài cho tôi',
        en: 'My teacher corrected my composition for me'
      }
    },
    {
      id: 'lesson-42',
      number: 42,
      title: {
        vi: 'Tôi tiết kiệm tiền để đi du lịch',
        en: "I'm saving money for a trip"
      }
    },
    {
      id: 'lesson-43',
      number: 43,
      title: {
        vi: 'Trời có vẻ sắp mưa rồi',
        en: "It looks like it's about to rain"
      }
    },
    {
      id: 'lesson-44',
      number: 44,
      title: {
        vi: 'Tôi ăn nhiều bánh quá',
        en: 'I ate too much cake'
      }
    },
    {
      id: 'lesson-45',
      number: 45,
      title: {
        vi: 'Học rồi mà vẫn quên',
        en: 'Even though I studied, I forgot'
      }
    },
    {
      id: 'lesson-46',
      number: 46,
      title: {
        vi: 'Tôi vừa mới về đến nhà',
        en: 'I just got home'
      }
    },
    {
      id: 'lesson-47',
      number: 47,
      title: {
        vi: 'Nghe nói ngày mai tuyết rơi',
        en: 'I hear it will snow tomorrow'
      }
    },
    {
      id: 'lesson-48',
      number: 48,
      title: {
        vi: 'Cho phép tôi nghỉ một hôm nhé?',
        en: 'Could you let me take a day off?'
      }
    },
    {
      id: 'lesson-49',
      number: 49,
      title: {
        vi: 'Giám đốc sắp tới nơi ạ',
        en: 'The company president will be here soon'
      }
    },
    {
      id: 'lesson-50',
      number: 50,
      title: {
        vi: 'Để tôi xách giúp túi cho ạ',
        en: 'Let me carry your bag'
      }
    }
  ]
};
