import { inLocale, type Bilingual } from '@/i18n/bilingual.ts';
import { perLocale, type Locale } from '@/i18n/locale.ts';

/** One of the 214 traditional Kangxi radicals (部首) used to build kanji. */
export type Radical<T = string> = {
  /** Traditional Kangxi index (data identity / usage keys). Card tags use stroke-order index. */
  number: number;
  /** The radical character in its standalone form. */
  char: string;
  /** Common combining forms (e.g. 人 -> 亻). Shown on the card, asked in the quiz, and made into flashcards. */
  variants?: string[];
  /**
   * A short note under a variant glyph on a flashcard's Japanese front face, for a glyph that two
   * radicals share (阝 is 邑 on the right, 阜 on the left), so the card says which one it asks.
   */
  variantNotes?: Record<string, T>;
  /** Stroke count of the radical. */
  strokes: number;
  /** Sino-Vietnamese reading (Hán-Việt), e.g. `khuyển`. Empty in English. */
  hanViet: string;
  /** Plain meanings only - NO `hán-việt - ` prefix in vi. */
  meaning: T;
  /** Extra sense when used as a building block in other kanji (optional). */
  componentMeaning?: T;
};

/** The radical's meaning with its Hán-Việt first: `[Khuyển] con chó`; the meaning alone in English. */
export function formatRadicalMeaning(radical: Radical): string {
  if (!radical.hanViet) {
    return radical.meaning;
  }

  const capitalized = radical.hanViet.charAt(0).toUpperCase() + radical.hanViet.slice(1);

  return `[${capitalized}] ${radical.meaning}`;
}

/** Component-sense gloss when the radical is used as a building block, if any. */
export function formatRadicalComponentMeaning(radical: Radical): string | undefined {
  return radical.componentMeaning;
}

const radicals: Radical<Bilingual>[] = [
  {
    number: 1,
    char: '一',
    strokes: 1,
    hanViet: 'nhất',
    meaning: {
      vi: 'một, số một, thứ nhất, duy nhất, thống nhất, khởi đầu, toàn bộ',
      en: 'one, the number one, first, sole, unity, beginning, the whole'
    },
    componentMeaning: {
      vi: 'Biểu thị số lượng một, sự khởi đầu, sự thống nhất, mặt phẳng hoặc đường ranh giới trên-dưới.',
      en: 'Shows the number one, a beginning, unity, or a flat surface or line between top and bottom.'
    }
  },
  {
    number: 2,
    char: '丨',
    strokes: 1,
    hanViet: 'cổn',
    meaning: {
      vi: 'nét sổ thẳng từ trên xuống dưới, cây gậy, trục thẳng đứng, sự thông suốt',
      en: 'vertical stroke from top to bottom, staff, upright axis, passing through'
    },
    componentMeaning: {
      vi: 'Thường là nét sổ thẳng, trục dọc chia hoặc nối phần trên và dưới (như trong 中).',
      en: 'Usually a vertical stroke, an upright axis that splits or links top and bottom (as in 中).'
    }
  },
  {
    number: 3,
    char: '丶',
    strokes: 1,
    hanViet: 'chủ',
    meaning: {
      vi: 'nét chấm, điểm, ngọn đèn/ánh sáng nhỏ, dấu hiệu, trọng tâm',
      en: 'dot, point, small flame or light, mark, focus'
    },
    componentMeaning: {
      vi: 'Thường là nét chấm nhỏ, điểm nhấn (như trong 主, 丸).',
      en: 'Usually a small dot or mark (as in 主, 丸).'
    }
  },
  {
    number: 4,
    char: '丿',
    strokes: 1,
    hanViet: 'phiệt',
    meaning: {
      vi: 'nét phẩy (kéo từ trên phải xuống dưới trái), sự lướt qua, chuyển động nghiêng',
      en: 'left-falling stroke (from top right down to bottom left), sweeping past, slanting motion'
    },
    componentMeaning: {
      vi: 'Thường chỉ là một nét phẩy trong chữ, không mang nghĩa riêng.',
      en: 'Usually just a falling stroke in the kanji, with no meaning of its own.'
    }
  },
  {
    number: 5,
    char: '乙',
    variants: ['乚'],
    strokes: 1,
    hanViet: 'ất',
    meaning: {
      vi: 'thiên can thứ hai (Ất), vật uốn cong/mầm non uốn lượn, sự chuyển tiếp',
      en: 'second of the ten old calendar signs (like B in A, B, C), something bent or a curling sprout, transition'
    },
    componentMeaning: {
      vi: 'Thường là nét cong có móc ở đáy hoặc bên phải chữ (như trong 九, 乳), ít khi mang nghĩa riêng.',
      en: 'Usually a bent, hooked stroke at the bottom or right of a kanji (as in 九, 乳), rarely with a meaning of its own.'
    }
  },
  {
    number: 6,
    char: '亅',
    strokes: 1,
    hanViet: 'quyết',
    meaning: {
      vi: 'nét sổ móc (kéo thẳng xuống rồi hất móc sang trái), cái móc, sự giữ lại/kết thúc',
      en: 'hooked vertical stroke (straight down, then hooking left), hook, holding back or ending'
    },
    componentMeaning: {
      vi: 'Thường chỉ là nét sổ có móc (như trong 事, 予), không mang nghĩa riêng.',
      en: 'Usually just a hooked vertical stroke (as in 事, 予), with no meaning of its own.'
    }
  },
  {
    number: 7,
    char: '二',
    strokes: 2,
    hanViet: 'nhị',
    meaning: {
      vi: 'hai, số hai, đôi, hai tầng/hai mặt, sự song song',
      en: 'two, the number two, pair, two layers or two sides, parallel'
    },
    componentMeaning: {
      vi: 'Biểu thị số hai, cặp/đôi, hai tầng (trên-dưới, trời-đất). Trong 五, 井 chỉ là một phần hình dạng.',
      en: 'Shows the number two, a pair, or two levels (top and bottom, heaven and earth). In 五 and 井 it is only part of the shape.'
    }
  },
  {
    number: 8,
    char: '亠',
    strokes: 2,
    hanViet: 'đầu',
    meaning: {
      vi: 'phần trên, phần đỉnh, nắp đậy phía trên',
      en: 'top part, lid or cover on top'
    },
    componentMeaning: {
      vi: 'Thường đóng vai trò phần đỉnh, phần đầu hoặc nắp che phía trên của chữ.',
      en: 'Usually serves as the top, head or lid of the character.'
    }
  },
  {
    number: 9,
    char: '人',
    variants: ['亻', '𠆢'],
    strokes: 2,
    hanViet: 'nhân',
    meaning: {
      vi: 'người, con người, nhân loại, thân người, cá nhân',
      en: 'person, human being, mankind, human body, individual'
    },
    componentMeaning: {
      vi: 'Thường chỉ con người, hành động/trạng thái/tính cách/quan hệ của con người.',
      en: 'Usually refers to people, their actions, states, character or relationships.'
    }
  },
  {
    number: 10,
    char: '儿',
    strokes: 2,
    hanViet: 'nhân',
    meaning: {
      vi: 'chân người, người đi, trẻ con (nghĩa phụ)',
      en: "a person's legs, a walking person, child (secondary sense)"
    },
    componentMeaning: {
      vi: 'Thường chỉ chân người, người đang đi (như trong 元, 先, 兄, 光).',
      en: 'Usually pictures human legs or a walking person (as in 元, 先, 兄, 光).'
    }
  },
  {
    number: 11,
    char: '入',
    strokes: 2,
    hanViet: 'nhập',
    meaning: {
      vi: 'vào, đi vào, đưa vào, nhận vào, thu nạp, hòa vào, thấm vào, nộp/dâng',
      en: 'enter, go in, put in, take in, admit, blend in, soak in, hand in or offer'
    },
    componentMeaning: {
      vi: 'Biểu thị chuyển động đi vào/hướng vào trong, sự tiếp nhận/gia nhập/thẩm thấu.',
      en: 'Shows movement inward, receiving, joining or soaking in.'
    }
  },
  {
    number: 12,
    char: '八',
    variants: ['丷'],
    strokes: 2,
    hanViet: 'bát',
    meaning: {
      vi: 'tám, số tám, tách ra, chia đều, phân tán ra hai phía',
      en: 'eight, the number eight, split apart, divide evenly, spread to both sides'
    },
    componentMeaning: {
      vi: 'Thường gợi ý chia tách, phân tán, mở rộng ra hai phía, hoặc số lượng tám.',
      en: 'Usually suggests splitting, scattering or opening out to both sides, or the number eight.'
    }
  },
  {
    number: 13,
    char: '冂',
    strokes: 2,
    hanViet: 'quynh',
    meaning: {
      vi: 'khung mở phía dưới, phạm vi bao ngoài, vùng đất xa (nghĩa cổ)',
      en: 'frame open at the bottom, outer boundary, remote borderland (old sense)'
    },
    componentMeaning: {
      vi: 'Thường tạo khung bao che phía trên và hai bên để chứa nội dung bên trong, chỉ phạm vi hoặc không gian bao bọc.',
      en: 'Usually forms a frame over the top and both sides to hold what is inside, showing a range or an enclosed space.'
    }
  },
  {
    number: 14,
    char: '冖',
    strokes: 2,
    hanViet: 'mịch',
    meaning: {
      vi: 'khăn trùm/mái che, che phủ, bao trùm từ phía trên',
      en: 'cloth cover or roof, covering, spreading over from above'
    },
    componentMeaning: {
      vi: 'Thường biểu thị sự che phủ, trùm lên từ trên (như trong 写, 冠).',
      en: 'Usually shows covering or something laid over the top (as in 写, 冠).'
    }
  },
  {
    number: 15,
    char: '冫',
    strokes: 2,
    hanViet: 'băng',
    meaning: {
      vi: 'băng, nước đá, lạnh lẽo, đông cứng, giá rét',
      en: 'ice, frozen water, cold, freezing, frost'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến băng giá, thời tiết lạnh, cảm giác rét/lạnh hoặc trạng thái đông cứng/giảm sút.',
      en: 'Usually relates to ice, cold weather, feeling cold, or a frozen or dwindling state.'
    }
  },
  {
    number: 16,
    char: '几',
    strokes: 2,
    hanViet: 'kỷ',
    meaning: {
      vi: 'cái bàn nhỏ/ghế đẩu, bệ đỡ, khung chân',
      en: 'small table or stool, stand, legged frame'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cái ghế, bệ đỡ (như trong 机). Trong 凡 chỉ là một phần hình dạng.',
      en: 'Usually relates to a stool or stand (as in 机). In 凡 it is only part of the shape.'
    }
  },
  {
    number: 17,
    char: '凵',
    strokes: 2,
    hanViet: 'khảm',
    meaning: {
      vi: 'hố trũng/miệng hố, chỗ lõm xuống, khung mở phía trên, cái hộp/thùng mở miệng',
      en: 'pit or its opening, hollow, frame open at the top, open box or container'
    },
    componentMeaning: {
      vi: 'Thường gợi hố, chỗ trũng, vật chứa mở phía trên (như trong 凶). Trong 出 chỉ là một phần hình dạng.',
      en: 'Usually suggests a pit, a hollow, or a container open at the top (as in 凶). In 出 it is only part of the shape.'
    }
  },
  {
    number: 18,
    char: '刀',
    variants: ['刂'],
    strokes: 2,
    hanViet: 'đao',
    meaning: {
      vi: 'con dao, cây đao, lưỡi dao, sự cắt/gọt/phân chia/sắc bén',
      en: 'knife, sword, blade, cutting, carving, dividing, sharpness'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến dao/vũ khí sắc, hành động cắt, xẻ, phân chia, gọt giũa hoặc tính sắc bén/quyết đoán.',
      en: 'Usually relates to knives or sharp weapons, cutting, splitting, dividing, carving, or sharpness and decisiveness.'
    }
  },
  {
    number: 19,
    char: '力',
    strokes: 2,
    hanViet: 'lực',
    meaning: {
      vi: 'sức mạnh, sức lực, năng lực, nỗ lực, sự tác động',
      en: 'strength, power, ability, effort, force'
    },
    componentMeaning: {
      vi: 'Thường biểu thị sức lực, sự cố gắng, khả năng hành động hoặc sự tác động mạnh.',
      en: 'Usually shows strength, effort, the ability to act, or a strong force.'
    }
  },
  {
    number: 20,
    char: '勹',
    strokes: 2,
    hanViet: 'bao',
    meaning: {
      vi: 'bao bọc, ôm lấy, gói lại, bao quanh',
      en: 'wrap, embrace, bundle up, surround'
    },
    componentMeaning: {
      vi: 'Thường biểu thị sự bao bọc, gói ghém, ôm lấy hoặc giới hạn bên trong một đường bao.',
      en: 'Usually shows wrapping, bundling, embracing, or being held inside an outline.'
    }
  },
  {
    number: 21,
    char: '匕',
    strokes: 2,
    hanViet: 'chủy',
    meaning: {
      vi: 'cái thìa/muỗng, dao găm nhỏ, vật có đầu mũi/cong',
      en: 'spoon, small dagger, something with a curved point'
    },
    componentMeaning: {
      vi: 'Thường gợi hình cái thìa hoặc người quay ngược. Trong 化 bộ này gợi sự biến đổi. Trong 北 chỉ là một phần hình dạng.',
      en: 'Usually pictures a spoon or a person turned around. In 化 it suggests change. In 北 it is only part of the shape.'
    }
  },
  {
    number: 22,
    char: '匚',
    strokes: 2,
    hanViet: 'phương',
    meaning: {
      vi: 'cái hộp/tráp/tủ đựng mở một phía, khung vuông mở bên phải',
      en: 'box, chest or cabinet open on one side, square frame open to the right'
    },
    componentMeaning: {
      vi: 'Thường gợi ý hộp đựng, vật chứa hoặc khung bao che một phần.',
      en: 'Usually suggests a box, a container, or a frame that partly encloses.'
    }
  },
  {
    number: 23,
    char: '匸',
    strokes: 2,
    hanViet: 'hễ',
    meaning: {
      vi: 'che giấu, ẩn náu, khuất lấp, khung che chắn',
      en: 'hide, conceal, be out of sight, screening frame'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến sự che khuất, ẩn giấu hoặc khung bao bọc.',
      en: 'Usually relates to hiding, concealment, or an enclosing frame.'
    }
  },
  {
    number: 24,
    char: '十',
    strokes: 2,
    hanViet: 'thập',
    meaning: {
      vi: 'mười, số mười, đầy đủ/hoàn chỉnh, giao nhau hình chữ thập',
      en: 'ten, the number ten, complete or whole, crossing like a plus sign'
    },
    componentMeaning: {
      vi: 'Biểu thị số mười, sự giao cắt/hội tụ, hoặc tính đầy đủ.',
      en: 'Shows the number ten, crossing or meeting, or completeness.'
    }
  },
  {
    number: 25,
    char: '卜',
    strokes: 2,
    hanViet: 'bốc',
    meaning: {
      vi: 'xem bói, bói toán, dự đoán, vết rạn/dấu hiệu trên mai rùa/xương thú khi bói',
      en: 'divination, fortune-telling, prediction, cracks or signs on a turtle shell or bone used to divine'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến bói toán, đoán định, dấu hiệu (như trong 占), đôi khi gợi âm (như trong 朴).',
      en: 'Usually relates to divination, foretelling or signs (as in 占), and sometimes hints at sound (as in 朴).'
    }
  },
  {
    number: 26,
    char: '卩',
    variants: ['⺋'],
    strokes: 2,
    hanViet: 'tiết',
    meaning: {
      vi: 'người quỳ, ấn tín/thẻ tín vật, đốt tre (nghĩa của tên gọi Tiết)',
      en: 'kneeling person, seal or tally used as a token, bamboo joint (the ふし in its Japanese name, ふしづくり)'
    },
    componentMeaning: {
      vi: 'Thường chỉ người quỳ (như trong 印, 危, 卵), hoặc liên quan đến ấn tín/quyền lực.',
      en: 'Usually shows a kneeling person (as in 印, 危, 卵), or relates to seals and authority.'
    }
  },
  {
    number: 27,
    char: '厂',
    strokes: 2,
    hanViet: 'hán',
    meaning: {
      vi: 'vách đá, sườn núi, mái đá che chắn từ trên và bên trái',
      en: 'cliff, mountainside, overhang sheltering from above and on the left'
    },
    componentMeaning: {
      vi: 'Thường chỉ vách đá, chỗ trú dưới mái đá, hoặc tính chất liên quan đến bề mặt/nền tảng.',
      en: 'Usually refers to a cliff, a shelter under an overhanging rock, or something to do with a surface or base.'
    }
  },
  {
    number: 28,
    char: '厶',
    strokes: 2,
    hanViet: 'khư, tư',
    meaning: {
      vi: 'riêng tư, cá nhân, tự mình',
      en: 'private, personal, oneself'
    },
    componentMeaning: {
      vi: 'Thường chỉ là thành tố cấu tạo (như trong 去, 参), ít khi mang nghĩa riêng.',
      en: 'Usually just a building block (as in 去, 参), rarely with a meaning of its own.'
    }
  },
  {
    number: 29,
    char: '又',
    strokes: 2,
    hanViet: 'hựu',
    meaning: {
      vi: 'lại, một lần nữa, thêm nữa, bàn tay phải (nghĩa gốc tượng hình)',
      en: 'again, once more, moreover, right hand (original pictographic sense)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến bàn tay/thao tác cầm nắm (như trong 取, 受), hoặc sự lặp lại/thêm vào.',
      en: 'Usually relates to the hand and gripping (as in 取, 受), or repeating and adding.'
    }
  },
  {
    number: 30,
    char: '口',
    strokes: 3,
    hanViet: 'khẩu',
    meaning: {
      vi: 'cái miệng, cửa/lối ra vào, lỗ hổng, lời nói, ăn uống, nhân khẩu',
      en: 'mouth, door or entrance, opening, speech, eating and drinking, population'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến miệng, hoạt động của miệng (ăn, uống, nói, kêu, thở), hoặc cửa/lối thông.',
      en: 'Usually relates to the mouth and what it does (eat, drink, speak, cry out, breathe), or a doorway or passage.'
    }
  },
  {
    number: 31,
    char: '囗',
    strokes: 3,
    hanViet: 'vi',
    meaning: {
      vi: 'vây quanh, bao bọc kín bốn phía, biên giới, vòng tròn khép kín',
      en: 'surround, enclose on all four sides, border, closed circle'
    },
    componentMeaning: {
      vi: 'Biểu thị sự bao quanh, vây kín, ranh giới, lãnh thổ, khu vực khép kín.',
      en: 'Shows surrounding, closing in, boundaries, territory, or an enclosed area.'
    }
  },
  {
    number: 32,
    char: '土',
    strokes: 3,
    hanViet: 'thổ',
    meaning: {
      vi: 'đất, đất đai, mặt đất, thổ nhưỡng, địa điểm, quê hương',
      en: 'earth, land, ground, soil, place, homeland'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến đất đai, địa hình, công trình xây dựng, nơi chốn, nền tảng.',
      en: 'Usually relates to land, terrain, buildings, places, or foundations.'
    }
  },
  {
    number: 33,
    char: '士',
    strokes: 3,
    hanViet: 'sĩ',
    meaning: {
      vi: 'kẻ sĩ, học trò, người có học thức/tài đức, chiến binh, đàn ông trưởng thành',
      en: 'scholar, student, person of learning and virtue, warrior, grown man'
    },
    componentMeaning: {
      vi: 'Liên quan đến kẻ sĩ, người có học, nam giới. Trong 仕 bộ này gợi âm. Trong 売, 声 chỉ là hình dạng còn lại sau khi chữ được giản hóa.',
      en: 'Relates to scholars, learned men and men in general. In 仕 it hints at sound. In 売 and 声 it is only a shape left by simplification.'
    }
  },
  {
    number: 34,
    char: '夂',
    strokes: 3,
    hanViet: 'truy',
    meaning: {
      vi: 'đi chậm, bước theo sau, đến sau',
      en: 'walk slowly, follow behind, arrive late'
    },
    componentMeaning: {
      vi: 'Thường gợi bước chân, sự di chuyển chậm rãi (như trong 夏, 変).',
      en: 'Usually suggests footsteps or slow movement (as in 夏, 変).'
    }
  },
  {
    number: 35,
    char: '夊',
    strokes: 3,
    hanViet: 'tuy',
    meaning: {
      vi: 'đi chậm rãi, lê bước, bước đi kéo dài',
      en: 'walk slowly, trudge, drawn-out steps'
    },
    componentMeaning: {
      vi: 'Gợi bước chân đi chậm. Ít gặp riêng, thường lẫn với bộ 夂 trông gần giống.',
      en: 'Suggests slow footsteps. Rarely seen apart from 夂, which looks almost the same.'
    }
  },
  {
    number: 36,
    char: '夕',
    strokes: 3,
    hanViet: 'tịch',
    meaning: {
      vi: 'chiều tối, hoàng hôn, ban đêm, trăng khuyết đầu tối',
      en: 'evening, dusk, night, crescent moon early in the night'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến buổi tối, ban đêm, ánh trăng, thời gian cuối ngày.',
      en: 'Usually relates to evening, night, moonlight, or the end of the day.'
    }
  },
  {
    number: 37,
    char: '大',
    strokes: 3,
    hanViet: 'đại',
    meaning: {
      vi: 'to lớn, rộng lớn, vĩ đại, trưởng thành, người dang tay chân',
      en: 'big, wide, great, grown-up, a person with arms and legs spread'
    },
    componentMeaning: {
      vi: 'Biểu thị sự to lớn, rộng mở, mức độ cao, hoặc hình dáng con người dang tay.',
      en: 'Shows bigness, openness, a high degree, or a person with arms spread.'
    }
  },
  {
    number: 38,
    char: '女',
    strokes: 3,
    hanViet: 'nữ',
    meaning: {
      vi: 'phụ nữ, con gái, giới nữ',
      en: 'woman, girl, female'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến phụ nữ, quan hệ gia đình/hôn nhân, họ tộc, đôi khi gợi âm (như trong 如).',
      en: 'Usually relates to women, family and marriage ties, or clans, and sometimes hints at sound (as in 如).'
    }
  },
  {
    number: 39,
    char: '子',
    strokes: 3,
    hanViet: 'tử',
    meaning: {
      vi: 'con, trẻ con, con cái, hạt giống, thầy/bậc hiền triết',
      en: 'child, kid, offspring, seed, master or sage'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến trẻ em, con cháu, sự sinh sôi/hạt giống, và gợi âm trong 字.',
      en: 'Usually relates to children, descendants, growth or seeds, and hints at sound in 字.'
    }
  },
  {
    number: 40,
    char: '宀',
    strokes: 3,
    hanViet: 'miên',
    meaning: {
      vi: 'mái nhà, ngôi nhà, sự che chở bên trong',
      en: 'roof, house, shelter inside'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến nhà cửa, nơi ở, không gian trong nhà, sự che chở, bình yên.',
      en: 'Usually relates to houses, dwellings, indoor space, shelter, or peace.'
    }
  },
  {
    number: 41,
    char: '寸',
    strokes: 3,
    hanViet: 'thốn',
    meaning: {
      vi: 'tấc (đơn vị đo độ dài), bàn tay/cổ tay (bắt mạch), phép tắc, một chút',
      en: 'sun (寸, an old unit of length, about 3 cm), hand or wrist (where the pulse is taken), rule, a little'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến bàn tay/thao tác tay (như trong 射, 導), đo lường, quy tắc/pháp độ, và gợi âm trong 村.',
      en: 'Usually relates to the hand and handwork (as in 射, 導), measuring, or rules and laws, and hints at sound in 村.'
    }
  },
  {
    number: 42,
    char: '小',
    variants: ['⺌'],
    strokes: 3,
    hanViet: 'tiểu',
    meaning: {
      vi: 'nhỏ, bé, ít, trẻ nhỏ, chi tiết nhỏ',
      en: 'small, little, few, young child, small detail'
    },
    componentMeaning: {
      vi: 'Biểu thị kích thước nhỏ, số lượng ít, sự tinh tế.',
      en: 'Shows small size, a small amount, or fineness.'
    }
  },
  {
    number: 43,
    char: '尢',
    strokes: 3,
    hanViet: 'uông',
    meaning: {
      vi: 'người thọt chân, yếu ớt, cong vẹo',
      en: 'lame person, weak, crooked'
    },
    componentMeaning: {
      vi: 'Thường gợi chân què, sự lệch lạc. Trong 就 chỉ là một phần hình dạng.',
      en: 'Usually suggests a lame leg or something crooked. In 就 it is only part of the shape.'
    }
  },
  {
    number: 44,
    char: '尸',
    strokes: 3,
    hanViet: 'thi',
    meaning: {
      vi: 'xác chết, thi thể, người ngồi/nằm, mái che/nơi ở',
      en: 'corpse, dead body, a person sitting or lying, roof or dwelling'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến thân thể/tư thế con người (như trong 尾, 居), hoặc nhà cửa/mái che (như trong 屋).',
      en: 'Usually relates to the body and posture (as in 尾, 居), or a house and roof (as in 屋).'
    }
  },
  {
    number: 45,
    char: '屮',
    strokes: 3,
    hanViet: 'triệt',
    meaning: {
      vi: 'mầm non mới nhú, cỏ non đâm chồi',
      en: 'new sprout, young grass shooting up'
    },
    componentMeaning: {
      vi: 'Gợi ý sự nảy mầm, cây non (như trong 屯). Ít gặp trong kanji thông dụng.',
      en: 'Suggests sprouting and young plants (as in 屯). Rare in common kanji.'
    }
  },
  {
    number: 46,
    char: '山',
    strokes: 3,
    hanViet: 'sơn',
    meaning: {
      vi: 'núi, ngọn núi, đồi núi, vùng núi',
      en: 'mountain, peak, hills, mountain area'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến núi non, địa hình cao, đá, đảo, sự vững chãi.',
      en: 'Usually relates to mountains, high ground, rocks, islands, or steadiness.'
    }
  },
  {
    number: 47,
    char: '巛',
    variants: ['川'],
    strokes: 3,
    hanViet: 'xuyên',
    meaning: {
      vi: 'sông ngòi, dòng nước chảy, suối',
      en: 'rivers and streams, flowing water, brook'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến sông suối, dòng chảy (như trong 州, 巡).',
      en: 'Usually relates to rivers, streams and flowing water (as in 州, 巡).'
    }
  },
  {
    number: 48,
    char: '工',
    strokes: 3,
    hanViet: 'công',
    meaning: {
      vi: 'thợ thủ công, công việc, kỹ thuật, thước thợ (nghĩa cổ)',
      en: "craftsman, work, technique, carpenter's square (old sense)"
    },
    componentMeaning: {
      vi: 'Thường liên quan đến lao động, chế tác, kỹ năng (như trong 巧), và hay gợi âm (như trong 江, 紅, 功).',
      en: 'Usually relates to work, craft and skill (as in 巧), and often hints at sound (as in 江, 紅, 功).'
    }
  },
  {
    number: 49,
    char: '己',
    strokes: 3,
    hanViet: 'kỷ',
    meaning: {
      vi: 'bản thân, chính mình, thiên can thứ sáu (Kỷ)',
      en: 'self, oneself, sixth of the ten old calendar signs'
    },
    componentMeaning: {
      vi: 'Liên quan đến bản thân. Hay gợi âm (như trong 記, 紀, 起).',
      en: 'Relates to oneself. Often hints at sound (as in 記, 紀, 起).'
    }
  },
  {
    number: 50,
    char: '巾',
    strokes: 3,
    hanViet: 'cân',
    meaning: {
      vi: 'cái khăn, mảnh vải, lụa là, rèm/trướng',
      en: 'towel, piece of cloth, silk, curtain or screen'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến vải vóc, khăn, quần áo, cờ, rèm, đồ dệt may.',
      en: 'Usually relates to cloth, towels, clothing, flags, curtains, or textiles.'
    }
  },
  {
    number: 51,
    char: '干',
    strokes: 3,
    hanViet: 'can',
    meaning: {
      vi: 'cái khiên/mộc đỡ, can thiệp, phạm vào, khô ráo, thiên can',
      en: 'shield, interfere, offend, dry, the ten old calendar signs (heavenly stems)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến vũ khí phòng vệ, sự can dự, sự khô/cạn, và hay gợi âm (như trong 汗, 刊, 肝). Trong 平, 年, 幸 chỉ là một phần hình dạng.',
      en: 'Usually relates to a shield, meddling, or dryness, and often hints at sound (as in 汗, 刊, 肝). In 平, 年 and 幸 it is only part of the shape.'
    }
  },
  {
    number: 52,
    char: '幺',
    strokes: 3,
    hanViet: 'yêu',
    meaning: {
      vi: 'nhỏ bé, út, sợi tơ mảnh, non nớt',
      en: 'tiny, youngest, fine thread, immature'
    },
    componentMeaning: {
      vi: 'Thường biểu thị sự nhỏ bé, mỏng manh, sợi tơ nhỏ (như trong 幼, 幽).',
      en: 'Usually shows something tiny and delicate, a thin thread (as in 幼, 幽).'
    }
  },
  {
    number: 53,
    char: '广',
    strokes: 3,
    hanViet: 'nghiễm',
    meaning: {
      vi: 'mái nhà rộng, hiên nhà, tòa nhà lớn',
      en: 'wide roof, porch, large building'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến nhà cửa, công trình kiến trúc, cửa hàng, phủ đệ, không gian có mái che.',
      en: 'Usually relates to houses, buildings, shops, mansions, or roofed spaces.'
    }
  },
  {
    number: 54,
    char: '廴',
    strokes: 3,
    hanViet: 'dẫn',
    meaning: {
      vi: 'bước dài, kéo dài, di chuyển xa',
      en: 'long stride, stretch out, move far'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến sự kéo dài, bước đi dài, xây dựng/triển khai.',
      en: 'Usually relates to stretching, long strides, or building and carrying out.'
    }
  },
  {
    number: 55,
    char: '廾',
    strokes: 3,
    hanViet: 'củng',
    meaning: {
      vi: 'chắp hai tay, dâng lên bằng hai tay',
      en: 'two hands joined, offer up with both hands'
    },
    componentMeaning: {
      vi: 'Thường biểu thị hai tay nâng, dâng, giữ (như trong 弄, 弊).',
      en: 'Usually shows two hands lifting, offering or holding (as in 弄, 弊).'
    }
  },
  {
    number: 56,
    char: '弋',
    strokes: 3,
    hanViet: 'dặc',
    meaning: {
      vi: 'bắn tên có buộc dây, cái cọc gỗ, phép tắc',
      en: 'arrow with a cord tied to it, wooden stake, rule'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến mũi tên/săn bắn, cọc gỗ. Gặp trong 式, 弐.',
      en: 'Usually relates to arrows and hunting, or a wooden stake. Seen in 式 and 弐.'
    }
  },
  {
    number: 57,
    char: '弓',
    strokes: 3,
    hanViet: 'cung',
    meaning: {
      vi: 'cây cung (bắn tên), hình vòng cung, uốn cong',
      en: 'bow (for arrows), arc shape, bending'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cung tên, bắn tên, lực căng/giãn, hình cong.',
      en: 'Usually relates to bows and arrows, shooting, tension and stretching, or curved shapes.'
    }
  },
  {
    number: 58,
    char: '彐',
    strokes: 3,
    hanViet: 'kệ',
    meaning: {
      vi: 'đầu con lợn/nhím, bàn tay nắm',
      en: "pig's or hedgehog's head, gripping hand"
    },
    componentMeaning: {
      vi: 'Thường là dạng bàn tay (như trong 争, 事, 君), có khi gợi hình đầu thú (như trong 彙).',
      en: 'Usually a form of the hand (as in 争, 事, 君), sometimes an animal head (as in 彙).'
    }
  },
  {
    number: 59,
    char: '彡',
    strokes: 3,
    hanViet: 'sam',
    meaning: {
      vi: 'lông dài, tóc, hoa văn trang trí',
      en: 'long hair, hair, decorative pattern'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến hình dáng, hoa văn, màu sắc trang trí, tóc/lông hoặc ánh sáng/bóng.',
      en: 'Usually relates to shapes, patterns, decorative colors, hair, or light and shadow.'
    }
  },
  {
    number: 60,
    char: '彳',
    strokes: 3,
    hanViet: 'xích',
    meaning: {
      vi: 'bước chân trái, bước đi ngắn, đường đi',
      en: 'left step, short step, path'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến việc đi lại, hành động di chuyển, đường sá, sự chờ đợi/theo sau.',
      en: 'Usually relates to going about, moving, roads, or waiting and following.'
    }
  },
  {
    number: 61,
    char: '心',
    variants: ['忄', '㣺'],
    strokes: 4,
    hanViet: 'tâm',
    meaning: {
      vi: 'trái tim, tấm lòng, tâm trí, tinh thần, trung tâm',
      en: 'heart, feelings, mind, spirit, center'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến tình cảm, cảm xúc, suy nghĩ, tâm lý, tính cách, ý chí.',
      en: 'Usually relates to feelings, emotions, thoughts, the mind, character, or will.'
    }
  },
  {
    number: 62,
    char: '戈',
    strokes: 4,
    hanViet: 'qua',
    meaning: {
      vi: 'cây qua (vũ khí cổ có lưỡi ngang), chiến tranh, binh đao',
      en: 'halberd (an old weapon with a side blade), war, arms'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến vũ khí, chiến đấu, phòng vệ (như trong 戦, 戒).',
      en: 'Usually relates to weapons, fighting or defense (as in 戦, 戒).'
    }
  },
  {
    number: 63,
    char: '戸',
    strokes: 4,
    hanViet: 'hộ',
    meaning: {
      vi: 'cánh cửa một cánh, cửa nhà, hộ gia đình',
      en: 'single-leaf door, house door, household'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cửa ra vào, nhà cửa, phòng ốc, hộ gia đình.',
      en: 'Usually relates to doorways, houses, rooms, or households.'
    }
  },
  {
    number: 64,
    char: '手',
    variants: ['扌'],
    strokes: 4,
    hanViet: 'thủ',
    meaning: {
      vi: 'bàn tay, cánh tay, người làm nghề, thao tác',
      en: 'hand, arm, a person of a trade, handling'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến các hành động của bàn tay (cầm, nắm, đánh, đẩy, ném, giữ, mở...).',
      en: 'Usually relates to things the hand does (hold, grasp, hit, push, throw, keep, open...).'
    }
  },
  {
    number: 65,
    char: '支',
    strokes: 4,
    hanViet: 'chi',
    meaning: {
      vi: 'cành cây, nhánh, chi nhánh, chống đỡ, chi trả',
      en: 'branch, twig, branch office, prop up, pay out'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cành nhánh, sự phân chia, chống đỡ, và hay gợi âm (như trong 枝, 技).',
      en: 'Usually relates to branches, dividing or propping up, and often hints at sound (as in 枝, 技).'
    }
  },
  {
    number: 66,
    char: '攴',
    variants: ['攵'],
    strokes: 4,
    hanViet: 'phộc',
    meaning: {
      vi: 'đánh khẽ, gõ nhẹ, tay cầm roi/gậy thúc giục',
      en: 'tap lightly, knock, a hand holding a rod to urge on'
    },
    componentMeaning: {
      vi: 'Thường biểu thị hành động tác động, sửa chữa, cai quản, dạy dỗ, đánh/gõ.',
      en: 'Usually shows acting on something, fixing, governing, teaching, or striking.'
    }
  },
  {
    number: 67,
    char: '文',
    strokes: 4,
    hanViet: 'văn',
    meaning: {
      vi: 'văn chương, chữ viết, hoa văn, văn hóa, vẻ đẹp',
      en: 'writing, script, pattern, culture, beauty'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến chữ viết, hoa văn, học vấn, văn hóa, và gợi âm trong 紋, 蚊.',
      en: 'Usually relates to writing, patterns, learning or culture, and hints at sound in 紋 and 蚊.'
    }
  },
  {
    number: 68,
    char: '斗',
    strokes: 4,
    hanViet: 'đẩu',
    meaning: {
      vi: 'cái đấu (dụng cụ đong lường), chòm sao Bắc Đẩu',
      en: 'dipper (a measuring vessel), the Big Dipper'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến việc đong đo, phân chia, vật chứa (như trong 料).',
      en: 'Usually relates to measuring out, dividing, or a container (as in 料).'
    }
  },
  {
    number: 69,
    char: '斤',
    strokes: 4,
    hanViet: 'cân',
    meaning: {
      vi: 'cái rìu, đơn vị cân nặng (cân/600g)',
      en: 'axe, a unit of weight (kin, about 600 g)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến rìu/búa, hành động chặt/cắt/đứt (như trong 新, 断), và gợi âm trong 近.',
      en: 'Usually relates to axes and chopping, cutting or breaking (as in 新, 断), and hints at sound in 近.'
    }
  },
  {
    number: 70,
    char: '方',
    strokes: 4,
    hanViet: 'phương',
    meaning: {
      vi: 'phương hướng, hình vuông, phương pháp, phía/bên',
      en: 'direction, square, method, side'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến phương hướng, khu vực, cách thức. Ở bên trái chữ như 旅, 族, 旗 thì gợi hình lá cờ. Hay gợi âm (như trong 放, 訪, 防).',
      en: 'Usually relates to direction, area or way of doing. On the left of 旅, 族 and 旗 it pictures a flag. Often hints at sound (as in 放, 訪, 防).'
    }
  },
  {
    number: 71,
    char: '无',
    variants: ['旡'],
    strokes: 4,
    hanViet: 'vô',
    meaning: {
      vi: 'không, không có, nghẹn hơi (nghĩa cổ)',
      en: 'not, nothing, choking (old sense)'
    },
    componentMeaning: {
      vi: 'Thường biểu thị sự phủ định/không có. Trong 既 chỉ là một phần hình dạng.',
      en: 'Usually shows negation or not having. In 既 it is only part of the shape.'
    }
  },
  {
    number: 72,
    char: '日',
    strokes: 4,
    hanViet: 'nhật',
    meaning: {
      vi: 'mặt trời, ban ngày, ngày, ánh nắng, thời gian',
      en: 'sun, daytime, day, sunlight, time'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến mặt trời, ánh sáng, thời tiết, ngày tháng, thời gian.',
      en: 'Usually relates to the sun, light, weather, dates, or time.'
    }
  },
  {
    number: 73,
    char: '曰',
    strokes: 4,
    hanViet: 'viết',
    meaning: {
      vi: 'nói rằng, gọi là',
      en: 'say, be called'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến lời nói, phát biểu. Trong nhiều chữ (書, 最, 曲) chỉ là một phần hình dạng.',
      en: 'Usually relates to speaking. In many kanji (書, 最, 曲) it is only part of the shape.'
    }
  },
  {
    number: 74,
    char: '月',
    strokes: 4,
    hanViet: 'nguyệt',
    meaning: {
      vi: 'mặt trăng, tháng, ánh trăng',
      en: 'moon, month, moonlight'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến mặt trăng, tháng, thời gian, ánh sáng đêm. Nhiều chữ có 月 bên trái hoặc ở dưới (⺼, như 肝, 腕, 胃) thực chất là biến thể của bộ Nhục 肉 và chỉ bộ phận cơ thể.',
      en: 'Usually relates to the moon, months, time, light at night. Many characters with 月 on the left or bottom (⺼, as in 肝, 腕, 胃) actually use a form of 肉 (meat) and relate to body parts.'
    }
  },
  {
    number: 75,
    char: '木',
    strokes: 4,
    hanViet: 'mộc',
    meaning: {
      vi: 'cây, gỗ, chất liệu gỗ, đồ gỗ',
      en: 'tree, wood, timber, wooden things'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cây cối, rừng, gỗ, đồ vật làm bằng gỗ, thực vật.',
      en: 'Usually relates to trees, forests, wood, wooden objects, or plants.'
    }
  },
  {
    number: 76,
    char: '欠',
    strokes: 4,
    hanViet: 'khiếm',
    meaning: {
      vi: 'thiếu thốn, ngáp, há miệng',
      en: 'lack, yawn, open mouth'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến hoạt động của miệng/hơi thở (ngáp, uống, hát, thổi) hoặc sự thiếu hụt.',
      en: 'Usually relates to the mouth and breath (yawning, drinking, singing, blowing) or lacking something.'
    }
  },
  {
    number: 77,
    char: '止',
    strokes: 4,
    hanViet: 'chỉ',
    meaning: {
      vi: 'dừng lại, ngừng, bàn chân (nghĩa gốc tượng hình)',
      en: 'stop, halt, foot (original pictographic sense)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến bàn chân, sự bước đi, dừng lại, ngăn chặn.',
      en: 'Usually relates to the foot, walking, stopping, or preventing.'
    }
  },
  {
    number: 78,
    char: '歹',
    strokes: 4,
    hanViet: 'đãi, ngạt',
    meaning: {
      vi: 'xấu xa, tàn hại, xương tàn, cái chết',
      en: 'evil, harm, broken bones, death'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cái chết, sự hủy hoại, thương vong, điều xấu.',
      en: 'Usually relates to death, destruction, casualties, or bad things.'
    }
  },
  {
    number: 79,
    char: '殳',
    strokes: 4,
    hanViet: 'thù',
    meaning: {
      vi: 'binh khí dài bằng tre/gỗ, đánh đập, thao tác bằng tay cầm gậy',
      en: 'long bamboo or wooden weapon, beating, a hand wielding a stick'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến hành động đánh, phá, thao tác mạnh (như trong 殴, 段, 殺).',
      en: 'Usually relates to striking, breaking or forceful action (as in 殴, 段, 殺).'
    }
  },
  {
    number: 80,
    char: '毋',
    strokes: 4,
    hanViet: 'vô',
    meaning: {
      vi: 'chớ, đừng, không được',
      en: 'do not, must not, not allowed'
    },
    componentMeaning: {
      vi: 'Thường biểu thị sự cấm đoán/phủ định. Trong 毎, 毒, 母 bộ này chỉ là một phần hình dạng (phần 母), còn 毎 lại gợi âm trong 海, 梅.',
      en: 'Usually shows forbidding or negation. In 毎, 毒 and 母 it is only part of the shape (the 母 part), and 毎 in turn hints at sound in 海 and 梅.'
    }
  },
  {
    number: 81,
    char: '比',
    strokes: 4,
    hanViet: 'tỷ',
    meaning: {
      vi: 'so sánh, sánh ngang, kề cận, theo sát',
      en: 'compare, rank equal, side by side, follow closely'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến sự so sánh, xếp hàng sát nhau, và gợi âm trong 批.',
      en: 'Usually relates to comparing or lining up side by side, and hints at sound in 批.'
    }
  },
  {
    number: 82,
    char: '毛',
    strokes: 4,
    hanViet: 'mao',
    meaning: {
      vi: 'lông, tóc, lông thú, len dạ',
      en: 'fur, hair, animal hair, wool'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến lông, tóc, đồ dệt từ lông/len.',
      en: 'Usually relates to fur, hair, or things woven from hair or wool.'
    }
  },
  {
    number: 83,
    char: '氏',
    strokes: 4,
    hanViet: 'thị',
    meaning: {
      vi: 'họ, dòng họ, thị tộc, danh xưng tôn kính',
      en: 'family name, clan, tribe, polite title'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến dòng họ, gia tộc. Hay gợi âm (như trong 紙, và dạng 氐 trong 低, 底).',
      en: 'Usually relates to family lines and clans. Often hints at sound (as in 紙, and in the form 氐 in 低, 底).'
    }
  },
  {
    number: 84,
    char: '气',
    strokes: 4,
    hanViet: 'khí',
    meaning: {
      vi: 'hơi, không khí, khí chất, hơi nước',
      en: 'vapor, air, spirit, steam'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến không khí, hơi nước, thời tiết, tinh thần/khí lực.',
      en: 'Usually relates to air, steam, weather, or spirit and energy.'
    }
  },
  {
    number: 85,
    char: '水',
    variants: ['氵', '氺'],
    strokes: 4,
    hanViet: 'thủy',
    meaning: {
      vi: 'nước, dòng nước, sông biển, chất lỏng',
      en: 'water, stream, rivers and seas, liquid'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến nước, sông biển, ao hồ, mưa, chất lỏng, các hoạt động với nước (rửa, bơi, chảy, chìm...).',
      en: 'Usually relates to water, rivers and seas, ponds and lakes, rain, liquids, or things done with water (washing, swimming, flowing, sinking...).'
    }
  },
  {
    number: 86,
    char: '火',
    variants: ['灬'],
    strokes: 4,
    hanViet: 'hỏa',
    meaning: {
      vi: 'lửa, ngọn lửa, ánh sáng nóng, sự cháy, nóng nảy',
      en: 'fire, flame, hot light, burning, hot temper'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến lửa, nhiệt độ cao, nấu nướng, đốt cháy, ánh sáng chói, sự nóng nảy.',
      en: 'Usually relates to fire, heat, cooking, burning, glaring light, or a hot temper.'
    }
  },
  {
    number: 87,
    char: '爪',
    variants: ['爫'],
    strokes: 4,
    hanViet: 'trảo',
    meaning: {
      vi: 'móng vuốt, vuốt thú, bàn tay úp xuống',
      en: 'claw, talon, hand facing down'
    },
    componentMeaning: {
      vi: 'Thường biểu thị bàn tay từ trên đưa xuống để hái, nắm, giữ hoặc móng vuốt.',
      en: 'Usually shows a hand reaching down to pick, grasp or hold, or a claw.'
    }
  },
  {
    number: 88,
    char: '父',
    strokes: 4,
    hanViet: 'phụ',
    meaning: {
      vi: 'cha, bố, người đàn ông lớn tuổi',
      en: 'father, dad, older man'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến người cha, bậc trưởng bối nam giới.',
      en: 'Usually relates to fathers or male elders.'
    }
  },
  {
    number: 89,
    char: '爻',
    strokes: 4,
    hanViet: 'hào',
    meaning: {
      vi: 'hào (vạch trong quẻ Kinh Dịch), đan chéo, giao nhau',
      en: 'line of a six-line sign in the I Ching (an old Chinese book of fortune-telling), crisscross, intersect'
    },
    componentMeaning: {
      vi: 'Thường gợi ý sự đan xen, giao thoa (như trong 爽).',
      en: 'Usually suggests crossing and interweaving (as in 爽).'
    }
  },
  {
    number: 90,
    char: '爿',
    variants: ['丬'],
    strokes: 4,
    hanViet: 'tường',
    meaning: {
      vi: 'tấm ván gỗ, mảnh gỗ xẻ, cái giường',
      en: 'wooden board, split piece of wood, bed'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến tấm gỗ xẻ, cái giường. Ở dạng 丬 hay gợi âm (như trong 将, 状).',
      en: 'Usually relates to split wood or a bed. As 丬 it often hints at sound (as in 将, 状).'
    }
  },
  {
    number: 91,
    char: '片',
    strokes: 4,
    hanViet: 'phiến',
    meaning: {
      vi: 'mảnh, tấm, miếng mỏng (gỗ, giấy, đá), một phía',
      en: 'piece, slab, thin sheet (of wood, paper, stone), one side'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến vật mỏng dẹt, tấm ván, thẻ, một phần/một mảnh.',
      en: 'Usually relates to thin flat things, boards, cards, or a part or piece.'
    }
  },
  {
    number: 92,
    char: '牙',
    strokes: 4,
    hanViet: 'nha',
    meaning: {
      vi: 'răng nanh, răng hàm, ngà voi',
      en: 'fang, molar, ivory'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến răng/ngà, và hay gợi âm (như trong 芽, 雅).',
      en: 'Usually relates to teeth and tusks, and often hints at sound (as in 芽, 雅).'
    }
  },
  {
    number: 93,
    char: '牛',
    variants: ['牜', '⺧'],
    strokes: 4,
    hanViet: 'ngưu',
    meaning: {
      vi: 'con trâu, con bò, gia súc lớn',
      en: 'cow, ox, large cattle'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến trâu bò, chăn nuôi, vật nuôi, vật phẩm hoặc sự hy sinh.',
      en: 'Usually relates to cattle, livestock, domestic animals, goods, or sacrifice.'
    }
  },
  {
    number: 94,
    char: '犬',
    variants: ['犭'],
    strokes: 4,
    hanViet: 'khuyển',
    meaning: {
      vi: 'con chó',
      en: 'dog'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến loài chó, thú hoang hoặc săn bắn.',
      en: 'Usually relates to dogs, wild beasts, or hunting.'
    }
  },
  {
    number: 95,
    char: '玄',
    strokes: 5,
    hanViet: 'huyền',
    meaning: {
      vi: 'màu đen huyền, sâu xa, huyền bí, thâm thúy',
      en: 'deep black, profound, mysterious, subtle'
    },
    componentMeaning: {
      vi: 'Thường gợi ý sự sâu thẳm, huyền bí, màu tối, và gợi âm trong 弦.',
      en: 'Usually suggests depth, mystery or a dark color, and hints at sound in 弦.'
    }
  },
  {
    number: 96,
    char: '玉',
    variants: ['王'],
    strokes: 5,
    hanViet: 'ngọc',
    meaning: {
      vi: 'đá quý, ngọc bích, vật báu',
      en: 'gem, jade, treasure'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến ngọc, đá quý, trang sức, vật báu. 王 đứng bên trái chữ (như 球, 理, 現) nghĩa là ngọc, không phải vua.',
      en: 'Usually relates to jade, gems, jewelry or treasures. 王 on the left (as in 球, 理, 現) means jade, not king.'
    }
  },
  {
    number: 97,
    char: '瓜',
    strokes: 5,
    hanViet: 'qua',
    meaning: {
      vi: 'quả dưa, các loài dây leo có quả (dưa, bí)',
      en: 'melon, climbing plants with fruit (melons, gourds)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến các loại dưa/bầu bí, và gợi âm trong 孤, 弧.',
      en: 'Usually relates to melons and gourds, and hints at sound in 孤 and 弧.'
    }
  },
  {
    number: 98,
    char: '瓦',
    strokes: 5,
    hanViet: 'ngõa',
    meaning: {
      vi: 'viên ngói, đồ gốm nung',
      en: 'roof tile, fired pottery'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến ngói lợp, đồ sành sứ, gốm.',
      en: 'Usually relates to roof tiles, earthenware, or pottery.'
    }
  },
  {
    number: 99,
    char: '甘',
    strokes: 5,
    hanViet: 'cam',
    meaning: {
      vi: 'ngọt, vị ngọt, ngon lành, cam tâm/bằng lòng',
      en: 'sweet, sweetness, tasty, content or willing'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến vị ngọt, sự hài lòng, và gợi âm trong 紺.',
      en: 'Usually relates to sweetness or satisfaction, and hints at sound in 紺.'
    }
  },
  {
    number: 100,
    char: '生',
    strokes: 5,
    hanViet: 'sinh',
    meaning: {
      vi: 'sống, sinh ra, nảy nở, tươi sống, học sinh, cuộc đời',
      en: 'live, be born, grow, fresh or raw, student, life'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến sự sống, sinh trưởng, sinh sản, và hay gợi âm (như trong 性, 姓, 星).',
      en: 'Usually relates to life, growth and birth, and often hints at sound (as in 性, 姓, 星).'
    }
  },
  {
    number: 101,
    char: '用',
    strokes: 5,
    hanViet: 'dụng',
    meaning: {
      vi: 'dùng, sử dụng, công dụng, việc cần làm',
      en: 'use, employ, usefulness, task to be done'
    },
    componentMeaning: {
      vi: 'Thường biểu thị sự sử dụng, tác dụng. Dạng 甬 gợi âm trong 通, 痛.',
      en: 'Usually shows use or function. Its form 甬 hints at sound in 通 and 痛.'
    }
  },
  {
    number: 102,
    char: '田',
    strokes: 5,
    hanViet: 'điền',
    meaning: {
      vi: 'ruộng, cánh đồng, đất canh tác',
      en: 'rice field, field, farmland'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến ruộng đất, nông nghiệp, khu vực, ranh giới, bản vẽ.',
      en: 'Usually relates to fields, farming, areas, boundaries, or drawings.'
    }
  },
  {
    number: 103,
    char: '疋',
    variants: ['⺪'],
    strokes: 5,
    hanViet: 'thất, sơ',
    meaning: {
      vi: 'tấm vải (đơn vị đo vải), chân (nghĩa cổ)',
      en: 'bolt of cloth (a unit for cloth), leg or foot (old sense)'
    },
    componentMeaning: {
      vi: 'Thường gợi hình chân, bước đi (như trong 疑, 疎). Khi đứng riêng, 疋 còn là đơn vị đếm tấm vải.',
      en: 'Usually pictures a foot or walking (as in 疑, 疎). Standing alone, 疋 is also a counter for bolts of cloth.'
    }
  },
  {
    number: 104,
    char: '疒',
    strokes: 5,
    hanViet: 'nạch',
    meaning: {
      vi: 'bệnh tật, đau ốm, nằm giường bệnh',
      en: 'illness, sickness, lying sick in bed'
    },
    componentMeaning: {
      vi: 'Hầu như luôn chỉ bệnh tật, triệu chứng đau ốm, mệt mỏi, vết thương.',
      en: 'Almost always refers to illness, symptoms, fatigue, or wounds.'
    }
  },
  {
    number: 105,
    char: '癶',
    strokes: 5,
    hanViet: 'bát',
    meaning: {
      vi: 'hai bàn chân bước ra, gạt ra, mở rộng',
      en: 'two feet stepping out, push apart, spread'
    },
    componentMeaning: {
      vi: 'Thường gợi ý bước chân, sự xuất phát, leo lên.',
      en: 'Usually suggests footsteps, setting out, or climbing.'
    }
  },
  {
    number: 106,
    char: '白',
    strokes: 5,
    hanViet: 'bạch',
    meaning: {
      vi: 'màu trắng, sáng sủa, rõ ràng, trong sạch, nói/trình bày',
      en: 'white, bright, clear, pure, say or state'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến màu trắng, ánh sáng, sự rõ ràng, và hay gợi âm (như trong 拍, 泊, 迫). Trong 的, 皆 chỉ là một phần hình dạng.',
      en: 'Usually relates to white, light or clarity, and often hints at sound (as in 拍, 泊, 迫). In 的 and 皆 it is only part of the shape.'
    }
  },
  {
    number: 107,
    char: '皮',
    strokes: 5,
    hanViet: 'bì',
    meaning: {
      vi: 'da, lớp vỏ bên ngoài (da người, da thú, vỏ cây)',
      en: 'skin, outer layer (of people, animals, tree bark)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến da, vỏ bọc bên ngoài, sự tách vỏ, và hay gợi âm (như trong 彼, 被, 波, 破).',
      en: 'Usually relates to skin, an outer covering or peeling, and often hints at sound (as in 彼, 被, 波, 破).'
    }
  },
  {
    number: 108,
    char: '皿',
    strokes: 5,
    hanViet: 'mãnh',
    meaning: {
      vi: 'cái đĩa, bát, mâm, đồ đựng thức ăn',
      en: 'dish, bowl, tray, food container'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến chén đĩa, đồ đựng, vật chứa thức ăn/chất lỏng.',
      en: 'Usually relates to dishes, containers, or vessels for food and liquids.'
    }
  },
  {
    number: 109,
    char: '目',
    strokes: 5,
    hanViet: 'mục',
    meaning: {
      vi: 'con mắt, nhìn, ánh mắt, mục lục, đầu mục',
      en: 'eye, look, gaze, table of contents, item'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến đôi mắt, thị giác, hành động nhìn/ngủ.',
      en: 'Usually relates to the eyes, sight, or looking and sleeping.'
    }
  },
  {
    number: 110,
    char: '矛',
    strokes: 5,
    hanViet: 'mâu',
    meaning: {
      vi: 'cây giáo, cây mâu (vũ khí đâm)',
      en: 'spear, lance (a thrusting weapon)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến giáo mác, vũ khí, và gợi âm trong 務.',
      en: 'Usually relates to spears and weapons, and hints at sound in 務.'
    }
  },
  {
    number: 111,
    char: '矢',
    strokes: 5,
    hanViet: 'thỉ',
    meaning: {
      vi: 'mũi tên, thẳng như tên bắn, thề thốt',
      en: 'arrow, straight as an arrow, swear an oath'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến mũi tên, độ dài/ngắn, sự thẳng thắn hoặc hiểu biết nhanh nhạy.',
      en: 'Usually relates to arrows, length, straightness, or quick understanding.'
    }
  },
  {
    number: 112,
    char: '石',
    strokes: 5,
    hanViet: 'thạch',
    meaning: {
      vi: 'đá, tảng đá, khoáng vật',
      en: 'stone, rock, mineral'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến đá, sỏi cát, vật cứng, dụng cụ bằng đá (mài, nghiền, đập).',
      en: 'Usually relates to stones, gravel and sand, hard things, or stone tools (grinding, crushing, pounding).'
    }
  },
  {
    number: 113,
    char: '示',
    variants: ['礻'],
    strokes: 5,
    hanViet: 'thị, kỳ',
    meaning: {
      vi: 'thần linh, tế lễ, chỉ bảo, bày tỏ, dấu hiệu trời đất',
      en: 'gods, worship, show or instruct, signs from heaven and earth'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến thần linh, tôn giáo, lễ nghi, cúng tế, phúc họa, sự chỉ bảo.',
      en: 'Usually relates to gods, religion, rites, offerings, fortune and misfortune, or guidance.'
    }
  },
  {
    number: 114,
    char: '禸',
    strokes: 5,
    hanViet: 'nhựu',
    meaning: {
      vi: 'vết chân thú, dấu chân dẫm lên đất',
      en: 'animal tracks, footprints pressed into the ground'
    },
    componentMeaning: {
      vi: 'Thường gợi dấu chân thú. Ít gặp trong kanji thông dụng.',
      en: 'Usually suggests animal tracks. Rare in common kanji.'
    }
  },
  {
    number: 115,
    char: '禾',
    strokes: 5,
    hanViet: 'hòa',
    meaning: {
      vi: 'cây lúa, ngũ cốc, hoa màu',
      en: 'rice plant, grain, crops'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến lúa gạo, ngũ cốc, mùa màng, nông nghiệp, thuế lương thực.',
      en: 'Usually relates to rice, grains, harvests, farming, or taxes paid in grain.'
    }
  },
  {
    number: 116,
    char: '穴',
    strokes: 5,
    hanViet: 'huyệt',
    meaning: {
      vi: 'hang động, cái lỗ, hố sâu, huyệt mộ',
      en: 'cave, hole, deep pit, grave'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến hang hốc, lỗ hổng, khoảng trống, hoặc sự đào sâu (như trong 究, nghiên cứu).',
      en: 'Usually relates to caves, holes, empty space, or digging deep (as in 究, research).'
    }
  },
  {
    number: 117,
    char: '立',
    strokes: 5,
    hanViet: 'lập',
    meaning: {
      vi: 'đứng, đứng thẳng, thiết lập, dựng lên, lập tức',
      en: 'stand, stand upright, establish, set up, at once'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến tư thế đứng, sự dựng lập, vị trí (như trong 位), và gợi âm trong 粒. Trong 章, 童 chỉ là một phần hình dạng.',
      en: 'Usually relates to standing, setting up, or a position (as in 位), and hints at sound in 粒. In 章 and 童 it is only part of the shape.'
    }
  },
  {
    number: 118,
    char: '竹',
    variants: ['⺮'],
    strokes: 6,
    hanViet: 'trúc',
    meaning: {
      vi: 'cây tre, cây trúc, đồ làm bằng tre',
      en: 'bamboo, things made of bamboo'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến tre trúc, vật dụng đan lát từ tre, thẻ tre ghi chép, nhạc cụ sáo trúc.',
      en: 'Usually relates to bamboo, woven bamboo goods, bamboo writing slips, or bamboo flutes.'
    }
  },
  {
    number: 119,
    char: '米',
    strokes: 6,
    hanViet: 'mễ',
    meaning: {
      vi: 'gạo, hạt gạo, ngũ cốc đã xát vỏ',
      en: 'rice, grain of rice, hulled grain'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến gạo, lương thực, bột, hạt nhỏ li ti, sự tinh túy.',
      en: 'Usually relates to rice, food, flour, tiny grains, or refinement.'
    }
  },
  {
    number: 120,
    char: '糸',
    strokes: 6,
    hanViet: 'mịch',
    meaning: {
      vi: 'sợi tơ nhỏ, chỉ, dây, tơ lụa',
      en: 'fine thread, string, cord, silk'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến sợi chỉ, dây buộc, vải lụa, dệt may, sự kết nối/liên tục.',
      en: 'Usually relates to thread, cords, silk cloth, textiles, or connection and continuity.'
    }
  },
  {
    number: 121,
    char: '缶',
    strokes: 6,
    hanViet: 'phẫu',
    meaning: {
      vi: 'cái vò, bình sành, chum vại bằng đất nung',
      en: 'jar, earthenware vessel, clay crock'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến đồ gốm sành, bình vại đựng rượu/nước, sự rỗng/thiếu.',
      en: 'Usually relates to pottery, jars for wine or water, or emptiness and lack.'
    }
  },
  {
    number: 122,
    char: '网',
    variants: ['罒'],
    strokes: 6,
    hanViet: 'võng',
    meaning: {
      vi: 'cái lưới, mạng lưới, bẫy lưới',
      en: 'net, network, snare'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến lưới đánh cá/bẫy thú, sự giam giữ, phạm tội/hình phạt, bao trùm.',
      en: 'Usually relates to fishing nets or snares, confinement, crime and punishment, or covering.'
    }
  },
  {
    number: 123,
    char: '羊',
    variants: ['⺶'],
    strokes: 6,
    hanViet: 'dương',
    meaning: {
      vi: 'con cừu, con dê, điều tốt lành (đồng nguyên với 祥)',
      en: 'sheep, goat, good fortune (same origin as 祥)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cừu/dê, bầy đàn, vẻ đẹp (美), điều lành, sự nuôi dưỡng.',
      en: 'Usually relates to sheep and goats, flocks, beauty (美), good omens, or nourishing.'
    }
  },
  {
    number: 124,
    char: '羽',
    strokes: 6,
    hanViet: 'vũ',
    meaning: {
      vi: 'lông vũ, cánh chim, bay lượn',
      en: "feather, bird's wing, fly"
    },
    componentMeaning: {
      vi: 'Thường liên quan đến lông chim, đôi cánh, hành động bay lượn, luyện tập (như chim non tập bay).',
      en: 'Usually relates to feathers, wings, flying, or practice (like a young bird learning to fly).'
    }
  },
  {
    number: 125,
    char: '老',
    variants: ['耂'],
    strokes: 6,
    hanViet: 'lão',
    meaning: {
      vi: 'già, người cao tuổi, lâu năm, thầy/bậc tôn kính',
      en: 'old, elderly person, long-standing, master or respected elder'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến tuổi già, người lớn tuổi, sự suy ngẫm/hiếu thảo.',
      en: 'Usually relates to old age, elders, reflection, or filial piety.'
    }
  },
  {
    number: 126,
    char: '而',
    strokes: 6,
    hanViet: 'nhi',
    meaning: {
      vi: 'mà, và (liên từ), bộ râu cằm (nghĩa gốc tượng hình)',
      en: 'and, but (conjunction), beard (original pictographic sense)'
    },
    componentMeaning: {
      vi: 'Ít mang nghĩa riêng khi ghép chữ. Gặp trong 耐, 需.',
      en: 'Rarely carries a meaning of its own in compounds. Seen in 耐 and 需.'
    }
  },
  {
    number: 127,
    char: '耒',
    strokes: 6,
    hanViet: 'lỗi',
    meaning: {
      vi: 'cái cày, cày bừa đất',
      en: 'plow, plowing the soil'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến nông cụ cày bừa, làm ruộng, hao tổn.',
      en: 'Usually relates to plowing tools, farming the fields, or wearing down.'
    }
  },
  {
    number: 128,
    char: '耳',
    strokes: 6,
    hanViet: 'nhĩ',
    meaning: {
      vi: 'cái tai, nghe, lắng nghe',
      en: 'ear, hear, listen'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến tai, thính giác, hành động nghe, tin tức, chức trách.',
      en: 'Usually relates to ears, hearing, listening, news, or duties.'
    }
  },
  {
    number: 129,
    char: '聿',
    variants: ['⺻'],
    strokes: 6,
    hanViet: 'duật',
    meaning: {
      vi: 'cây bút lông, viết lách',
      en: 'writing brush, writing'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến bút viết, ghi chép (như trong 書, 筆).',
      en: 'Usually relates to a writing brush and writing (as in 書, 筆).'
    }
  },
  {
    number: 130,
    char: '肉',
    variants: ['⺼'],
    strokes: 6,
    hanViet: 'nhục',
    meaning: {
      vi: 'thịt, da thịt, cơ bắp, bộ phận cơ thể',
      en: 'meat, flesh, muscle, body part'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến thịt, nội tạng, các bộ phận trên cơ thể người và động vật.',
      en: 'Usually relates to meat, internal organs, or parts of the human or animal body.'
    }
  },
  {
    number: 131,
    char: '臣',
    strokes: 6,
    hanViet: 'thần',
    meaning: {
      vi: 'bề tôi, quan lại, thần dân, con mắt nhìn xuống (tượng hình cổ)',
      en: 'retainer, official, subject, an eye looking down (old pictograph)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến quan chức, bề tôi, sự phục tùng. Gặp trong 臨, 臥.',
      en: 'Usually relates to officials, subjects or obedience. Seen in 臨 and 臥.'
    }
  },
  {
    number: 132,
    char: '自',
    strokes: 6,
    hanViet: 'tự',
    meaning: {
      vi: 'tự mình, bản thân, từ (khởi điểm), cái mũi (nghĩa gốc tượng hình)',
      en: 'oneself, self, from (a starting point), nose (original pictographic sense)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến mũi, hơi thở (như trong 息, 鼻), bản thân, điểm xuất phát.',
      en: 'Usually relates to the nose and breath (as in 息, 鼻), oneself, or a starting point.'
    }
  },
  {
    number: 133,
    char: '至',
    strokes: 6,
    hanViet: 'chí',
    meaning: {
      vi: 'đến, đạt tới, tột cùng, cực điểm',
      en: 'arrive, reach, utmost, extreme'
    },
    componentMeaning: {
      vi: 'Thường biểu thị sự đến nơi, đạt tới (như trong 到, 致), và gợi âm trong 室.',
      en: 'Usually shows arriving or reaching (as in 到, 致), and hints at sound in 室.'
    }
  },
  {
    number: 134,
    char: '臼',
    strokes: 6,
    hanViet: 'cữu',
    meaning: {
      vi: 'cái cối giã gạo',
      en: 'mortar for pounding rice'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cối giã. Trong 興 gợi hình hai tay nâng lên.',
      en: 'Usually relates to a mortar. In 興 it pictures two hands lifting.'
    }
  },
  {
    number: 135,
    char: '舌',
    strokes: 6,
    hanViet: 'thiệt',
    meaning: {
      vi: 'cái lưỡi, lời nói, nếm',
      en: 'tongue, speech, taste'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến lưỡi, ngôn ngữ, lời nói, vị giác.',
      en: 'Usually relates to the tongue, language, speech, or the sense of taste.'
    }
  },
  {
    number: 136,
    char: '舛',
    strokes: 6,
    hanViet: 'suyễn',
    meaning: {
      vi: 'sai lầm, trái ngược, hai bàn chân quay ngược chiều',
      en: 'mistake, opposite, two feet turned in opposite directions'
    },
    componentMeaning: {
      vi: 'Thường gợi hai bàn chân quay ngược hướng, sự trái ngược (như trong 舞).',
      en: 'Usually suggests two feet turned opposite ways, or opposition (as in 舞).'
    }
  },
  {
    number: 137,
    char: '舟',
    strokes: 6,
    hanViet: 'chu',
    meaning: {
      vi: 'con thuyền, tàu bè',
      en: 'boat, ship'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến thuyền bè, hàng hải, vận chuyển đường thủy.',
      en: 'Usually relates to boats, sailing, or transport by water.'
    }
  },
  {
    number: 138,
    char: '艮',
    strokes: 6,
    hanViet: 'cấn',
    meaning: {
      vi: 'quẻ Cấn (núi), dừng lại, cứng rắn',
      en: 'the sign for mountain in the I Ching (an old Chinese book of fortune-telling), stop, hard'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến sự dừng lại, giới hạn, và hay gợi âm (như trong 限, 根, 眼, 銀).',
      en: 'Usually relates to stopping or a limit, and often hints at sound (as in 限, 根, 眼, 銀).'
    }
  },
  {
    number: 139,
    char: '色',
    strokes: 6,
    hanViet: 'sắc',
    meaning: {
      vi: 'màu sắc, sắc đẹp, diện mạo, tình dục/ham muốn',
      en: 'color, beauty, appearance, lust or desire'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến màu sắc, vẻ bề ngoài, sắc thái.',
      en: 'Usually relates to color, outward appearance, or shades.'
    }
  },
  {
    number: 140,
    char: '艸',
    variants: ['艹'],
    strokes: 6,
    hanViet: 'thảo',
    meaning: {
      vi: 'cỏ, cây cỏ, thảo mộc',
      en: 'grass, plants, herbs'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cây cỏ, hoa lá, rau củ, thuốc thảo dược, thực vật.',
      en: 'Usually relates to grass, flowers and leaves, vegetables, herbal medicine, or plants.'
    }
  },
  {
    number: 141,
    char: '虍',
    strokes: 6,
    hanViet: 'hô, hổ',
    meaning: {
      vi: 'vằn con hổ, đầu/da hổ',
      en: "tiger stripes, tiger's head or skin"
    },
    componentMeaning: {
      vi: 'Thường liên quan đến loài hổ, sự hung dữ/uy nghi (như trong 虎, 虐).',
      en: 'Usually relates to tigers, ferocity or majesty (as in 虎, 虐).'
    }
  },
  {
    number: 142,
    char: '虫',
    strokes: 6,
    hanViet: 'trùng',
    meaning: {
      vi: 'sâu bọ, côn trùng, loài bò sát/nhuyễn thể',
      en: 'insect, bug, small creatures like reptiles or mollusks'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến côn trùng, sâu bọ, rắn, ếch, các loài sinh vật nhỏ.',
      en: 'Usually relates to insects, bugs, snakes, frogs, or other small creatures.'
    }
  },
  {
    number: 143,
    char: '血',
    strokes: 6,
    hanViet: 'huyết',
    meaning: {
      vi: 'máu, huyết thống, tâm huyết',
      en: 'blood, bloodline, devotion'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến máu, huyết mạch, tế lễ cổ.',
      en: 'Usually relates to blood, blood vessels, or ancient sacrifices.'
    }
  },
  {
    number: 144,
    char: '行',
    strokes: 6,
    hanViet: 'hành',
    meaning: {
      vi: 'đi, bước đi, ngã tư đường, hành động, hàng lối',
      en: 'go, walk, crossroads, action, row or line'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến đường phố, giao thông, sự di chuyển, hành động.',
      en: 'Usually relates to streets, traffic, moving, or acting.'
    }
  },
  {
    number: 145,
    char: '衣',
    variants: ['衤', '𧘇'],
    strokes: 6,
    hanViet: 'y',
    meaning: {
      vi: 'áo, quần áo, trang phục, che phủ',
      en: 'garment, clothes, clothing, covering'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến quần áo, trang phục, vải vóc, sự che phủ/bao bọc.',
      en: 'Usually relates to clothes, garments, cloth, or covering and wrapping.'
    }
  },
  {
    number: 146,
    char: '襾',
    variants: ['覀'],
    strokes: 6,
    hanViet: 'á',
    meaning: {
      vi: 'che đậy, úp lên',
      en: 'cover, place over'
    },
    componentMeaning: {
      vi: 'Thường biểu thị sự che phủ từ trên xuống (như trong 覆). Trong 要 chỉ là một phần hình dạng.',
      en: 'Usually shows covering from above (as in 覆). In 要 it is only part of the shape.'
    }
  },
  {
    number: 147,
    char: '見',
    strokes: 7,
    hanViet: 'kiến',
    meaning: {
      vi: 'nhìn, thấy, gặp gỡ, quan điểm',
      en: 'look, see, meet, view or opinion'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến thị giác, hành động nhìn/quan sát, nhận thức, gặp mặt.',
      en: 'Usually relates to sight, looking and observing, awareness, or meeting.'
    }
  },
  {
    number: 148,
    char: '角',
    strokes: 7,
    hanViet: 'giác',
    meaning: {
      vi: 'cái sừng, góc cạnh, góc độ',
      en: 'horn, corner, angle'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến sừng thú, góc cạnh, sự phân tách/tiếp xúc.',
      en: 'Usually relates to animal horns, corners, or separating and touching.'
    }
  },
  {
    number: 149,
    char: '言',
    strokes: 7,
    hanViet: 'ngôn',
    meaning: {
      vi: 'lời nói, ngôn ngữ, nói năng',
      en: 'word, language, speech'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến lời nói, ngôn ngữ, giao tiếp, đọc viết, giải thích, hứa hẹn, tranh luận.',
      en: 'Usually relates to speech, language, communication, reading and writing, explaining, promising, or arguing.'
    }
  },
  {
    number: 150,
    char: '谷',
    strokes: 7,
    hanViet: 'cốc',
    meaning: {
      vi: 'thung lũng, khe núi',
      en: 'valley, ravine'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến thung lũng, chỗ trũng, và hay gợi âm (như trong 浴, 俗, 欲).',
      en: 'Usually relates to valleys and hollows, and often hints at sound (as in 浴, 俗, 欲).'
    }
  },
  {
    number: 151,
    char: '豆',
    strokes: 7,
    hanViet: 'đậu',
    meaning: {
      vi: 'hạt đậu, cây đậu, cái đài đựng đồ cúng cổ',
      en: 'bean, bean plant, old pedestal dish for offerings'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến các loại đậu, hoặc bát đựng cổ có chân (như trong 豊). Trong 頭 bộ này gợi âm.',
      en: 'Usually relates to beans, or an old footed vessel (as in 豊). In 頭 it hints at sound.'
    }
  },
  {
    number: 152,
    char: '豕',
    strokes: 7,
    hanViet: 'thỉ',
    meaning: {
      vi: 'con lợn, con heo',
      en: 'pig, hog'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến loài lợn, chăn nuôi (như trong 家, 豚).',
      en: 'Usually relates to pigs and raising livestock (as in 家, 豚).'
    }
  },
  {
    number: 153,
    char: '豸',
    strokes: 7,
    hanViet: 'trãi',
    meaning: {
      vi: 'thú dữ (báo, chồn), sâu bọ không chân (nghĩa cổ)',
      en: 'fierce beasts (leopards, weasels), legless crawling creatures (old sense)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến các loài thú dữ (báo, chồn) hoặc dáng vẻ bên ngoài.',
      en: 'Usually relates to fierce beasts (leopards, weasels) or outward appearance.'
    }
  },
  {
    number: 154,
    char: '貝',
    strokes: 7,
    hanViet: 'bối',
    meaning: {
      vi: 'vỏ sò, vỏ ốc, tiền tệ (vỏ sò dùng làm tiền thời cổ), của cải',
      en: 'shell, seashell, money (shells used as money in ancient times), wealth'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến tiền bạc, tài sản, mua bán, trao đổi, giá trị, phần thưởng.',
      en: 'Usually relates to money, property, buying and selling, trade, value, or rewards.'
    }
  },
  {
    number: 155,
    char: '赤',
    strokes: 7,
    hanViet: 'xích',
    meaning: {
      vi: 'màu đỏ, trần trụi, chân thành',
      en: 'red, bare, sincere'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến màu đỏ, lửa nóng, sự rực rỡ.',
      en: 'Usually relates to red, hot fire, or brilliance.'
    }
  },
  {
    number: 156,
    char: '走',
    strokes: 7,
    hanViet: 'tẩu',
    meaning: {
      vi: 'chạy, đi nhanh, trốn chạy',
      en: 'run, go fast, flee'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến sự chạy, di chuyển nhanh, vượt qua.',
      en: 'Usually relates to running, moving fast, or passing.'
    }
  },
  {
    number: 157,
    char: '足',
    variants: ['⻊'],
    strokes: 7,
    hanViet: 'túc',
    meaning: {
      vi: 'bàn chân, cái chân, đầy đủ',
      en: 'foot, leg, enough'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến bàn chân, các động tác của chân (đi, chạy, nhảy, đá, dẫm), đường sá.',
      en: 'Usually relates to the foot, what the legs do (walk, run, jump, kick, step on), or roads.'
    }
  },
  {
    number: 158,
    char: '身',
    strokes: 7,
    hanViet: 'thân',
    meaning: {
      vi: 'thân thể, cơ thể, bản thân',
      en: 'body, figure, oneself'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cơ thể con người, vóc dáng, bản thân.',
      en: 'Usually relates to the human body, build, or oneself.'
    }
  },
  {
    number: 159,
    char: '車',
    strokes: 7,
    hanViet: 'xa',
    meaning: {
      vi: 'cái xe, xe cộ, bánh xe',
      en: 'cart, vehicle, wheel'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến xe cộ, bánh xe, giao thông, vận chuyển, chuyển động quay.',
      en: 'Usually relates to vehicles, wheels, traffic, transport, or turning motion.'
    }
  },
  {
    number: 160,
    char: '辛',
    strokes: 7,
    hanViet: 'tân',
    meaning: {
      vi: 'cay, vị cay, vất vả, cay đắng, thiên can Tân',
      en: 'spicy, hot taste, hardship, bitterness, eighth of the ten old calendar signs'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến vị cay, sự cực nhọc, hình phạt cổ (như trong 辞).',
      en: 'Usually relates to a sharp taste, hardship, or old punishments (as in 辞).'
    }
  },
  {
    number: 161,
    char: '辰',
    strokes: 7,
    hanViet: 'thần',
    meaning: {
      vi: 'chi Thìn (rồng), thời gian, buổi sớm, sao',
      en: 'dragon (sign of the Chinese zodiac), time, early morning, star'
    },
    componentMeaning: {
      vi: 'Gặp trong 震 (rung chuyển), 農 (nông nghiệp), 晨 (buổi sớm), và hay gợi âm (thần/chấn, như trong 振).',
      en: 'Seen in 震 (shaking), 農 (farming) and 晨 (early morning), and often hints at sound (as in 振).'
    }
  },
  {
    number: 162,
    char: '辵',
    variants: ['辶'],
    strokes: 7,
    hanViet: 'sước',
    meaning: {
      vi: 'chợt đi chợt dừng, bước đi, di chuyển',
      en: 'walk and stop, step, move'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến việc đi lại, đường sá, khoảng cách (gần/xa), chuyển động (tiến/lùi/gửi/trả).',
      en: 'Usually relates to going about, roads, distance (near or far), or movement (advance, retreat, send, return).'
    }
  },
  {
    number: 163,
    char: '邑',
    variants: ['阝'],
    variantNotes: {
      阝: {
        vi: 'bên phải chữ',
        en: 'on the right of a kanji'
      }
    },
    strokes: 7,
    hanViet: 'ấp',
    meaning: {
      vi: 'ấp, vùng đất, thành thị, làng mạc',
      en: 'town, area of land, city, village'
    },
    componentMeaning: {
      vi: 'Khi là 阝 bên phải chữ (như 都, 部, 郡). Thường liên quan đến địa danh, thành thị, làng xã, khu vực hành chính.',
      en: 'Written as 阝 on the right of a kanji (as in 都, 部, 郡). Usually relates to place names, cities, villages, or administrative areas.'
    }
  },
  {
    number: 164,
    char: '酉',
    strokes: 7,
    hanViet: 'dậu',
    meaning: {
      vi: 'chi Dậu (gà), bình rượu, rượu, lên men',
      en: 'rooster (sign of the Chinese zodiac), wine jar, alcohol, fermentation'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến rượu, đồ uống lên men, vị chua, sự say sưa, y dược cổ.',
      en: 'Usually relates to alcohol, fermented drinks, sourness, drunkenness, or old medicine.'
    }
  },
  {
    number: 165,
    char: '釆',
    strokes: 7,
    hanViet: 'biện',
    meaning: {
      vi: 'phân biệt, tách bạch, dấu chân thú',
      en: 'distinguish, separate clearly, animal tracks'
    },
    componentMeaning: {
      vi: 'Thường biểu thị sự phân chia, chọn lọc, nhận biết rõ ràng.',
      en: 'Usually shows dividing, selecting, or recognizing clearly.'
    }
  },
  {
    number: 166,
    char: '里',
    strokes: 7,
    hanViet: 'lý',
    meaning: {
      vi: 'làng xóm, quê hương, dặm (đơn vị đo độ dài)',
      en: 'village, hometown, ri (an old unit of distance)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến làng quê, đồng ruộng, đơn vị đo khoảng cách, và hay gợi âm (như trong 理, 裏). Trong 重, 量 chỉ là một phần hình dạng.',
      en: 'Usually relates to villages, fields or a unit of distance, and often hints at sound (as in 理, 裏). In 重 and 量 it is only part of the shape.'
    }
  },
  {
    number: 167,
    char: '金',
    strokes: 8,
    hanViet: 'kim',
    meaning: {
      vi: 'vàng, kim loại nói chung, tiền bạc',
      en: 'gold, metal in general, money'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến kim loại (vàng, bạc, sắt, đồng), tiền tệ, công cụ/vũ khí bằng kim loại.',
      en: 'Usually relates to metals (gold, silver, iron, copper), money, or metal tools and weapons.'
    }
  },
  {
    number: 168,
    char: '長',
    strokes: 8,
    hanViet: 'trường',
    meaning: {
      vi: 'dài, lâu dài, trưởng thành, người đứng đầu',
      en: 'long, lasting, grow up, leader'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến chiều dài, thời gian lâu, vị trí đứng đầu, và hay gợi âm (như trong 張, 帳).',
      en: 'Usually relates to length, a long time or being at the head, and often hints at sound (as in 張, 帳).'
    }
  },
  {
    number: 169,
    char: '門',
    strokes: 8,
    hanViet: 'môn',
    meaning: {
      vi: 'cổng, cửa hai cánh, ngành/môn phái',
      en: 'gate, double door, field or school (of study)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cổng, cửa ra vào, việc đóng/mở, khoảng không gian ở cửa.',
      en: 'Usually relates to gates, doorways, opening and closing, or the space at a door.'
    }
  },
  {
    number: 170,
    char: '阜',
    variants: ['阝'],
    variantNotes: {
      阝: {
        vi: 'bên trái chữ',
        en: 'on the left of a kanji'
      }
    },
    strokes: 8,
    hanViet: 'phụ',
    meaning: {
      vi: 'gò đất, đồi, sườn dốc',
      en: 'mound, hill, slope'
    },
    componentMeaning: {
      vi: 'Khi là 阝 bên trái chữ (như 院, 階, 陽). Thường liên quan đến đồi núi, địa hình cao thấp, bậc thềm, sự lên xuống, ngăn cách.',
      en: 'Written as 阝 on the left of a kanji (as in 院, 階, 陽). Usually relates to hills, high and low ground, steps, going up and down, or separation.'
    }
  },
  {
    number: 171,
    char: '隶',
    strokes: 8,
    hanViet: 'đãi, lệ',
    meaning: {
      vi: 'đuổi kịp, theo kịp; nô lệ (dạng rút gọn của 隸)',
      en: 'catch up, reach; slave (as a short form of 隸)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến sự đuổi kịp, đạt tới. Ít gặp trong kanji thông dụng.',
      en: 'Usually relates to catching up or reaching. Rare in common kanji.'
    }
  },
  {
    number: 172,
    char: '隹',
    strokes: 8,
    hanViet: 'chuy',
    meaning: {
      vi: 'chim đuôi ngắn, loài chim',
      en: 'short-tailed bird, birds'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến loài chim (như trong 集), và hay gợi âm (như trong 推, 維).',
      en: 'Usually relates to birds (as in 集), and often hints at sound (as in 推, 維).'
    }
  },
  {
    number: 173,
    char: '雨',
    variants: ['⻗'],
    strokes: 8,
    hanViet: 'vũ',
    meaning: {
      vi: 'mưa, nước mưa, thời tiết',
      en: 'rain, rainwater, weather'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến mưa, tuyết, mây, sấm chớp, sương mù và các hiện tượng thời tiết.',
      en: 'Usually relates to rain, snow, clouds, thunder and lightning, fog, and other weather.'
    }
  },
  {
    number: 174,
    char: '青',
    strokes: 8,
    hanViet: 'thanh',
    meaning: {
      vi: 'màu xanh (xanh lá, xanh trời), trẻ trung, tươi mới',
      en: 'blue or green (of leaves or sky), youthful, fresh'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến màu xanh, sự trong sạch/tươi trẻ, và hay gợi âm (như trong 清, 晴, 精, 請).',
      en: 'Usually relates to blue-green, purity or freshness, and often hints at sound (as in 清, 晴, 精, 請).'
    }
  },
  {
    number: 175,
    char: '非',
    strokes: 8,
    hanViet: 'phi',
    meaning: {
      vi: 'không phải, sai trái, trái ngược, phê phán',
      en: 'not, wrong, opposite, criticize'
    },
    componentMeaning: {
      vi: 'Thường biểu thị sự phủ định, trái ngược, lỗi lầm, và hay gợi âm (như trong 悲, 排, 俳).',
      en: 'Usually shows negation, opposition or wrongdoing, and often hints at sound (as in 悲, 排, 俳).'
    }
  },
  {
    number: 176,
    char: '面',
    strokes: 9,
    hanViet: 'diện',
    meaning: {
      vi: 'khuôn mặt, bề mặt, phía, đối diện',
      en: 'face, surface, side, facing'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến khuôn mặt, bề mặt bên ngoài, phương diện.',
      en: 'Usually relates to the face, outer surfaces, or aspects.'
    }
  },
  {
    number: 177,
    char: '革',
    strokes: 9,
    hanViet: 'cách',
    meaning: {
      vi: 'da thú đã thuộc, cải cách, thay đổi',
      en: 'tanned leather, reform, change'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến đồ da (giày, túi, yên ngựa) hoặc sự đổi mới, thay đổi.',
      en: 'Usually relates to leather goods (shoes, bags, saddles) or renewal and change.'
    }
  },
  {
    number: 178,
    char: '韋',
    strokes: 9,
    hanViet: 'vi',
    meaning: {
      vi: 'da thuộc, da mềm, vây quanh, trái ngược (nghĩa cổ)',
      en: 'tanned leather, soft leather, surround, oppose (old sense)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến da thuộc, da mềm, và hay gợi âm (như trong 偉, 違, 緯).',
      en: 'Usually relates to tanned, soft leather, and often hints at sound (as in 偉, 違, 緯).'
    }
  },
  {
    number: 179,
    char: '韭',
    strokes: 9,
    hanViet: 'cửu',
    meaning: {
      vi: 'cây hẹ, rau hẹ',
      en: 'Chinese chives, garlic chives'
    },
    componentMeaning: {
      vi: 'Liên quan đến rau hẹ hoặc thực vật họ hành tỏi.',
      en: 'Relates to chives or plants of the onion and garlic family.'
    }
  },
  {
    number: 180,
    char: '音',
    strokes: 9,
    hanViet: 'âm',
    meaning: {
      vi: 'âm thanh, tiếng động, tin tức',
      en: 'sound, noise, news'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến âm thanh, tiếng vang, âm nhạc (như trong 響, 韻), và gợi âm trong 暗.',
      en: 'Usually relates to sound, echoes or music (as in 響, 韻), and hints at sound in 暗.'
    }
  },
  {
    number: 181,
    char: '頁',
    strokes: 9,
    hanViet: 'hiệt',
    meaning: {
      vi: 'cái đầu (nghĩa gốc), trang sách',
      en: 'head (original sense), page'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến đầu, khuôn mặt, trán, cổ (như trong 顔, 頭, 額). Nghĩa trang sách chỉ có khi 頁 đứng riêng.',
      en: 'Usually relates to the head, face, forehead or neck (as in 顔, 頭, 額). The sense of page belongs to 頁 standing alone.'
    }
  },
  {
    number: 182,
    char: '風',
    strokes: 9,
    hanViet: 'phong',
    meaning: {
      vi: 'gió, phong cách, phong tục, cảm mạo',
      en: 'wind, style, custom, a cold (illness)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến gió, bão, không khí chuyển động, phong thái.',
      en: 'Usually relates to wind, storms, moving air, or manner and bearing.'
    }
  },
  {
    number: 183,
    char: '飛',
    strokes: 9,
    hanViet: 'phi',
    meaning: {
      vi: 'bay, bay lượn, nhanh chóng',
      en: 'fly, soar, quick'
    },
    componentMeaning: {
      vi: 'Biểu thị sự bay lên, tốc độ nhanh.',
      en: 'Shows flying up or high speed.'
    }
  },
  {
    number: 184,
    char: '食',
    variants: ['飠'],
    strokes: 9,
    hanViet: 'thực',
    meaning: {
      vi: 'ăn, thức ăn, bữa ăn',
      en: 'eat, food, meal'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến ăn uống, lương thực, món ăn, sự nuôi dưỡng, đói no.',
      en: 'Usually relates to eating and drinking, food, dishes, nourishment, or hunger and fullness.'
    }
  },
  {
    number: 185,
    char: '首',
    strokes: 9,
    hanViet: 'thủ',
    meaning: {
      vi: 'cái đầu, cổ, người đứng đầu, khởi đầu',
      en: 'head, neck, leader, beginning'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cái đầu, vị trí dẫn đầu. Gặp trong 道.',
      en: 'Usually relates to the head or leading. Seen in 道.'
    }
  },
  {
    number: 186,
    char: '香',
    strokes: 9,
    hanViet: 'hương',
    meaning: {
      vi: 'mùi thơm, hương thơm',
      en: 'fragrance, scent'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến mùi hương, hương thơm.',
      en: 'Usually relates to smells and fragrance.'
    }
  },
  {
    number: 187,
    char: '馬',
    strokes: 10,
    hanViet: 'mã',
    meaning: {
      vi: 'con ngựa',
      en: 'horse'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến ngựa, cưỡi ngựa, trạm dịch, đi lại. Trong 驚, 騒, bộ này gợi hình ngựa hoảng sợ, náo động.',
      en: 'Usually relates to horses, riding, post stations, or travel. In 驚 and 騒 it shows a startled, restless horse.'
    }
  },
  {
    number: 188,
    char: '骨',
    strokes: 10,
    hanViet: 'cốt',
    meaning: {
      vi: 'xương, bộ xương, cốt lõi',
      en: 'bone, skeleton, core'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến xương cốt, khung xương, cơ thể.',
      en: 'Usually relates to bones, the skeleton, or the body.'
    }
  },
  {
    number: 189,
    char: '高',
    strokes: 10,
    hanViet: 'cao',
    meaning: {
      vi: 'cao, cao lớn, đắt đỏ, cao quý',
      en: 'tall, high, expensive, noble'
    },
    componentMeaning: {
      vi: 'Thường biểu thị độ cao, sự vượt trội, cao quý.',
      en: 'Usually shows height, superiority, or nobility.'
    }
  },
  {
    number: 190,
    char: '髟',
    strokes: 10,
    hanViet: 'bưu, tiêu',
    meaning: {
      vi: 'tóc dài, bờm, râu',
      en: 'long hair, mane, beard'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến tóc, râu, lông bờm.',
      en: 'Usually relates to hair, beards, or manes.'
    }
  },
  {
    number: 191,
    char: '鬥',
    strokes: 10,
    hanViet: 'đấu',
    meaning: {
      vi: 'đánh nhau, chiến đấu, tranh giành',
      en: 'fight, battle, struggle'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến giao đấu, xung đột, tranh tài.',
      en: 'Usually relates to fighting, conflict, or contests.'
    }
  },
  {
    number: 192,
    char: '鬯',
    strokes: 10,
    hanViet: 'sưởng',
    meaning: {
      vi: 'rượu nếp thơm dùng để tế lễ',
      en: 'fragrant sticky-rice wine used in sacrifices'
    },
    componentMeaning: {
      vi: 'Liên quan đến rượu tế cổ truyền.',
      en: 'Relates to traditional sacrificial wine.'
    }
  },
  {
    number: 193,
    char: '鬲',
    strokes: 10,
    hanViet: 'cách',
    meaning: {
      vi: 'cái đỉnh/vạc ba chân bằng đồng hoặc gốm',
      en: 'three-legged cauldron of bronze or pottery'
    },
    componentMeaning: {
      vi: 'Liên quan đến nồi vạc ba chân, và gợi âm trong 隔. Ít gặp trong kanji thông dụng.',
      en: 'Relates to a three-legged cauldron, and hints at sound in 隔. Rare in common kanji.'
    }
  },
  {
    number: 194,
    char: '鬼',
    strokes: 10,
    hanViet: 'quỷ',
    meaning: {
      vi: 'ma quỷ, linh hồn, thần bí',
      en: 'ghost, demon, spirit, mysterious'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến ma quỷ, linh hồn, sự mê hoặc, ma thuật.',
      en: 'Usually relates to ghosts and demons, spirits, enchantment, or magic.'
    }
  },
  {
    number: 195,
    char: '魚',
    strokes: 11,
    hanViet: 'ngư',
    meaning: {
      vi: 'con cá, loài cá',
      en: 'fish'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cá, thủy sản, sự tươi sống (鮮).',
      en: 'Usually relates to fish, seafood, or freshness (鮮).'
    }
  },
  {
    number: 196,
    char: '鳥',
    strokes: 11,
    hanViet: 'điểu',
    meaning: {
      vi: 'con chim, loài chim',
      en: 'bird'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến các loài chim, gia cầm, tiếng hót.',
      en: 'Usually relates to birds, poultry, or birdsong.'
    }
  },
  {
    number: 197,
    char: '鹵',
    strokes: 11,
    hanViet: 'lỗ',
    meaning: {
      vi: 'đất mặn, muối mỏ, thô lỗ',
      en: 'salty soil, rock salt, coarse'
    },
    componentMeaning: {
      vi: 'Liên quan đến muối, vị mặn, vùng đất nhiễm mặn.',
      en: 'Relates to salt, saltiness, or salty land.'
    }
  },
  {
    number: 198,
    char: '鹿',
    strokes: 11,
    hanViet: 'lộc',
    meaning: {
      vi: 'con hươu, con nai',
      en: 'deer'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến hươu nai. Cũng gặp trong 麗 (vẻ đẹp thanh tú) và 麓 (chân núi).',
      en: 'Usually relates to deer. Also seen in 麗 (graceful beauty) and 麓 (foot of a mountain).'
    }
  },
  {
    number: 199,
    char: '麥',
    variants: ['麦'],
    strokes: 11,
    hanViet: 'mạch',
    meaning: {
      vi: 'lúa mạch, lúa mì',
      en: 'barley, wheat'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến lúa mì, lúa mạch, bột mì, mì sợi.',
      en: 'Usually relates to wheat, barley, flour, or noodles.'
    }
  },
  {
    number: 200,
    char: '麻',
    strokes: 11,
    hanViet: 'ma',
    meaning: {
      vi: 'cây gai dầu, sợi gai, tê dại',
      en: 'hemp, hemp fiber, numbness'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cây gai, vải gai, và hay gợi âm (như trong 摩, 磨, 魔).',
      en: 'Usually relates to hemp and hemp cloth, and often hints at sound (as in 摩, 磨, 魔).'
    }
  },
  {
    number: 201,
    char: '黃',
    variants: ['黄'],
    strokes: 12,
    hanViet: 'hoàng',
    meaning: {
      vi: 'màu vàng',
      en: 'yellow'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến màu vàng, đất vàng.',
      en: 'Usually relates to yellow or yellow earth.'
    }
  },
  {
    number: 202,
    char: '黍',
    strokes: 12,
    hanViet: 'thử',
    meaning: {
      vi: 'cây kê, kê nếp',
      en: 'millet, glutinous millet'
    },
    componentMeaning: {
      vi: 'Liên quan đến ngũ cốc, cây kê, chất dính.',
      en: 'Relates to grains, millet, or stickiness.'
    }
  },
  {
    number: 203,
    char: '黑',
    variants: ['黒'],
    strokes: 12,
    hanViet: 'hắc',
    meaning: {
      vi: 'màu đen, tối tăm, độc ác',
      en: 'black, dark, wicked'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến màu đen, bóng tối, mực đen, sự im lặng.',
      en: 'Usually relates to black, darkness, black ink, or silence.'
    }
  },
  {
    number: 204,
    char: '黹',
    strokes: 12,
    hanViet: 'chỉ',
    meaning: {
      vi: 'may vá, thêu thùa',
      en: 'sewing, embroidery'
    },
    componentMeaning: {
      vi: 'Liên quan đến việc thêu thùa, may mặc cổ.',
      en: 'Relates to embroidery and old-style needlework.'
    }
  },
  {
    number: 205,
    char: '黽',
    strokes: 13,
    hanViet: 'mãnh',
    meaning: {
      vi: 'con ếch, con cóc, cố gắng',
      en: 'frog, toad, strive'
    },
    componentMeaning: {
      vi: 'Liên quan đến loài ếch/nhái hoặc sự nỗ lực.',
      en: 'Relates to frogs and toads, or effort.'
    }
  },
  {
    number: 206,
    char: '鼎',
    strokes: 13,
    hanViet: 'đỉnh',
    meaning: {
      vi: 'cái đỉnh ba chân (đồ tế lễ/quyền lực thời cổ)',
      en: 'three-legged cauldron (an ancient vessel of ritual and power)'
    },
    componentMeaning: {
      vi: 'Liên quan đến chiếc đỉnh đồng ba chân, sự vững vàng.',
      en: 'Relates to the three-legged bronze cauldron, or stability.'
    }
  },
  {
    number: 207,
    char: '鼓',
    strokes: 13,
    hanViet: 'cổ',
    meaning: {
      vi: 'cái trống, đánh trống, cổ vũ',
      en: 'drum, beat a drum, cheer on'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến trống, tiếng trống, sự thúc giục.',
      en: 'Usually relates to drums, drumbeats, or urging on.'
    }
  },
  {
    number: 208,
    char: '鼠',
    strokes: 13,
    hanViet: 'thử',
    meaning: {
      vi: 'con chuột',
      en: 'rat, mouse'
    },
    componentMeaning: {
      vi: 'Liên quan đến loài chuột và các loài gặm nhấm.',
      en: 'Relates to rats and other rodents.'
    }
  },
  {
    number: 209,
    char: '鼻',
    strokes: 14,
    hanViet: 'tỵ',
    meaning: {
      vi: 'cái mũi, khởi đầu',
      en: 'nose, beginning'
    },
    componentMeaning: {
      vi: 'Liên quan đến cái mũi và khứu giác.',
      en: 'Relates to the nose and the sense of smell.'
    }
  },
  {
    number: 210,
    char: '齊',
    variants: ['斉'],
    strokes: 14,
    hanViet: 'tề',
    meaning: {
      vi: 'bằng nhau, ngay ngắn, chỉnh tề, nước Tề',
      en: 'even, neat, orderly, Qi (a state in ancient China)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến sự đồng đều, sắp xếp ngay ngắn, hoàn tất.',
      en: 'Usually relates to evenness, neat arrangement, or completion.'
    }
  },
  {
    number: 211,
    char: '齒',
    variants: ['歯'],
    strokes: 15,
    hanViet: 'xỉ',
    meaning: {
      vi: 'cái răng, tuổi tác',
      en: 'tooth, age'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến răng và tuổi tác.',
      en: 'Usually relates to teeth and age.'
    }
  },
  {
    number: 212,
    char: '龍',
    variants: ['竜'],
    strokes: 16,
    hanViet: 'long',
    meaning: {
      vi: 'con rồng, bậc đế vương, phi thường',
      en: 'dragon, emperor, extraordinary'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến rồng, sự uy nghiêm.',
      en: 'Usually relates to dragons or majesty.'
    }
  },
  {
    number: 213,
    char: '龜',
    variants: ['亀'],
    strokes: 16,
    hanViet: 'quy',
    meaning: {
      vi: 'con rùa',
      en: 'turtle, tortoise'
    },
    componentMeaning: {
      vi: 'Liên quan đến loài rùa, sự trường thọ.',
      en: 'Relates to turtles and long life.'
    }
  },
  {
    number: 214,
    char: '龠',
    strokes: 17,
    hanViet: 'dược',
    meaning: {
      vi: 'ống sáo cổ nhiều lỗ, hòa âm (như trong 龢)',
      en: 'ancient flute with many holes, harmony of sound (as in 龢)'
    },
    componentMeaning: {
      vi: 'Liên quan đến nhạc cụ sáo cổ và sự hòa âm.',
      en: 'Relates to the ancient flute and harmony of sound.'
    }
  }
];

export const RADICAL_COUNT = radicals.length;

/** The 214 radicals in one language, by Kangxi number. */
export const radicalsIn = perLocale((locale): Radical[] =>
  inLocale(radicals, locale).map((radical) =>
    locale === 'en'
      ? {
          ...radical,
          hanViet: ''
        }
      : radical
  )
);

/**
 * Default radicals-page order (sort = Default): by stroke count, then Kangxi number
 * within the same stroke group. Card labels, `#radical-N` anchors, and quiz From/To
 * use 1-based indexes into this list (not `Radical.number`).
 */
export function radicalsInStrokeOrder(locale: Locale): Radical[] {
  return [...radicalsIn(locale)].sort((a, b) => a.strokes - b.strokes || a.number - b.number);
}

export type RadicalStrokeGroup<T = string> = {
  strokes: number;
  items: Radical<T>[];
};

/** Stroke groups in the same order as `radicalsInStrokeOrder` (for the radicals page). */
export function groupRadicalsByStrokes(locale: Locale): RadicalStrokeGroup[] {
  const groups: RadicalStrokeGroup[] = [];

  for (const radical of radicalsInStrokeOrder(locale)) {
    const last = groups.at(-1);

    if (last && last.strokes === radical.strokes) {
      last.items.push(radical);
    } else {
      groups.push({
        strokes: radical.strokes,
        items: [radical]
      });
    }
  }

  return groups;
}

const strokeIndexByKangxiNumber = new Map(
  radicalsInStrokeOrder('vi').map((radical, index) => [radical.number, index + 1] as const)
);

/** 1-based display index in default stroke order (card tag, `#radical-N`, quiz range). */
export function getRadicalStrokeIndex(radical: Pick<Radical, 'number'> | number): number {
  const kangxiNumber = typeof radical === 'number' ? radical : radical.number;

  return strokeIndexByKangxiNumber.get(kangxiNumber) ?? 0;
}
