import type { Bilingual } from './types.ts';

/** One of the 214 traditional Kangxi radicals (部首) used to build kanji. */
export type Radical = {
  /** Traditional Kangxi index (data identity / usage keys). Card tags use stroke-order index. */
  number: number;
  /** The radical character in its standalone form. */
  char: string;
  /** Common combining forms (e.g. 人 -> 亻). Shown on the card, asked in the quiz, and made into flashcards. */
  variants?: string[];
  /** Stroke count of the radical. */
  strokes: number;
  /** Sino-Vietnamese reading (Hán-Việt), e.g. `khuyển`. */
  hanViet: string;
  /** Plain meanings only - NO `hán-việt - ` prefix in vi. */
  meaning: Bilingual;
  /** Extra sense when used as a building block in other kanji (optional). */
  componentMeaning?: Bilingual;
};

/**
 * Display the radical's primary meaning. Vietnamese: `[HanViet] nghĩa`
 * (capitalized Hán-Việt only). English: plain `meaning.en`.
 */
export function formatRadicalMeaning(radical: Radical, locale: 'en' | 'vi'): string {
  if (locale === 'en') {
    return radical.meaning.en;
  }

  const capitalized = radical.hanViet.charAt(0).toUpperCase() + radical.hanViet.slice(1);

  return `[${capitalized}] ${radical.meaning.vi}`;
}

/** Component-sense gloss when the radical is used as a building block, if any. */
export function formatRadicalComponentMeaning(
  radical: Radical,
  locale: 'en' | 'vi'
): string | undefined {
  return radical.componentMeaning?.[locale];
}

export const radicals: Radical[] = [
  {
    number: 1,
    char: '一',
    strokes: 1,
    hanViet: 'nhất',
    meaning: {
      en: 'one, the number one, first, sole, unity, beginning, the whole',
      vi: 'một, số một, thứ nhất, duy nhất, thống nhất, khởi đầu, toàn bộ'
    },
    componentMeaning: {
      en: 'Shows the number one, a beginning, unity, a flat surface or a line between top and bottom, or serves as a structural or sound stroke.',
      vi: 'Biểu thị số lượng một, sự khởi đầu, sự thống nhất, mặt phẳng/đường ranh giới trên-dưới, hoặc đóng vai trò nét cấu trúc/gợi âm.'
    }
  },
  {
    number: 2,
    char: '丨',
    strokes: 1,
    hanViet: 'cổn',
    meaning: {
      en: 'vertical stroke from top to bottom, staff, upright axis, passing through',
      vi: 'nét sổ thẳng từ trên xuống dưới, cây gậy, trục thẳng đứng, sự thông suốt'
    },
    componentMeaning: {
      en: 'Usually shows an upright axis, a split or link between top and bottom, or serves as a shaping or sound element.',
      vi: 'Thường biểu thị trục thẳng đứng, sự phân chia/kết nối giữa trên và dưới, hoặc đóng vai trò thành tố tạo hình/gợi âm.'
    }
  },
  {
    number: 3,
    char: '丶',
    strokes: 1,
    hanViet: 'chủ',
    meaning: {
      en: 'dot, point, small flame or light, mark, focus',
      vi: 'nét chấm, điểm, ngọn đèn/ánh sáng nhỏ, dấu hiệu, trọng tâm'
    },
    componentMeaning: {
      en: 'Usually marks a point of emphasis, a specific spot, a small drop or ray, or serves as a helper stroke in the character.',
      vi: 'Thường chỉ một điểm nhấn, vị trí cụ thể, giọt/tia nhỏ, hoặc làm nét phụ trợ cấu tạo chữ.'
    }
  },
  {
    number: 4,
    char: '丿',
    strokes: 1,
    hanViet: 'phiệt',
    meaning: {
      en: 'left-falling stroke (from top right down to bottom left), sweeping past, slanting motion',
      vi: 'nét phẩy (kéo từ trên phải xuống dưới trái), sự lướt qua, chuyển động nghiêng'
    },
    componentMeaning: {
      en: 'Usually a stroke that gives direction of movement, a structural stroke, or part of a larger element.',
      vi: 'Thường là nét tạo hướng chuyển động, nét cấu trúc hoặc một phần của thành tố lớn hơn trong chữ.'
    }
  },
  {
    number: 5,
    char: '乙',
    variants: ['乚'],
    strokes: 1,
    hanViet: 'ất',
    meaning: {
      en: 'second heavenly stem (Yi), something bent or a curling sprout, transition',
      vi: 'thiên can thứ hai (Ất), vật uốn cong/mầm non uốn lượn, sự chuyển tiếp'
    },
    componentMeaning: {
      en: 'Usually relates to a winding line, a bent stroke at the bottom, or carries the heavenly stem value or a sound.',
      vi: 'Thường liên quan đến đường uốn lượn, nét bẻ cong ở đáy chữ, hoặc mang giá trị thiên can/gợi âm.'
    }
  },
  {
    number: 6,
    char: '亅',
    strokes: 1,
    hanViet: 'quyết',
    meaning: {
      en: 'hooked vertical stroke (straight down, then hooking left), hook, holding back or ending',
      vi: 'nét sổ móc (kéo thẳng xuống rồi hất móc sang trái), cái móc, sự giữ lại/kết thúc'
    },
    componentMeaning: {
      en: 'Usually appears as a closing stroke, a hooked upright post, or a building block.',
      vi: 'Thường xuất hiện như nét kết thúc/trụ dọc có móc hoặc thành tố cấu tạo chữ.'
    }
  },
  {
    number: 7,
    char: '二',
    strokes: 2,
    hanViet: 'nhị',
    meaning: {
      en: 'two, the number two, pair, two layers or two sides, parallel',
      vi: 'hai, số hai, đôi, hai tầng/hai mặt, sự song song'
    },
    componentMeaning: {
      en: 'Shows the number two, a pair, two layers (top and bottom, heaven and earth), or serves as a frame or structural stroke.',
      vi: 'Biểu thị số hai, cặp/đôi, hai tầng (trên-dưới, trời-đất), hoặc đóng vai trò khung/nét cấu trúc.'
    }
  },
  {
    number: 8,
    char: '亠',
    strokes: 2,
    hanViet: 'đầu',
    meaning: {
      en: 'head, top part or lid on top, a start from above',
      vi: 'cái đầu, phần đỉnh/nắp đậy phía trên, sự khởi đầu ở trên'
    },
    componentMeaning: {
      en: 'Usually serves as the top, head or lid of the character.',
      vi: 'Thường đóng vai trò phần đỉnh, phần đầu hoặc nắp che phía trên của chữ.'
    }
  },
  {
    number: 9,
    char: '人',
    variants: ['亻'],
    strokes: 2,
    hanViet: 'nhân',
    meaning: {
      en: 'person, human being, mankind, human body, individual',
      vi: 'người, con người, nhân loại, thân người, cá nhân'
    },
    componentMeaning: {
      en: 'Usually refers to people, their actions, states, character or relationships, or serves as a building or sound element.',
      vi: 'Thường chỉ con người, hành động/trạng thái/tính cách/quan hệ của con người, hoặc làm thành tố cấu tạo/gợi âm.'
    }
  },
  {
    number: 10,
    char: '儿',
    strokes: 2,
    hanViet: 'nhân',
    meaning: {
      en: "a person's legs, a walking person, child (secondary sense)",
      vi: 'chân người, người đi, trẻ con (nghĩa phụ)'
    },
    componentMeaning: {
      en: "Usually shows a person's legs (as in 元, 先, 兄, 光), people or movement, or serves as the supporting legs of the character.",
      vi: 'Thường chỉ chân người (như trong 元, 先, 兄, 光), con người hoặc sự vận động, hoặc làm phần chân đỡ cấu tạo chữ.'
    }
  },
  {
    number: 11,
    char: '入',
    strokes: 2,
    hanViet: 'nhập',
    meaning: {
      en: 'enter, go in, put in, take in, admit, blend in, soak in, hand in or offer',
      vi: 'vào, đi vào, đưa vào, nhận vào, thu nạp, hòa vào, thấm vào, nộp/dâng'
    },
    componentMeaning: {
      en: 'Shows movement inward, receiving, joining or soaking in, or serves as a building or sound element.',
      vi: 'Biểu thị chuyển động đi vào/hướng vào trong, sự tiếp nhận/gia nhập/thẩm thấu, hoặc làm thành tố cấu tạo/gợi âm.'
    }
  },
  {
    number: 12,
    char: '八',
    variants: ['丷'],
    strokes: 2,
    hanViet: 'bát',
    meaning: {
      en: 'eight, the number eight, split apart, divide evenly, spread to both sides',
      vi: 'tám, số tám, tách ra, chia đều, phân tán ra hai phía'
    },
    componentMeaning: {
      en: 'Usually suggests splitting, scattering or opening out to both sides, the number eight, or serves as a structural or sound element.',
      vi: 'Thường gợi ý chia tách, phân tán, mở rộng ra hai phía, số lượng tám, hoặc làm thành tố cấu trúc/gợi âm.'
    }
  },
  {
    number: 13,
    char: '冂',
    strokes: 2,
    hanViet: 'quynh',
    meaning: {
      en: 'borderland, remote or wild land, frame open at the bottom, outer boundary',
      vi: 'vùng biên giới, vùng đất xa/hoang dã, khung mở phía dưới, phạm vi bao ngoài'
    },
    componentMeaning: {
      en: 'Usually forms a frame over the top and both sides to hold what is inside, showing a range or an enclosed space.',
      vi: 'Thường tạo khung bao che phía trên và hai bên để chứa nội dung bên trong, chỉ phạm vi hoặc không gian bao bọc.'
    }
  },
  {
    number: 14,
    char: '冖',
    strokes: 2,
    hanViet: 'mịch',
    meaning: {
      en: 'cloth cover or roof, covering, spreading over from above',
      vi: 'khăn trùm/mái che, che phủ, bao trùm từ phía trên'
    },
    componentMeaning: {
      en: 'Usually shows covering or spreading over from above, or serves as the lid of the character.',
      vi: 'Thường biểu thị sự che phủ, trùm lên từ trên, hoặc đóng vai trò phần nắp đậy cấu tạo chữ.'
    }
  },
  {
    number: 15,
    char: '冫',
    strokes: 2,
    hanViet: 'băng',
    meaning: {
      en: 'ice, frozen water, cold, freezing, frost',
      vi: 'băng, nước đá, lạnh lẽo, đông cứng, giá rét'
    },
    componentMeaning: {
      en: 'Usually relates to ice, cold weather, feeling cold, or a frozen or dwindling state.',
      vi: 'Thường liên quan đến băng giá, thời tiết lạnh, cảm giác rét/lạnh hoặc trạng thái đông cứng/giảm sút.'
    }
  },
  {
    number: 16,
    char: '几',
    strokes: 2,
    hanViet: 'kỷ',
    meaning: {
      en: 'small table or stool, stand, legged frame',
      vi: 'cái bàn nhỏ/ghế đẩu, bệ đỡ, khung chân'
    },
    componentMeaning: {
      en: 'Usually relates to a stand or supporting frame, or serves as a frame shape in the character.',
      vi: 'Thường liên quan đến bệ/khung đỡ hoặc đóng vai trò khung hình trong cấu tạo chữ.'
    }
  },
  {
    number: 17,
    char: '凵',
    strokes: 2,
    hanViet: 'khảm',
    meaning: {
      en: 'pit or its opening, hollow, frame open at the top, open box or container',
      vi: 'hố trũng/miệng hố, chỗ lõm xuống, khung mở phía trên, cái hộp/thùng mở miệng'
    },
    componentMeaning: {
      en: 'Usually relates to a pit, a hollow or an open container, or serves as a building block.',
      vi: 'Thường liên quan đến hố/chỗ trũng/vật chứa mở miệng, hoặc là bộ phận cấu tạo chữ.'
    }
  },
  {
    number: 18,
    char: '刀',
    variants: ['刂'],
    strokes: 2,
    hanViet: 'đao',
    meaning: {
      en: 'knife, sword, blade, cutting, carving, dividing, sharpness',
      vi: 'con dao, cây đao, lưỡi dao, sự cắt/gọt/phân chia/sắc bén'
    },
    componentMeaning: {
      en: 'Usually relates to knives or sharp weapons, cutting, splitting, dividing, carving, or sharpness and decisiveness.',
      vi: 'Thường liên quan đến dao/vũ khí sắc, hành động cắt, xẻ, phân chia, gọt giũa hoặc tính sắc bén/quyết đoán.'
    }
  },
  {
    number: 19,
    char: '力',
    strokes: 2,
    hanViet: 'lực',
    meaning: {
      en: 'strength, power, ability, effort, force',
      vi: 'sức mạnh, sức lực, năng lực, nỗ lực, sự tác động'
    },
    componentMeaning: {
      en: 'Usually shows strength, effort, the ability to act, or a strong force.',
      vi: 'Thường biểu thị sức lực, sự cố gắng, khả năng hành động hoặc sự tác động mạnh.'
    }
  },
  {
    number: 20,
    char: '勹',
    strokes: 2,
    hanViet: 'bao',
    meaning: {
      en: 'wrap, embrace, bundle up, surround',
      vi: 'bao bọc, ôm lấy, gói lại, bao quanh'
    },
    componentMeaning: {
      en: 'Usually shows wrapping, bundling, embracing, or being held inside an outline.',
      vi: 'Thường biểu thị sự bao bọc, gói ghém, ôm lấy hoặc giới hạn bên trong một đường bao.'
    }
  },
  {
    number: 21,
    char: '匕',
    strokes: 2,
    hanViet: 'chủy',
    meaning: {
      en: 'spoon, small dagger, something with a curved point',
      vi: 'cái thìa/muỗng, dao găm nhỏ, vật có đầu mũi/cong'
    },
    componentMeaning: {
      en: 'Usually relates to small tools, change or transformation (as in 化), or serves as a structural element.',
      vi: 'Thường liên quan đến vật dụng nhỏ, sự biến đổi/chuyển hóa (như trong 化) hoặc làm thành tố cấu trúc.'
    }
  },
  {
    number: 22,
    char: '匚',
    strokes: 2,
    hanViet: 'phương',
    meaning: {
      en: 'box, chest or cabinet open on one side, square frame open to the right',
      vi: 'cái hộp/tráp/tủ đựng mở một phía, khung vuông mở bên phải'
    },
    componentMeaning: {
      en: 'Usually suggests a box, a container, or a frame that partly encloses.',
      vi: 'Thường gợi ý hộp đựng, vật chứa hoặc khung bao che một phần.'
    }
  },
  {
    number: 23,
    char: '匸',
    strokes: 2,
    hanViet: 'hễ',
    meaning: {
      en: 'hide, conceal, be out of sight, screening frame',
      vi: 'che giấu, ẩn náu, khuất lấp, khung che chắn'
    },
    componentMeaning: {
      en: 'Usually relates to hiding, concealment, or an enclosing frame.',
      vi: 'Thường liên quan đến sự che khuất, ẩn giấu hoặc khung bao bọc.'
    }
  },
  {
    number: 24,
    char: '十',
    strokes: 2,
    hanViet: 'thập',
    meaning: {
      en: 'ten, the number ten, complete or whole, crossing like a plus sign',
      vi: 'mười, số mười, đầy đủ/hoàn chỉnh, giao nhau hình chữ thập'
    },
    componentMeaning: {
      en: 'Shows the number ten, crossing or meeting, completeness, or serves as a structural or sound element.',
      vi: 'Biểu thị số mười, sự giao cắt/hội tụ, tính đầy đủ hoặc làm thành tố cấu trúc/gợi âm.'
    }
  },
  {
    number: 25,
    char: '卜',
    strokes: 2,
    hanViet: 'bốc',
    meaning: {
      en: 'divination, fortune-telling, prediction, cracks or signs on a turtle shell or bone used to divine',
      vi: 'xem bói, bói toán, dự đoán, vết rạn/dấu hiệu trên mai rùa/xương thú khi bói'
    },
    componentMeaning: {
      en: 'Usually relates to divination, foretelling, signs, or serves as a building or sound element.',
      vi: 'Thường liên quan đến bói toán, đoán định, dấu hiệu hoặc đóng vai trò thành tố cấu tạo/gợi âm.'
    }
  },
  {
    number: 26,
    char: '卩',
    strokes: 2,
    hanViet: 'tiết',
    meaning: {
      en: 'bamboo joint, bamboo tally used as a token or seal, joining, restraint',
      vi: 'đốt tre, thẻ tre làm tín vật/con dấu, sự khớp nối/tiết chế'
    },
    componentMeaning: {
      en: 'Usually shows a kneeling person (as in 印, 危, 卵), or relates to seals and authority, joints or links.',
      vi: 'Thường chỉ người quỳ (như trong 印, 危, 卵), hoặc liên quan đến ấn tín/quyền lực, đốt/khớp nối.'
    }
  },
  {
    number: 27,
    char: '厂',
    strokes: 2,
    hanViet: 'hán',
    meaning: {
      en: 'cliff, mountainside, overhang sheltering from above and on the left',
      vi: 'vách đá, sườn núi, mái đá che chắn từ trên và bên trái'
    },
    componentMeaning: {
      en: 'Usually refers to a cliff, a shelter under an overhanging rock, or something to do with a surface or base.',
      vi: 'Thường chỉ vách đá, chỗ trú dưới mái đá, hoặc tính chất liên quan đến bề mặt/nền tảng.'
    }
  },
  {
    number: 28,
    char: '厶',
    strokes: 2,
    hanViet: 'khư, tư',
    meaning: {
      en: 'private, personal, oneself',
      vi: 'riêng tư, cá nhân, tự mình'
    },
    componentMeaning: {
      en: 'Usually serves as a building block, or hints at sound or meaning in compounds.',
      vi: 'Thường đóng vai trò thành tố cấu tạo hoặc gợi âm/nghĩa trong các chữ ghép.'
    }
  },
  {
    number: 29,
    char: '又',
    strokes: 2,
    hanViet: 'hựu',
    meaning: {
      en: 'again, once more, moreover, right hand (original pictographic sense)',
      vi: 'lại, một lần nữa, thêm nữa, bàn tay phải (nghĩa gốc tượng hình)'
    },
    componentMeaning: {
      en: 'Usually relates to the hand and gripping, repeating or adding, or serves as a building or sound element.',
      vi: 'Thường liên quan đến bàn tay/thao tác cầm nắm, sự lặp lại/thêm vào, hoặc đóng vai trò thành tố cấu tạo/gợi âm.'
    }
  },
  {
    number: 30,
    char: '口',
    strokes: 3,
    hanViet: 'khẩu',
    meaning: {
      en: 'mouth, door or entrance, opening, speech, eating and drinking, population',
      vi: 'cái miệng, cửa/lối ra vào, lỗ hổng, lời nói, ăn uống, nhân khẩu'
    },
    componentMeaning: {
      en: 'Usually relates to the mouth and what it does (eat, drink, speak, cry out, breathe), a doorway or passage, or serves as a building or sound element.',
      vi: 'Thường liên quan đến miệng, hoạt động của miệng (ăn, uống, nói, kêu, thở), cửa/lối thông, hoặc làm thành tố cấu tạo/gợi âm.'
    }
  },
  {
    number: 31,
    char: '囗',
    strokes: 3,
    hanViet: 'vi',
    meaning: {
      en: 'surround, enclose on all four sides, border, closed circle',
      vi: 'vây quanh, bao bọc kín bốn phía, biên giới, vòng tròn khép kín'
    },
    componentMeaning: {
      en: 'Shows surrounding, closing in, boundaries, territory, or an enclosed area.',
      vi: 'Biểu thị sự bao quanh, vây kín, ranh giới, lãnh thổ, khu vực khép kín.'
    }
  },
  {
    number: 32,
    char: '土',
    strokes: 3,
    hanViet: 'thổ',
    meaning: {
      en: 'earth, land, ground, soil, place, homeland',
      vi: 'đất, đất đai, mặt đất, thổ nhưỡng, địa điểm, quê hương'
    },
    componentMeaning: {
      en: 'Usually relates to land, terrain, buildings, places, or foundations.',
      vi: 'Thường liên quan đến đất đai, địa hình, công trình xây dựng, nơi chốn, nền tảng.'
    }
  },
  {
    number: 33,
    char: '士',
    strokes: 3,
    hanViet: 'sĩ',
    meaning: {
      en: 'scholar, student, person of learning and virtue, warrior, grown man',
      vi: 'kẻ sĩ, học trò, người có học thức/tài đức, chiến binh, đàn ông trưởng thành'
    },
    componentMeaning: {
      en: 'Usually relates to the scholar or warrior class, men, good character, or serves as a building block.',
      vi: 'Thường liên quan đến tầng lớp trí thức/võ sĩ, nam giới, phẩm chất hoặc làm thành tố cấu tạo chữ.'
    }
  },
  {
    number: 34,
    char: '夂',
    strokes: 3,
    hanViet: 'truy',
    meaning: {
      en: 'walk slowly, follow behind, arrive late',
      vi: 'đi chậm, bước theo sau, đến sau'
    },
    componentMeaning: {
      en: 'Usually suggests footsteps or slow movement, or serves as a building block.',
      vi: 'Thường gợi ý bước chân, sự di chuyển chậm rãi hoặc làm thành tố cấu tạo chữ.'
    }
  },
  {
    number: 35,
    char: '夊',
    strokes: 3,
    hanViet: 'tuy',
    meaning: {
      en: 'walk slowly, trudge, drawn-out steps',
      vi: 'đi chậm rãi, lê bước, bước đi kéo dài'
    },
    componentMeaning: {
      en: 'Usually relates to footsteps or walking, or serves as the legs of the character.',
      vi: 'Thường liên quan đến bước chân, sự đi lại hoặc đóng vai trò phần chân cấu tạo chữ.'
    }
  },
  {
    number: 36,
    char: '夕',
    strokes: 3,
    hanViet: 'tịch',
    meaning: {
      en: 'evening, dusk, night, crescent moon early in the night',
      vi: 'chiều tối, hoàng hôn, ban đêm, trăng khuyết đầu tối'
    },
    componentMeaning: {
      en: 'Usually relates to evening, night, moonlight, the end of the day, or serves as a building block.',
      vi: 'Thường liên quan đến buổi tối, ban đêm, ánh trăng, thời gian cuối ngày hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 37,
    char: '大',
    strokes: 3,
    hanViet: 'đại',
    meaning: {
      en: 'big, wide, great, grown-up, a person with arms and legs spread',
      vi: 'to lớn, rộng lớn, vĩ đại, trưởng thành, người dang tay chân'
    },
    componentMeaning: {
      en: 'Shows bigness, openness, a high degree, a person with arms spread, or serves as a building block.',
      vi: 'Biểu thị sự to lớn, rộng mở, mức độ cao, hình dáng con người dang tay, hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 38,
    char: '女',
    strokes: 3,
    hanViet: 'nữ',
    meaning: { en: 'woman, girl, female, gentleness', vi: 'phụ nữ, con gái, giới nữ, mềm mại' },
    componentMeaning: {
      en: 'Usually relates to women, family and marriage ties, clans, gentleness, or hints at sound.',
      vi: 'Thường liên quan đến phụ nữ, quan hệ gia đình/hôn nhân, họ tộc, tính chất mềm mại hoặc gợi âm.'
    }
  },
  {
    number: 39,
    char: '子',
    strokes: 3,
    hanViet: 'tử',
    meaning: {
      en: 'child, kid, offspring, seed, master or sage',
      vi: 'con, trẻ con, con cái, hạt giống, thầy/bậc hiền triết'
    },
    componentMeaning: {
      en: 'Usually relates to children, descendants, growth or seeds, or serves as a building or sound element.',
      vi: 'Thường liên quan đến trẻ em, con cháu, sự sinh sôi/hạt giống, hoặc làm thành tố cấu tạo/gợi âm.'
    }
  },
  {
    number: 40,
    char: '宀',
    strokes: 3,
    hanViet: 'miên',
    meaning: { en: 'roof, house, shelter inside', vi: 'mái nhà, ngôi nhà, sự che chở bên trong' },
    componentMeaning: {
      en: 'Usually relates to houses, dwellings, indoor space, shelter, or peace.',
      vi: 'Thường liên quan đến nhà cửa, nơi ở, không gian trong nhà, sự che chở, bình yên.'
    }
  },
  {
    number: 41,
    char: '寸',
    strokes: 3,
    hanViet: 'thốn',
    meaning: {
      en: 'sun (an old unit of length), hand or wrist (where the pulse is taken), rule, a little',
      vi: 'tấc (đơn vị đo độ dài), bàn tay/cổ tay (bắt mạch), phép tắc, một chút'
    },
    componentMeaning: {
      en: 'Usually relates to the hand and handwork, measuring, rules and laws, or serves as a building or sound element.',
      vi: 'Thường liên quan đến bàn tay/thao tác tay, đo lường, quy tắc/pháp độ, hoặc làm thành tố cấu tạo/gợi âm.'
    }
  },
  {
    number: 42,
    char: '小',
    variants: ['⺌'],
    strokes: 3,
    hanViet: 'tiểu',
    meaning: {
      en: 'small, little, few, young child, small detail',
      vi: 'nhỏ, bé, ít, trẻ nhỏ, chi tiết nhỏ'
    },
    componentMeaning: {
      en: 'Shows small size, a small amount, delicacy, or serves as a building block.',
      vi: 'Biểu thị kích thước nhỏ, số lượng ít, sự tinh tế hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 43,
    char: '尢',
    strokes: 3,
    hanViet: 'uông',
    meaning: { en: 'lame person, weak, crooked', vi: 'người thọt chân, yếu ớt, cong vẹo' },
    componentMeaning: {
      en: 'Usually relates to disability or being off balance, or serves as a building block.',
      vi: 'Thường liên quan đến khuyết tật/sự lệch lạc hoặc đóng vai trò thành tố cấu tạo chữ.'
    }
  },
  {
    number: 44,
    char: '尸',
    strokes: 3,
    hanViet: 'thi',
    meaning: {
      en: 'corpse, dead body, a person sitting or lying, roof or dwelling',
      vi: 'xác chết, thi thể, người ngồi/nằm, mái che/nơi ở'
    },
    componentMeaning: {
      en: 'Usually relates to the body and its posture, houses or roofs, or serves as a building block.',
      vi: 'Thường liên quan đến thân thể/tư thế con người, nhà cửa/mái che, hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 45,
    char: '屮',
    strokes: 3,
    hanViet: 'triệt',
    meaning: { en: 'new sprout, young grass shooting up', vi: 'mầm non mới nhú, cỏ non đâm chồi' },
    componentMeaning: {
      en: 'Suggests sprouting, young plants, or serves as an old structural element.',
      vi: 'Gợi ý sự nảy mầm, thực vật non hoặc đóng vai trò nét cấu trúc cổ.'
    }
  },
  {
    number: 46,
    char: '山',
    strokes: 3,
    hanViet: 'sơn',
    meaning: { en: 'mountain, peak, hills, mountain area', vi: 'núi, ngọn núi, đồi núi, vùng núi' },
    componentMeaning: {
      en: 'Usually relates to mountains, high ground, rocks, islands, or steadiness.',
      vi: 'Thường liên quan đến núi non, địa hình cao, đá, đảo, sự vững chãi.'
    }
  },
  {
    number: 47,
    char: '巛',
    variants: ['川'],
    strokes: 3,
    hanViet: 'xuyên',
    meaning: {
      en: 'rivers and streams, flowing water, brook',
      vi: 'sông ngòi, dòng nước chảy, suối'
    },
    componentMeaning: {
      en: 'Usually relates to rivers and streams, currents, water, or serves as a building or sound element.',
      vi: 'Thường liên quan đến sông suối, dòng chảy, nước hoặc làm thành tố cấu tạo/gợi âm.'
    }
  },
  {
    number: 48,
    char: '工',
    strokes: 3,
    hanViet: 'công',
    meaning: {
      en: "craftsman, work, technique, carpenter's square",
      vi: 'thợ thủ công, công việc, kỹ thuật, dụng cụ vuông góc'
    },
    componentMeaning: {
      en: 'Usually relates to labor, making things, skill, tools, or hints at the sound kou.',
      vi: 'Thường liên quan đến lao động, chế tác, kỹ năng, công cụ hoặc làm thành tố gợi âm (công/khống).'
    }
  },
  {
    number: 49,
    char: '己',
    strokes: 3,
    hanViet: 'kỷ',
    meaning: {
      en: 'self, oneself, sixth heavenly stem (Ji), coiled or folded cord',
      vi: 'bản thân, chính mình, thiên can thứ sáu (Kỷ), sợi dây cuốn/gấp'
    },
    componentMeaning: {
      en: 'Usually relates to the self, remembering or writing down, or serves as a sound element.',
      vi: 'Thường liên quan đến bản thân, sự ghi nhớ/ghi chép, hoặc đóng vai trò thành tố gợi âm.'
    }
  },
  {
    number: 50,
    char: '巾',
    strokes: 3,
    hanViet: 'cân',
    meaning: {
      en: 'towel, piece of cloth, silk, curtain or screen',
      vi: 'cái khăn, mảnh vải, lụa là, rèm/trướng'
    },
    componentMeaning: {
      en: 'Usually relates to cloth, towels, clothing, flags, curtains, or textiles.',
      vi: 'Thường liên quan đến vải vóc, khăn, quần áo, cờ, rèm, đồ dệt may.'
    }
  },
  {
    number: 51,
    char: '干',
    strokes: 3,
    hanViet: 'can',
    meaning: {
      en: 'shield, interfere, offend, dry, heavenly stem',
      vi: 'cái khiên/mộc đỡ, can thiệp, phạm vào, khô ráo, thiên can'
    },
    componentMeaning: {
      en: 'Usually relates to defensive weapons, getting involved, drying up, or serves as a sound element.',
      vi: 'Thường liên quan đến vũ khí phòng vệ, sự can dự, sự khô/cạn, hoặc làm thành tố gợi âm.'
    }
  },
  {
    number: 52,
    char: '幺',
    strokes: 3,
    hanViet: 'yêu',
    meaning: {
      en: 'tiny, youngest, fine thread, immature',
      vi: 'nhỏ bé, út, sợi tơ mảnh, non nớt'
    },
    componentMeaning: {
      en: 'Usually shows smallness, fragility, a fine thread, or serves as a building block.',
      vi: 'Thường biểu thị sự nhỏ bé, mỏng manh, sợi tơ nhỏ hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 53,
    char: '广',
    strokes: 3,
    hanViet: 'nghiễm',
    meaning: { en: 'wide roof, porch, large building', vi: 'mái nhà rộng, hiên nhà, tòa nhà lớn' },
    componentMeaning: {
      en: 'Usually relates to houses, buildings, shops, mansions, or roofed spaces.',
      vi: 'Thường liên quan đến nhà cửa, công trình kiến trúc, cửa hàng, phủ đệ, không gian có mái che.'
    }
  },
  {
    number: 54,
    char: '廴',
    strokes: 3,
    hanViet: 'dẫn',
    meaning: { en: 'long stride, stretch out, move far', vi: 'bước dài, kéo dài, di chuyển xa' },
    componentMeaning: {
      en: 'Usually relates to stretching, long strides, or building and carrying out.',
      vi: 'Thường liên quan đến sự kéo dài, bước đi dài, xây dựng/triển khai.'
    }
  },
  {
    number: 55,
    char: '廾',
    strokes: 3,
    hanViet: 'củng',
    meaning: {
      en: 'two hands joined, offer up with both hands',
      vi: 'chắp hai tay, dâng lên bằng hai tay'
    },
    componentMeaning: {
      en: 'Usually shows lifting, offering or holding with both hands, or serves as the legs of the character.',
      vi: 'Thường biểu thị động tác dùng hai tay nâng/dâng/giữ, hoặc làm chân cấu tạo chữ.'
    }
  },
  {
    number: 56,
    char: '弋',
    strokes: 3,
    hanViet: 'dặc',
    meaning: {
      en: 'arrow with a cord tied to it, wooden stake, rule',
      vi: 'bắn tên có buộc dây, cái cọc gỗ, phép tắc'
    },
    componentMeaning: {
      en: 'Usually relates to arrows and hunting, standards and patterns, or serves as a building block.',
      vi: 'Thường liên quan đến mũi tên/săn bắn, quy chuẩn/kiểu mẫu hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 57,
    char: '弓',
    strokes: 3,
    hanViet: 'cung',
    meaning: {
      en: 'bow (for arrows), arc shape, bending',
      vi: 'cây cung (bắn tên), hình vòng cung, uốn cong'
    },
    componentMeaning: {
      en: 'Usually relates to bows and arrows, shooting, tension and stretching, or curved shapes.',
      vi: 'Thường liên quan đến cung tên, bắn tên, lực căng/giãn, hình cong.'
    }
  },
  {
    number: 58,
    char: '彐',
    strokes: 3,
    hanViet: 'kệ',
    meaning: { en: "pig's or hedgehog's head, gripping hand", vi: 'đầu con lợn/nhím, bàn tay nắm' },
    componentMeaning: {
      en: 'Usually serves as an old building block (related to an animal head or a hand).',
      vi: 'Thường đóng vai trò thành tố cấu tạo chữ cổ (liên quan đến đầu thú hoặc bàn tay).'
    }
  },
  {
    number: 59,
    char: '彡',
    strokes: 3,
    hanViet: 'sam',
    meaning: {
      en: 'long hair, hair, decorative pattern, rays of light or streaks of color',
      vi: 'lông dài, tóc, hoa văn trang trí, tia sáng/vệt màu'
    },
    componentMeaning: {
      en: 'Usually relates to shapes, patterns, decorative colors, hair, or light and shadow.',
      vi: 'Thường liên quan đến hình dáng, hoa văn, màu sắc trang trí, tóc/lông hoặc ánh sáng/bóng.'
    }
  },
  {
    number: 60,
    char: '彳',
    strokes: 3,
    hanViet: 'xích',
    meaning: { en: 'left step, short step, path', vi: 'bước chân trái, bước đi ngắn, đường đi' },
    componentMeaning: {
      en: 'Usually relates to going about, moving, roads, or waiting and following.',
      vi: 'Thường liên quan đến việc đi lại, hành động di chuyển, đường sá, sự chờ đợi/theo sau.'
    }
  },
  {
    number: 61,
    char: '心',
    variants: ['忄', '㣺'],
    strokes: 4,
    hanViet: 'tâm',
    meaning: {
      en: 'heart, feelings, mind, spirit, center',
      vi: 'trái tim, tấm lòng, tâm trí, tinh thần, trung tâm'
    },
    componentMeaning: {
      en: 'Usually relates to feelings, emotions, thoughts, the mind, character, or will.',
      vi: 'Thường liên quan đến tình cảm, cảm xúc, suy nghĩ, tâm lý, tính cách, ý chí.'
    }
  },
  {
    number: 62,
    char: '戈',
    strokes: 4,
    hanViet: 'qua',
    meaning: {
      en: 'halberd (an old weapon with a side blade), war, arms',
      vi: 'cây qua (vũ khí cổ có lưỡi ngang), chiến tranh, binh đao'
    },
    componentMeaning: {
      en: 'Usually relates to weapons, fighting, defense, or serves as a building or sound element.',
      vi: 'Thường liên quan đến vũ khí, chiến đấu, phòng vệ, hoặc làm thành tố cấu tạo/gợi âm.'
    }
  },
  {
    number: 63,
    char: '戸',
    variants: ['戶'],
    strokes: 4,
    hanViet: 'hộ',
    meaning: {
      en: 'single-leaf door, house door, household',
      vi: 'cánh cửa một cánh, cửa nhà, hộ gia đình'
    },
    componentMeaning: {
      en: 'Usually relates to doorways, houses, rooms, or households.',
      vi: 'Thường liên quan đến cửa ra vào, nhà cửa, phòng ốc, hộ gia đình.'
    }
  },
  {
    number: 64,
    char: '手',
    variants: ['扌'],
    strokes: 4,
    hanViet: 'thủ',
    meaning: {
      en: 'hand, arm, a person of a trade, handling',
      vi: 'bàn tay, cánh tay, người làm nghề, thao tác'
    },
    componentMeaning: {
      en: 'Usually relates to things the hand does (hold, grasp, hit, push, throw, keep, open...).',
      vi: 'Thường liên quan đến các hành động của bàn tay (cầm, nắm, đánh, đẩy, ném, giữ, mở...).'
    }
  },
  {
    number: 65,
    char: '支',
    strokes: 4,
    hanViet: 'chi',
    meaning: {
      en: 'branch, twig, branch office, prop up, pay out',
      vi: 'cành cây, nhánh, chi nhánh, chống đỡ, chi trả'
    },
    componentMeaning: {
      en: 'Usually relates to branches, dividing, propping up, or hints at the sounds shi or gi.',
      vi: 'Thường liên quan đến cành nhánh, sự phân chia, chống đỡ hoặc làm thành tố gợi âm (chi/kỹ).'
    }
  },
  {
    number: 66,
    char: '攴',
    variants: ['攵'],
    strokes: 4,
    hanViet: 'phộc',
    meaning: {
      en: 'tap lightly, knock, a hand holding a rod to urge on',
      vi: 'đánh khẽ, gõ nhẹ, tay cầm roi/gậy thúc giục'
    },
    componentMeaning: {
      en: 'Usually shows acting on something, fixing, governing, teaching, or striking.',
      vi: 'Thường biểu thị hành động tác động, sửa chữa, cai quản, dạy dỗ, đánh/gõ.'
    }
  },
  {
    number: 67,
    char: '文',
    strokes: 4,
    hanViet: 'văn',
    meaning: {
      en: 'writing, script, pattern, culture, beauty',
      vi: 'văn chương, chữ viết, hoa văn, văn hóa, vẻ đẹp'
    },
    componentMeaning: {
      en: 'Usually relates to writing, patterns, learning, culture, or serves as a building block.',
      vi: 'Thường liên quan đến chữ viết, hoa văn, học vấn, văn hóa hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 68,
    char: '斗',
    strokes: 4,
    hanViet: 'đẩu',
    meaning: {
      en: 'dipper (a measuring vessel), the Big Dipper',
      vi: 'cái đấu (dụng cụ đong lường), chòm sao Bắc Đẩu'
    },
    componentMeaning: {
      en: 'Usually relates to measuring, dividing, containers, or serves as a building block.',
      vi: 'Thường liên quan đến việc đong đo, phân chia, vật chứa hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 69,
    char: '斤',
    strokes: 4,
    hanViet: 'cân',
    meaning: {
      en: 'axe, a unit of weight (kin, about 600 g)',
      vi: 'cái rìu, đơn vị cân nặng (cân/600g)'
    },
    componentMeaning: {
      en: 'Usually relates to axes, chopping, cutting or breaking off, or serves as a sound element.',
      vi: 'Thường liên quan đến rìu/búa, hành động chặt/cắt/đứt, hoặc làm thành tố gợi âm.'
    }
  },
  {
    number: 70,
    char: '方',
    strokes: 4,
    hanViet: 'phương',
    meaning: {
      en: 'direction, square, method, side',
      vi: 'phương hướng, hình vuông, phương pháp, phía/bên'
    },
    componentMeaning: {
      en: 'Usually relates to directions, flags, areas, ways of doing things, or serves as a sound element.',
      vi: 'Thường liên quan đến phương hướng, cờ xí, khu vực, cách thức hoặc làm thành tố gợi âm.'
    }
  },
  {
    number: 71,
    char: '无',
    variants: ['旡'],
    strokes: 4,
    hanViet: 'vô',
    meaning: {
      en: 'not, nothing, choking (old sense)',
      vi: 'không, không có, nghẹn hơi (nghĩa cổ)'
    },
    componentMeaning: {
      en: 'Usually shows negation or absence, or serves as a building block.',
      vi: 'Thường biểu thị sự phủ định/không có hoặc đóng vai trò thành tố cấu tạo chữ.'
    }
  },
  {
    number: 72,
    char: '日',
    strokes: 4,
    hanViet: 'nhật',
    meaning: {
      en: 'sun, daytime, day, sunlight, time',
      vi: 'mặt trời, ban ngày, ngày, ánh nắng, thời gian'
    },
    componentMeaning: {
      en: 'Usually relates to the sun, light, weather, dates, or time.',
      vi: 'Thường liên quan đến mặt trời, ánh sáng, thời tiết, ngày tháng, thời gian.'
    }
  },
  {
    number: 73,
    char: '曰',
    strokes: 4,
    hanViet: 'viết',
    meaning: { en: 'say, be called', vi: 'nói rằng, gọi là' },
    componentMeaning: {
      en: 'Usually relates to speech and saying, or serves as a building block.',
      vi: 'Thường liên quan đến lời nói, phát biểu hoặc đóng vai trò thành tố cấu tạo chữ.'
    }
  },
  {
    number: 74,
    char: '月',
    strokes: 4,
    hanViet: 'nguyệt',
    meaning: {
      en: 'moon, month, moonlight',
      vi: 'mặt trăng, tháng, ánh trăng'
    },
    componentMeaning: {
      en: 'Usually relates to the moon, months, time, light at night. Many characters with 月 on the left or bottom (⺼, as in 肝, 腕, 胃) actually use a form of 肉 (meat) and relate to body parts.',
      vi: 'Thường liên quan đến mặt trăng, tháng, thời gian, ánh sáng đêm. Nhiều chữ có 月 bên trái hoặc ở dưới (⺼, như 肝, 腕, 胃) thực chất là biến thể của bộ Nhục 肉 và chỉ bộ phận cơ thể.'
    }
  },
  {
    number: 75,
    char: '木',
    strokes: 4,
    hanViet: 'mộc',
    meaning: { en: 'tree, wood, timber, wooden things', vi: 'cây, gỗ, chất liệu gỗ, đồ gỗ' },
    componentMeaning: {
      en: 'Usually relates to trees, forests, wood, wooden objects, or plants.',
      vi: 'Thường liên quan đến cây cối, rừng, gỗ, đồ vật làm bằng gỗ, thực vật.'
    }
  },
  {
    number: 76,
    char: '欠',
    strokes: 4,
    hanViet: 'khiếm',
    meaning: {
      en: 'lack, yawn, open mouth to breathe or sing',
      vi: 'thiếu thốn, ngáp, há miệng thở/hát'
    },
    componentMeaning: {
      en: 'Usually relates to the mouth and breath (yawning, drinking, singing, blowing) or lacking something.',
      vi: 'Thường liên quan đến hoạt động của miệng/hơi thở (ngáp, uống, hát, thổi) hoặc sự thiếu hụt.'
    }
  },
  {
    number: 77,
    char: '止',
    strokes: 4,
    hanViet: 'chỉ',
    meaning: {
      en: 'stop, halt, foot (original pictographic sense)',
      vi: 'dừng lại, ngừng, bàn chân (nghĩa gốc tượng hình)'
    },
    componentMeaning: {
      en: 'Usually relates to the foot, walking, stopping, or preventing.',
      vi: 'Thường liên quan đến bàn chân, sự bước đi, dừng lại, ngăn chặn.'
    }
  },
  {
    number: 78,
    char: '歹',
    strokes: 4,
    hanViet: 'đãi, ngạt',
    meaning: { en: 'evil, harm, broken bones, death', vi: 'xấu xa, tàn hại, xương tàn, cái chết' },
    componentMeaning: {
      en: 'Usually relates to death, destruction, casualties, or bad things.',
      vi: 'Thường liên quan đến cái chết, sự hủy hoại, thương vong, điều xấu.'
    }
  },
  {
    number: 79,
    char: '殳',
    strokes: 4,
    hanViet: 'thù',
    meaning: {
      en: 'long bamboo or wooden weapon, beating, a hand wielding a stick',
      vi: 'binh khí dài bằng tre/gỗ, đánh đập, thao tác bằng tay cầm gậy'
    },
    componentMeaning: {
      en: 'Usually relates to hitting, breaking, killing, forceful action, or serves as a building block.',
      vi: 'Thường liên quan đến hành động đánh, phá, giết, thao tác mạnh hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 80,
    char: '毋',
    strokes: 4,
    hanViet: 'vô',
    meaning: { en: 'do not, must not, not allowed', vi: 'chớ, đừng, không được' },
    componentMeaning: {
      en: 'Usually shows forbidding or negation. In common Japanese kanji it takes the form 母 (mother) or hints at sound, as in 毎, 海, 梅.',
      vi: 'Thường biểu thị sự cấm đoán/phủ định. Trong các kanji hay gặp, bộ này mang dạng 母 (mẹ) hoặc gợi âm, như trong 毎, 海, 梅.'
    }
  },
  {
    number: 81,
    char: '比',
    strokes: 4,
    hanViet: 'tỷ',
    meaning: {
      en: 'compare, rank equal, side by side, follow closely',
      vi: 'so sánh, sánh ngang, kề cận, theo sát'
    },
    componentMeaning: {
      en: 'Usually relates to comparing, contrasting, lining up close together, or serves as a sound element.',
      vi: 'Thường liên quan đến sự so sánh, đối chiếu, xếp hàng sát nhau hoặc làm thành tố gợi âm.'
    }
  },
  {
    number: 82,
    char: '毛',
    strokes: 4,
    hanViet: 'mao',
    meaning: { en: 'fur, hair, animal hair, wool', vi: 'lông, tóc, lông thú, len dạ' },
    componentMeaning: {
      en: 'Usually relates to fur, hair, or things woven from hair or wool.',
      vi: 'Thường liên quan đến lông, tóc, đồ dệt từ lông/len.'
    }
  },
  {
    number: 83,
    char: '氏',
    strokes: 4,
    hanViet: 'thị',
    meaning: {
      en: 'family name, clan, tribe, polite title',
      vi: 'họ, dòng họ, thị tộc, danh xưng tôn kính'
    },
    componentMeaning: {
      en: 'Usually relates to family lines and clans, or serves as a sound element.',
      vi: 'Thường liên quan đến dòng họ, gia tộc hoặc đóng vai trò thành tố gợi âm (thị/chi/đê).'
    }
  },
  {
    number: 84,
    char: '气',
    strokes: 4,
    hanViet: 'khí',
    meaning: { en: 'vapor, air, spirit, steam', vi: 'hơi, không khí, khí chất, hơi nước' },
    componentMeaning: {
      en: 'Usually relates to air, steam, weather, or spirit and energy.',
      vi: 'Thường liên quan đến không khí, hơi nước, thời tiết, tinh thần/khí lực.'
    }
  },
  {
    number: 85,
    char: '水',
    variants: ['氵', '氺'],
    strokes: 4,
    hanViet: 'thủy',
    meaning: {
      en: 'water, stream, rivers and seas, liquid',
      vi: 'nước, dòng nước, sông biển, chất lỏng'
    },
    componentMeaning: {
      en: 'Usually relates to water, rivers and seas, ponds and lakes, rain, liquids, or things done with water (washing, swimming, flowing, sinking...).',
      vi: 'Thường liên quan đến nước, sông biển, ao hồ, mưa, chất lỏng, các hoạt động với nước (rửa, bơi, chảy, chìm...).'
    }
  },
  {
    number: 86,
    char: '火',
    variants: ['灬'],
    strokes: 4,
    hanViet: 'hỏa',
    meaning: {
      en: 'fire, flame, hot light, burning, hot temper',
      vi: 'lửa, ngọn lửa, ánh sáng nóng, sự cháy, nóng nảy'
    },
    componentMeaning: {
      en: 'Usually relates to fire, heat, cooking, burning, glaring light, or a hot temper.',
      vi: 'Thường liên quan đến lửa, nhiệt độ cao, nấu nướng, đốt cháy, ánh sáng chói, sự nóng nảy.'
    }
  },
  {
    number: 87,
    char: '爪',
    variants: ['爫'],
    strokes: 4,
    hanViet: 'trảo',
    meaning: { en: 'claw, talon, hand facing down', vi: 'móng vuốt, vuốt thú, bàn tay úp xuống' },
    componentMeaning: {
      en: 'Usually shows a hand reaching down to pick, grasp or hold, or a claw.',
      vi: 'Thường biểu thị bàn tay từ trên đưa xuống để hái, nắm, giữ hoặc móng vuốt.'
    }
  },
  {
    number: 88,
    char: '父',
    strokes: 4,
    hanViet: 'phụ',
    meaning: { en: 'father, dad, older man', vi: 'cha, bố, người đàn ông lớn tuổi' },
    componentMeaning: {
      en: 'Usually relates to fathers or male elders.',
      vi: 'Thường liên quan đến người cha, bậc trưởng bối nam giới.'
    }
  },
  {
    number: 89,
    char: '爻',
    strokes: 4,
    hanViet: 'hào',
    meaning: {
      en: 'yao (the lines of an I Ching hexagram), crisscross, intersect',
      vi: 'hào (vạch trong quẻ Kinh Dịch), đan chéo, giao nhau'
    },
    componentMeaning: {
      en: 'Usually suggests interweaving, crossing, clarity, or serves as a building block.',
      vi: 'Thường gợi ý sự đan xen, giao thoa, rõ ràng hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 90,
    char: '爿',
    variants: ['丬'],
    strokes: 4,
    hanViet: 'tường',
    meaning: {
      en: 'wooden board, split piece of wood, bed',
      vi: 'tấm ván gỗ, mảnh gỗ xẻ, cái giường'
    },
    componentMeaning: {
      en: 'Usually relates to split wood, beds and furniture, or serves as a sound or structural element.',
      vi: 'Thường liên quan đến gỗ xẻ, giường/đồ nội thất hoặc đóng vai trò thành tố gợi âm/cấu trúc.'
    }
  },
  {
    number: 91,
    char: '片',
    strokes: 4,
    hanViet: 'phiến',
    meaning: {
      en: 'piece, slab, thin sheet (of wood, paper, stone), one side',
      vi: 'mảnh, tấm, miếng mỏng (gỗ, giấy, đá), một phía'
    },
    componentMeaning: {
      en: 'Usually relates to thin flat things, boards, cards, or a part or piece.',
      vi: 'Thường liên quan đến vật mỏng dẹt, tấm ván, thẻ, một phần/một mảnh.'
    }
  },
  {
    number: 92,
    char: '牙',
    strokes: 4,
    hanViet: 'nha',
    meaning: { en: 'fang, molar, ivory', vi: 'răng nanh, răng hàm, ngà voi' },
    componentMeaning: {
      en: 'Usually relates to teeth or tusks, or serves as a sound element.',
      vi: 'Thường liên quan đến răng/ngà hoặc đóng vai trò thành tố gợi âm (nha/ngã).'
    }
  },
  {
    number: 93,
    char: '牛',
    variants: ['牜'],
    strokes: 4,
    hanViet: 'ngưu',
    meaning: { en: 'cow, ox, large cattle', vi: 'con trâu, con bò, gia súc lớn' },
    componentMeaning: {
      en: 'Usually relates to cattle, livestock, domestic animals, goods, or sacrifice.',
      vi: 'Thường liên quan đến trâu bò, chăn nuôi, vật nuôi, vật phẩm hoặc sự hy sinh.'
    }
  },
  {
    number: 94,
    char: '犬',
    variants: ['犭'],
    strokes: 4,
    hanViet: 'khuyển',
    meaning: { en: 'dog', vi: 'con chó' },
    componentMeaning: {
      en: 'Usually relates to dogs, wild beasts, hunting, or a wild or narrow-minded nature.',
      vi: 'Thường liên quan đến loài chó, thú hoang, săn bắn, hoặc tính chất hoang dã/hẹp hòi.'
    }
  },
  {
    number: 95,
    char: '玄',
    strokes: 5,
    hanViet: 'huyền',
    meaning: {
      en: 'deep black, profound, mysterious, subtle',
      vi: 'màu đen huyền, sâu xa, huyền bí, thâm thúy'
    },
    componentMeaning: {
      en: 'Usually suggests depth, mystery, dark color, or serves as a building block.',
      vi: 'Thường gợi ý sự sâu thẳm, huyền bí, màu tối hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 96,
    char: '玉',
    variants: ['王'],
    strokes: 5,
    hanViet: 'ngọc',
    meaning: { en: 'gem, jade, treasure, beauty', vi: 'đá quý, ngọc bích, vật báu, đẹp đẽ' },
    componentMeaning: {
      en: 'Usually relates to jade, gems, jewelry, treasures, or noble beauty. 王 on the left (as in 球, 理, 現) means jade, not king.',
      vi: 'Thường liên quan đến ngọc, đá quý, trang sức, vật báu, vẻ đẹp cao quý. 王 đứng bên trái chữ (như 球, 理, 現) nghĩa là ngọc, không phải vua.'
    }
  },
  {
    number: 97,
    char: '瓜',
    strokes: 5,
    hanViet: 'qua',
    meaning: {
      en: 'melon, climbing plants with fruit (melons, gourds)',
      vi: 'quả dưa, các loài dây leo có quả (dưa, bí)'
    },
    componentMeaning: {
      en: 'Usually relates to melons and gourds, or serves as a sound element.',
      vi: 'Thường liên quan đến các loại dưa/bầu bí hoặc làm thành tố gợi âm (qua/cô/hồ).'
    }
  },
  {
    number: 98,
    char: '瓦',
    strokes: 5,
    hanViet: 'ngõa',
    meaning: { en: 'roof tile, fired pottery', vi: 'viên ngói, đồ gốm nung' },
    componentMeaning: {
      en: 'Usually relates to roof tiles, earthenware, or pottery.',
      vi: 'Thường liên quan đến ngói lợp, đồ sành sứ, gốm.'
    }
  },
  {
    number: 99,
    char: '甘',
    strokes: 5,
    hanViet: 'cam',
    meaning: {
      en: 'sweet, sweetness, tasty, content or willing',
      vi: 'ngọt, vị ngọt, ngon lành, cam tâm/bằng lòng'
    },
    componentMeaning: {
      en: 'Usually relates to sweetness, satisfaction, or serves as a sound element.',
      vi: 'Thường liên quan đến vị ngọt, sự hài lòng hoặc làm thành tố gợi âm.'
    }
  },
  {
    number: 100,
    char: '生',
    strokes: 5,
    hanViet: 'sinh',
    meaning: {
      en: 'live, be born, grow, fresh or raw, student, life',
      vi: 'sống, sinh ra, nảy nở, tươi sống, học sinh, cuộc đời'
    },
    componentMeaning: {
      en: 'Usually relates to life, growth, birth, nature, or serves as a sound element.',
      vi: 'Thường liên quan đến sự sống, sinh trưởng, sinh sản, tự nhiên hoặc làm thành tố gợi âm (sinh/tính/tinh).'
    }
  },
  {
    number: 101,
    char: '用',
    strokes: 5,
    hanViet: 'dụng',
    meaning: {
      en: 'use, employ, usefulness, task to be done',
      vi: 'dùng, sử dụng, công dụng, việc cần làm'
    },
    componentMeaning: {
      en: 'Usually shows use or function, or serves as a building or sound element.',
      vi: 'Thường biểu thị sự sử dụng, tác dụng hoặc đóng vai trò thành tố cấu tạo/gợi âm.'
    }
  },
  {
    number: 102,
    char: '田',
    strokes: 5,
    hanViet: 'điền',
    meaning: { en: 'rice field, field, farmland', vi: 'ruộng, cánh đồng, đất canh tác' },
    componentMeaning: {
      en: 'Usually relates to fields, farming, areas, boundaries, or drawings.',
      vi: 'Thường liên quan đến ruộng đất, nông nghiệp, khu vực, ranh giới, bản vẽ.'
    }
  },
  {
    number: 103,
    char: '疋',
    variants: ['⺪'],
    strokes: 5,
    hanViet: 'thất, sơ',
    meaning: {
      en: 'bolt of cloth (a unit for cloth), leg or foot (old sense)',
      vi: 'tấm vải (đơn vị đo vải), chân (nghĩa cổ)'
    },
    componentMeaning: {
      en: 'Usually relates to legs and movement, cloth, or serves as a building block.',
      vi: 'Thường liên quan đến chân/sự di chuyển, tấm vải hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 104,
    char: '疒',
    strokes: 5,
    hanViet: 'nạch',
    meaning: {
      en: 'illness, sickness, lying sick in bed',
      vi: 'bệnh tật, đau ốm, nằm giường bệnh'
    },
    componentMeaning: {
      en: 'Almost always refers to illness, symptoms, fatigue, or wounds.',
      vi: 'Hầu như luôn chỉ bệnh tật, triệu chứng đau ốm, mệt mỏi, vết thương.'
    }
  },
  {
    number: 105,
    char: '癶',
    strokes: 5,
    hanViet: 'bát',
    meaning: {
      en: 'two feet stepping out, push apart, spread',
      vi: 'hai bàn chân bước ra, gạt ra, mở rộng'
    },
    componentMeaning: {
      en: 'Usually suggests footsteps, setting out, or climbing.',
      vi: 'Thường gợi ý bước chân, sự xuất phát, leo lên.'
    }
  },
  {
    number: 106,
    char: '白',
    strokes: 5,
    hanViet: 'bạch',
    meaning: {
      en: 'white, bright, clear, pure, say or state',
      vi: 'màu trắng, sáng sủa, rõ ràng, trong sạch, nói/trình bày'
    },
    componentMeaning: {
      en: 'Usually relates to white, light, clarity, or serves as a sound element.',
      vi: 'Thường liên quan đến màu trắng, ánh sáng, sự rõ ràng, hoặc làm thành tố gợi âm (bạch/bá/phách).'
    }
  },
  {
    number: 107,
    char: '皮',
    strokes: 5,
    hanViet: 'bì',
    meaning: {
      en: 'skin, outer layer (of people, animals, tree bark)',
      vi: 'da, lớp vỏ bên ngoài (da người, da thú, vỏ cây)'
    },
    componentMeaning: {
      en: 'Usually relates to skin, outer coverings, tearing or peeling, or serves as a sound element.',
      vi: 'Thường liên quan đến da, vỏ bọc bên ngoài, sự rách/tách vỏ hoặc làm thành tố gợi âm (bì/ba/phá).'
    }
  },
  {
    number: 108,
    char: '皿',
    strokes: 5,
    hanViet: 'mãnh',
    meaning: { en: 'dish, bowl, tray, food container', vi: 'cái đĩa, bát, mâm, đồ đựng thức ăn' },
    componentMeaning: {
      en: 'Usually relates to dishes, containers, or vessels for food and liquids.',
      vi: 'Thường liên quan đến chén đĩa, đồ đựng, vật chứa thức ăn/chất lỏng.'
    }
  },
  {
    number: 109,
    char: '目',
    strokes: 5,
    hanViet: 'mục',
    meaning: {
      en: 'eye, look, gaze, table of contents, item',
      vi: 'con mắt, nhìn, ánh mắt, mục lục, đầu mục'
    },
    componentMeaning: {
      en: 'Usually relates to the eyes, sight, or looking and sleeping.',
      vi: 'Thường liên quan đến đôi mắt, thị giác, hành động nhìn/ngủ.'
    }
  },
  {
    number: 110,
    char: '矛',
    strokes: 5,
    hanViet: 'mâu',
    meaning: { en: 'spear, lance (a thrusting weapon)', vi: 'cây giáo, cây mâu (vũ khí đâm)' },
    componentMeaning: {
      en: 'Usually relates to spears and weapons, or serves as a building or sound element.',
      vi: 'Thường liên quan đến vũ khí/giáo mác hoặc làm thành tố cấu tạo/gợi âm.'
    }
  },
  {
    number: 111,
    char: '矢',
    strokes: 5,
    hanViet: 'thỉ',
    meaning: {
      en: 'arrow, straight as an arrow, swear an oath',
      vi: 'mũi tên, thẳng như tên bắn, thề thốt'
    },
    componentMeaning: {
      en: 'Usually relates to arrows, length, straightness, or quick understanding.',
      vi: 'Thường liên quan đến mũi tên, độ dài/ngắn, sự thẳng thắn hoặc hiểu biết nhanh nhạy.'
    }
  },
  {
    number: 112,
    char: '石',
    strokes: 5,
    hanViet: 'thạch',
    meaning: { en: 'stone, rock, mineral', vi: 'đá, tảng đá, khoáng vật' },
    componentMeaning: {
      en: 'Usually relates to stones, gravel and sand, hard things, or stone tools (grinding, crushing, pounding).',
      vi: 'Thường liên quan đến đá, sỏi cát, vật cứng, dụng cụ bằng đá (mài, nghiền, đập).'
    }
  },
  {
    number: 113,
    char: '示',
    variants: ['礻'],
    strokes: 5,
    hanViet: 'thị, kỳ',
    meaning: {
      en: 'gods, worship, show or instruct, signs from heaven and earth',
      vi: 'thần linh, tế lễ, chỉ bảo, bày tỏ, dấu hiệu trời đất'
    },
    componentMeaning: {
      en: 'Usually relates to gods, religion, rites, offerings, fortune and misfortune, or guidance.',
      vi: 'Thường liên quan đến thần linh, tôn giáo, lễ nghi, cúng tế, phúc họa, sự chỉ bảo.'
    }
  },
  {
    number: 114,
    char: '禸',
    strokes: 5,
    hanViet: 'nhựu',
    meaning: {
      en: 'animal tracks, footprints pressed into the ground',
      vi: 'vết chân thú, dấu chân dẫm lên đất'
    },
    componentMeaning: {
      en: 'Usually relates to footprints or treading, or serves as the legs of the character.',
      vi: 'Thường liên quan đến dấu chân, dẫm đạp hoặc đóng vai trò phần chân cấu tạo chữ.'
    }
  },
  {
    number: 115,
    char: '禾',
    strokes: 5,
    hanViet: 'hòa',
    meaning: { en: 'rice plant, grain, crops', vi: 'cây lúa, ngũ cốc, hoa màu' },
    componentMeaning: {
      en: 'Usually relates to rice, grains, harvests, farming, or taxes paid in grain.',
      vi: 'Thường liên quan đến lúa gạo, ngũ cốc, mùa màng, nông nghiệp, thuế lương thực.'
    }
  },
  {
    number: 116,
    char: '穴',
    strokes: 5,
    hanViet: 'huyệt',
    meaning: { en: 'cave, hole, deep pit, grave', vi: 'hang động, cái lỗ, hố sâu, huyệt mộ' },
    componentMeaning: {
      en: 'Usually relates to caves, holes, empty space, or digging deep and researching.',
      vi: 'Thường liên quan đến hang hốc, lỗ hổng, khoảng trống, sự đào sâu/nghiên cứu.'
    }
  },
  {
    number: 117,
    char: '立',
    strokes: 5,
    hanViet: 'lập',
    meaning: {
      en: 'stand, stand upright, establish, set up, at once',
      vi: 'đứng, đứng thẳng, thiết lập, dựng lên, lập tức'
    },
    componentMeaning: {
      en: 'Usually relates to standing, setting up, position, an end point, or serves as a sound element.',
      vi: 'Thường liên quan đến tư thế đứng, sự dựng lập, vị trí, điểm kết thúc hoặc làm thành tố gợi âm.'
    }
  },
  {
    number: 118,
    char: '竹',
    variants: ['⺮'],
    strokes: 6,
    hanViet: 'trúc',
    meaning: { en: 'bamboo, things made of bamboo', vi: 'cây tre, cây trúc, đồ làm bằng tre' },
    componentMeaning: {
      en: 'Usually relates to bamboo, woven bamboo goods, bamboo writing slips, or bamboo flutes.',
      vi: 'Thường liên quan đến tre trúc, vật dụng đan lát từ tre, thẻ tre ghi chép, nhạc cụ sáo trúc.'
    }
  },
  {
    number: 119,
    char: '米',
    strokes: 6,
    hanViet: 'mễ',
    meaning: { en: 'rice, grain of rice, hulled grain', vi: 'gạo, hạt gạo, ngũ cốc đã xát vỏ' },
    componentMeaning: {
      en: 'Usually relates to rice, food, flour, tiny grains, or refinement.',
      vi: 'Thường liên quan đến gạo, lương thực, bột, hạt nhỏ li ti, sự tinh túy.'
    }
  },
  {
    number: 120,
    char: '糸',
    strokes: 6,
    hanViet: 'mịch',
    meaning: { en: 'fine thread, string, cord, silk', vi: 'sợi tơ nhỏ, chỉ, dây, tơ lụa' },
    componentMeaning: {
      en: 'Usually relates to thread, cords, silk cloth, textiles, or connection and continuity.',
      vi: 'Thường liên quan đến sợi chỉ, dây buộc, vải lụa, dệt may, sự kết nối/liên tục.'
    }
  },
  {
    number: 121,
    char: '缶',
    strokes: 6,
    hanViet: 'phẫu',
    meaning: {
      en: 'jar, earthenware vessel, clay crock',
      vi: 'cái vò, bình sành, chum vại bằng đất nung'
    },
    componentMeaning: {
      en: 'Usually relates to pottery, jars for wine or water, or emptiness and lack.',
      vi: 'Thường liên quan đến đồ gốm sành, bình vại đựng rượu/nước, sự rỗng/thiếu.'
    }
  },
  {
    number: 122,
    char: '网',
    variants: ['罒', '⺲'],
    strokes: 6,
    hanViet: 'võng',
    meaning: { en: 'net, network, snare', vi: 'cái lưới, mạng lưới, bẫy lưới' },
    componentMeaning: {
      en: 'Usually relates to fishing nets or snares, confinement, crime and punishment, or covering.',
      vi: 'Thường liên quan đến lưới đánh cá/bẫy thú, sự giam giữ, phạm tội/hình phạt, bao trùm.'
    }
  },
  {
    number: 123,
    char: '羊',
    strokes: 6,
    hanViet: 'dương',
    meaning: {
      en: 'sheep, goat, good fortune (same origin as 祥)',
      vi: 'con cừu, con dê, điều tốt lành (đồng nguyên với 祥)'
    },
    componentMeaning: {
      en: 'Usually relates to sheep and goats, flocks, beauty (美), good omens, or nourishing.',
      vi: 'Thường liên quan đến cừu/dê, bầy đàn, vẻ đẹp (美), điều lành, sự nuôi dưỡng.'
    }
  },
  {
    number: 124,
    char: '羽',
    strokes: 6,
    hanViet: 'vũ',
    meaning: { en: "feather, bird's wing, fly", vi: 'lông vũ, cánh chim, bay lượn' },
    componentMeaning: {
      en: 'Usually relates to feathers, wings, flying, or practice (like a young bird learning to fly).',
      vi: 'Thường liên quan đến lông chim, đôi cánh, hành động bay lượn, luyện tập (như chim non tập bay).'
    }
  },
  {
    number: 125,
    char: '老',
    variants: ['耂'],
    strokes: 6,
    hanViet: 'lão',
    meaning: {
      en: 'old, elderly person, long-standing, master or respected elder',
      vi: 'già, người cao tuổi, lâu năm, thầy/bậc tôn kính'
    },
    componentMeaning: {
      en: 'Usually relates to old age, elders, reflection, or filial piety.',
      vi: 'Thường liên quan đến tuổi già, người lớn tuổi, sự suy ngẫm/hiếu thảo.'
    }
  },
  {
    number: 126,
    char: '而',
    strokes: 6,
    hanViet: 'nhi',
    meaning: {
      en: 'and, but (conjunction), beard (original pictographic sense)',
      vi: 'mà, và (liên từ), bộ râu cằm (nghĩa gốc tượng hình)'
    },
    componentMeaning: {
      en: 'Usually serves as a building block, or shows endurance or linking.',
      vi: 'Thường đóng vai trò thành tố cấu tạo chữ hoặc biểu thị sự chịu đựng/liên kết.'
    }
  },
  {
    number: 127,
    char: '耒',
    strokes: 6,
    hanViet: 'lỗi',
    meaning: { en: 'plow, plowing the soil', vi: 'cái cày, cày bừa đất' },
    componentMeaning: {
      en: 'Usually relates to plowing tools, farming the fields, or wearing down.',
      vi: 'Thường liên quan đến nông cụ cày bừa, làm ruộng, hao tổn.'
    }
  },
  {
    number: 128,
    char: '耳',
    strokes: 6,
    hanViet: 'nhĩ',
    meaning: { en: 'ear, hear, listen', vi: 'cái tai, nghe, lắng nghe' },
    componentMeaning: {
      en: 'Usually relates to ears, hearing, listening, news, or duties.',
      vi: 'Thường liên quan đến tai, thính giác, hành động nghe, tin tức, chức trách.'
    }
  },
  {
    number: 129,
    char: '聿',
    strokes: 6,
    hanViet: 'duật',
    meaning: { en: 'writing brush, writing', vi: 'cây bút lông, viết lách' },
    componentMeaning: {
      en: 'Usually relates to brushes, writing things down, or serves as a building block.',
      vi: 'Thường liên quan đến bút viết, ghi chép hoặc đóng vai trò thành tố cấu tạo chữ.'
    }
  },
  {
    number: 130,
    char: '肉',
    variants: ['⺼'],
    strokes: 6,
    hanViet: 'nhục',
    meaning: { en: 'meat, flesh, muscle, body part', vi: 'thịt, da thịt, cơ bắp, bộ phận cơ thể' },
    componentMeaning: {
      en: 'Usually relates to meat, internal organs, or parts of the human or animal body.',
      vi: 'Thường liên quan đến thịt, nội tạng, các bộ phận trên cơ thể người và động vật.'
    }
  },
  {
    number: 131,
    char: '臣',
    strokes: 6,
    hanViet: 'thần',
    meaning: {
      en: 'retainer, official, subject, an eye looking down (old pictograph)',
      vi: 'bề tôi, quan lại, thần dân, con mắt nhìn xuống (tượng hình cổ)'
    },
    componentMeaning: {
      en: 'Usually relates to officials, retainers, submission, or serves as a building block.',
      vi: 'Thường liên quan đến quan chức, bề tôi, sự phục tùng hoặc đóng vai trò thành tố cấu tạo.'
    }
  },
  {
    number: 132,
    char: '自',
    strokes: 6,
    hanViet: 'tự',
    meaning: {
      en: 'oneself, self, from (a starting point), nose (original pictographic sense)',
      vi: 'tự mình, bản thân, từ (khởi điểm), cái mũi (nghĩa gốc tượng hình)'
    },
    componentMeaning: {
      en: 'Usually relates to the self, breath or the nose, a starting point, or serves as a building block.',
      vi: 'Thường liên quan đến bản thân, hơi thở/mũi, điểm xuất phát hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 133,
    char: '至',
    strokes: 6,
    hanViet: 'chí',
    meaning: { en: 'arrive, reach, utmost, extreme', vi: 'đến, đạt tới, tột cùng, cực điểm' },
    componentMeaning: {
      en: 'Usually shows arriving or reaching the highest degree, or serves as a sound element.',
      vi: 'Thường biểu thị sự đến nơi, đạt tới mức độ cao nhất, hoặc làm thành tố gợi âm (chí/trí/đáo).'
    }
  },
  {
    number: 134,
    char: '臼',
    strokes: 6,
    hanViet: 'cữu',
    meaning: { en: 'mortar for pounding rice', vi: 'cái cối giã gạo' },
    componentMeaning: {
      en: 'Usually relates to mortars, lifting with both hands, or serves as a building block.',
      vi: 'Thường liên quan đến cối giã, nâng đỡ bằng hai tay hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 135,
    char: '舌',
    strokes: 6,
    hanViet: 'thiệt',
    meaning: { en: 'tongue, speech, taste', vi: 'cái lưỡi, lời nói, nếm' },
    componentMeaning: {
      en: 'Usually relates to the tongue, language, speech, or the sense of taste.',
      vi: 'Thường liên quan đến lưỡi, ngôn ngữ, lời nói, vị giác.'
    }
  },
  {
    number: 136,
    char: '舛',
    strokes: 6,
    hanViet: 'suyễn',
    meaning: {
      en: 'mistake, opposite, two feet turned in opposite directions',
      vi: 'sai lầm, trái ngược, hai bàn chân quay ngược chiều'
    },
    componentMeaning: {
      en: 'Usually suggests opposition, dancing steps, or serves as a building block.',
      vi: 'Thường gợi ý sự đối nghịch, bước chân nhảy múa hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 137,
    char: '舟',
    strokes: 6,
    hanViet: 'chu',
    meaning: { en: 'boat, ship', vi: 'con thuyền, tàu bè' },
    componentMeaning: {
      en: 'Usually relates to boats, sailing, or transport by water.',
      vi: 'Thường liên quan đến thuyền bè, hàng hải, vận chuyển đường thủy.'
    }
  },
  {
    number: 138,
    char: '艮',
    strokes: 6,
    hanViet: 'cấn',
    meaning: {
      en: 'Gen trigram (mountain), stop, hard, stubborn',
      vi: 'quẻ Cấn (núi), dừng lại, cứng rắn, ngoan cố'
    },
    componentMeaning: {
      en: 'Usually relates to stopping, limits, boundaries, or serves as a sound element.',
      vi: 'Thường liên quan đến sự dừng lại, giới hạn, ranh giới hoặc làm thành tố gợi âm (cấn/ngân/căn/hạn).'
    }
  },
  {
    number: 139,
    char: '色',
    strokes: 6,
    hanViet: 'sắc',
    meaning: {
      en: 'color, beauty, appearance, lust or desire',
      vi: 'màu sắc, sắc đẹp, diện mạo, tình dục/ham muốn'
    },
    componentMeaning: {
      en: 'Usually relates to color, outward appearance, or shades.',
      vi: 'Thường liên quan đến màu sắc, vẻ bề ngoài, sắc thái.'
    }
  },
  {
    number: 140,
    char: '艸',
    variants: ['艹'],
    strokes: 6,
    hanViet: 'thảo',
    meaning: { en: 'grass, plants, herbs', vi: 'cỏ, cây cỏ, thảo mộc' },
    componentMeaning: {
      en: 'Usually relates to grass, flowers and leaves, vegetables, herbal medicine, or plants.',
      vi: 'Thường liên quan đến cây cỏ, hoa lá, rau củ, thuốc thảo dược, thực vật.'
    }
  },
  {
    number: 141,
    char: '虍',
    strokes: 6,
    hanViet: 'hô, hổ',
    meaning: { en: "tiger stripes, tiger's head or skin", vi: 'vằn con hổ, đầu/da hổ' },
    componentMeaning: {
      en: 'Usually relates to tigers, ferocity or majesty, or serves as a building block.',
      vi: 'Thường liên quan đến loài hổ, sự hung dữ/uy nghi hoặc làm thành tố cấu tạo chữ.'
    }
  },
  {
    number: 142,
    char: '虫',
    strokes: 6,
    hanViet: 'trùng',
    meaning: {
      en: 'insect, bug, small creatures like reptiles or mollusks',
      vi: 'sâu bọ, côn trùng, loài bò sát/nhuyễn thể'
    },
    componentMeaning: {
      en: 'Usually relates to insects, bugs, snakes, frogs, or other small creatures.',
      vi: 'Thường liên quan đến côn trùng, sâu bọ, rắn, ếch, các loài sinh vật nhỏ.'
    }
  },
  {
    number: 143,
    char: '血',
    strokes: 6,
    hanViet: 'huyết',
    meaning: { en: 'blood, bloodline, devotion', vi: 'máu, huyết thống, tâm huyết' },
    componentMeaning: {
      en: 'Usually relates to blood, blood vessels, or ancient sacrifices.',
      vi: 'Thường liên quan đến máu, huyết mạch, tế lễ cổ.'
    }
  },
  {
    number: 144,
    char: '行',
    strokes: 6,
    hanViet: 'hành',
    meaning: {
      en: 'go, walk, crossroads, action, row or line',
      vi: 'đi, bước đi, ngã tư đường, hành động, hàng lối'
    },
    componentMeaning: {
      en: 'Usually relates to streets, traffic, moving, acting, or guarding.',
      vi: 'Thường liên quan đến đường phố, giao thông, sự di chuyển, hành động, bảo vệ.'
    }
  },
  {
    number: 145,
    char: '衣',
    variants: ['衤', '𧘇'],
    strokes: 6,
    hanViet: 'y',
    meaning: { en: 'garment, clothes, clothing, covering', vi: 'áo, quần áo, trang phục, che phủ' },
    componentMeaning: {
      en: 'Usually relates to clothes, garments, cloth, or covering and wrapping.',
      vi: 'Thường liên quan đến quần áo, trang phục, vải vóc, sự che phủ/bao bọc.'
    }
  },
  {
    number: 146,
    char: '襾',
    variants: ['覀'],
    strokes: 6,
    hanViet: 'á',
    meaning: {
      en: 'cover, place over, west (form 西)',
      vi: 'che đậy, úp lên, phương Tây (biến thể 西)'
    },
    componentMeaning: {
      en: 'Usually shows covering from above, or serves as a building block.',
      vi: 'Thường biểu thị sự che phủ từ trên xuống hoặc làm thành tố cấu tạo chữ.'
    }
  },
  {
    number: 147,
    char: '見',
    strokes: 7,
    hanViet: 'kiến',
    meaning: { en: 'look, see, meet, view or opinion', vi: 'nhìn, thấy, gặp gỡ, quan điểm' },
    componentMeaning: {
      en: 'Usually relates to sight, looking and observing, awareness, or meeting.',
      vi: 'Thường liên quan đến thị giác, hành động nhìn/quan sát, nhận thức, gặp mặt.'
    }
  },
  {
    number: 148,
    char: '角',
    strokes: 7,
    hanViet: 'giác',
    meaning: { en: 'horn, corner, angle', vi: 'cái sừng, góc cạnh, góc độ' },
    componentMeaning: {
      en: 'Usually relates to animal horns, corners, or separating and touching.',
      vi: 'Thường liên quan đến sừng thú, góc cạnh, sự phân tách/tiếp xúc.'
    }
  },
  {
    number: 149,
    char: '言',
    strokes: 7,
    hanViet: 'ngôn',
    meaning: { en: 'word, language, speech', vi: 'lời nói, ngôn ngữ, nói năng' },
    componentMeaning: {
      en: 'Usually relates to speech, language, communication, reading and writing, explaining, promising, or arguing.',
      vi: 'Thường liên quan đến lời nói, ngôn ngữ, giao tiếp, đọc viết, giải thích, hứa hẹn, tranh luận.'
    }
  },
  {
    number: 150,
    char: '谷',
    strokes: 7,
    hanViet: 'cốc',
    meaning: { en: 'valley, ravine', vi: 'thung lũng, khe núi' },
    componentMeaning: {
      en: 'Usually relates to valleys, hollows that hold things, or serves as a sound element.',
      vi: 'Thường liên quan đến thung lũng, khoảng trũng/chứa đựng hoặc làm thành tố gợi âm (cốc/dục/tục).'
    }
  },
  {
    number: 151,
    char: '豆',
    strokes: 7,
    hanViet: 'đậu',
    meaning: {
      en: 'bean, bean plant, old pedestal dish for offerings',
      vi: 'hạt đậu, cây đậu, cái đài đựng đồ cúng cổ'
    },
    componentMeaning: {
      en: 'Usually relates to beans, old vessels, or serves as a building or sound element.',
      vi: 'Thường liên quan đến các loại đậu, vật đựng cổ hoặc đóng vai trò thành tố cấu tạo/gợi âm.'
    }
  },
  {
    number: 152,
    char: '豕',
    strokes: 7,
    hanViet: 'thỉ',
    meaning: { en: 'pig, hog', vi: 'con lợn, con heo' },
    componentMeaning: {
      en: 'Usually relates to pigs, livestock (as in 家, a pig under a roof), or serves as a building block.',
      vi: 'Thường liên quan đến loài lợn, chăn nuôi (như chữ 家 là lợn dưới mái nhà) hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 153,
    char: '豸',
    strokes: 7,
    hanViet: 'trãi',
    meaning: {
      en: 'fierce beasts (leopards, weasels), legless crawling creatures (old sense)',
      vi: 'thú dữ (báo, chồn), sâu bọ không chân (nghĩa cổ)'
    },
    componentMeaning: {
      en: 'Usually relates to fierce beasts (leopards, weasels) or outward appearance.',
      vi: 'Thường liên quan đến các loài thú dữ (báo, chồn) hoặc dáng vẻ bên ngoài.'
    }
  },
  {
    number: 154,
    char: '貝',
    strokes: 7,
    hanViet: 'bối',
    meaning: {
      en: 'shell, seashell, money (shells used as money in ancient times), wealth',
      vi: 'vỏ sò, vỏ ốc, tiền tệ (vỏ sò dùng làm tiền thời cổ), của cải'
    },
    componentMeaning: {
      en: 'Usually relates to money, property, buying and selling, trade, value, or rewards.',
      vi: 'Thường liên quan đến tiền bạc, tài sản, mua bán, trao đổi, giá trị, phần thưởng.'
    }
  },
  {
    number: 155,
    char: '赤',
    strokes: 7,
    hanViet: 'xích',
    meaning: { en: 'red, bare, sincere', vi: 'màu đỏ, trần trụi, chân thành' },
    componentMeaning: {
      en: 'Usually relates to red, hot fire, or brilliance.',
      vi: 'Thường liên quan đến màu đỏ, lửa nóng, sự rực rỡ.'
    }
  },
  {
    number: 156,
    char: '走',
    strokes: 7,
    hanViet: 'tẩu',
    meaning: { en: 'run, go fast, flee', vi: 'chạy, đi nhanh, trốn chạy' },
    componentMeaning: {
      en: 'Usually relates to running, moving fast, or passing.',
      vi: 'Thường liên quan đến sự chạy, di chuyển nhanh, vượt qua.'
    }
  },
  {
    number: 157,
    char: '足',
    variants: ['⻊'],
    strokes: 7,
    hanViet: 'túc',
    meaning: { en: 'foot, leg, enough', vi: 'bàn chân, cái chân, đầy đủ' },
    componentMeaning: {
      en: 'Usually relates to the foot, what the legs do (walk, run, jump, kick, step on), or roads.',
      vi: 'Thường liên quan đến bàn chân, các động tác của chân (đi, chạy, nhảy, đá, dẫm), đường sá.'
    }
  },
  {
    number: 158,
    char: '身',
    strokes: 7,
    hanViet: 'thân',
    meaning: { en: 'body, figure, oneself', vi: 'thân thể, cơ thể, bản thân' },
    componentMeaning: {
      en: 'Usually relates to the human body, build, or oneself.',
      vi: 'Thường liên quan đến cơ thể con người, vóc dáng, bản thân.'
    }
  },
  {
    number: 159,
    char: '車',
    strokes: 7,
    hanViet: 'xa',
    meaning: { en: 'cart, vehicle, wheel', vi: 'cái xe, xe cộ, bánh xe' },
    componentMeaning: {
      en: 'Usually relates to vehicles, wheels, traffic, transport, or turning motion.',
      vi: 'Thường liên quan đến xe cộ, bánh xe, giao thông, vận chuyển, chuyển động quay.'
    }
  },
  {
    number: 160,
    char: '辛',
    strokes: 7,
    hanViet: 'tân',
    meaning: {
      en: 'spicy, hot taste, hardship, bitterness, heavenly stem Xin',
      vi: 'cay, vị cay, vất vả, cay đắng, thiên can Tân'
    },
    componentMeaning: {
      en: 'Usually relates to spicy taste, hardship, ancient punishment, or serves as a building block.',
      vi: 'Thường liên quan đến vị cay, sự cực nhọc, hình phạt cổ hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 161,
    char: '辰',
    strokes: 7,
    hanViet: 'thần',
    meaning: {
      en: 'earthly branch Chen (dragon), time, early morning, star',
      vi: 'chi Thìn (rồng), thời gian, buổi sớm, sao'
    },
    componentMeaning: {
      en: 'Usually relates to shaking (震), farming (農), early morning (晨), or serves as a sound element.',
      vi: 'Thường liên quan đến sự rung chuyển (震), nông nghiệp (農), buổi sớm (晨), hoặc làm thành tố gợi âm (thần/chấn).'
    }
  },
  {
    number: 162,
    char: '辵',
    variants: ['辶'],
    strokes: 7,
    hanViet: 'sước',
    meaning: { en: 'walk and stop, step, move', vi: 'chợt đi chợt dừng, bước đi, di chuyển' },
    componentMeaning: {
      en: 'Usually relates to going about, roads, distance (near or far), or movement (advance, retreat, send, return).',
      vi: 'Thường liên quan đến việc đi lại, đường sá, khoảng cách (gần/xa), chuyển động (tiến/lùi/gửi/trả).'
    }
  },
  {
    number: 163,
    char: '邑',
    variants: ['阝'],
    strokes: 7,
    hanViet: 'ấp',
    meaning: { en: 'town, area of land, city, village', vi: 'ấp, vùng đất, thành thị, làng mạc' },
    componentMeaning: {
      en: 'Usually relates to place names, cities, villages, or administrative areas.',
      vi: 'Thường liên quan đến địa danh, thành thị, làng xã, khu vực hành chính.'
    }
  },
  {
    number: 164,
    char: '酉',
    strokes: 7,
    hanViet: 'dậu',
    meaning: {
      en: 'earthly branch You (rooster), wine jar, alcohol, fermentation',
      vi: 'chi Dậu (gà), bình rượu, rượu, lên men'
    },
    componentMeaning: {
      en: 'Usually relates to alcohol, fermented drinks, sourness, drunkenness, or old medicine.',
      vi: 'Thường liên quan đến rượu, đồ uống lên men, vị chua, sự say sưa, y dược cổ.'
    }
  },
  {
    number: 165,
    char: '釆',
    strokes: 7,
    hanViet: 'biện',
    meaning: {
      en: 'distinguish, separate clearly, animal tracks',
      vi: 'phân biệt, tách bạch, dấu chân thú'
    },
    componentMeaning: {
      en: 'Usually shows dividing, selecting, or recognizing clearly.',
      vi: 'Thường biểu thị sự phân chia, chọn lọc, nhận biết rõ ràng.'
    }
  },
  {
    number: 166,
    char: '里',
    strokes: 7,
    hanViet: 'lý',
    meaning: {
      en: 'village, hometown, ri (an old unit of distance)',
      vi: 'làng xóm, quê hương, dặm (đơn vị đo độ dài)'
    },
    componentMeaning: {
      en: 'Usually relates to the countryside, fields, units of measure, distance, or serves as a sound element.',
      vi: 'Thường liên quan đến làng quê, đồng ruộng, đơn vị đo lường, khoảng cách hoặc làm thành tố gợi âm.'
    }
  },
  {
    number: 167,
    char: '金',
    strokes: 8,
    hanViet: 'kim',
    meaning: { en: 'gold, metal in general, money', vi: 'vàng, kim loại nói chung, tiền bạc' },
    componentMeaning: {
      en: 'Usually relates to metals (gold, silver, iron, copper), money, or metal tools and weapons.',
      vi: 'Thường liên quan đến kim loại (vàng, bạc, sắt, đồng), tiền tệ, công cụ/vũ khí bằng kim loại.'
    }
  },
  {
    number: 168,
    char: '長',
    strokes: 8,
    hanViet: 'trường',
    meaning: {
      en: 'long, lasting, grow up, leader',
      vi: 'dài, lâu dài, trưởng thành, người đứng đầu'
    },
    componentMeaning: {
      en: 'Usually relates to length, a long time, a leading position, or serves as a sound element.',
      vi: 'Thường liên quan đến chiều dài, thời gian lâu, vị trí đứng đầu hoặc làm thành tố gợi âm (trường/trương).'
    }
  },
  {
    number: 169,
    char: '門',
    strokes: 8,
    hanViet: 'môn',
    meaning: {
      en: 'gate, double door, field or school (of study)',
      vi: 'cổng, cửa hai cánh, ngành/môn phái'
    },
    componentMeaning: {
      en: 'Usually relates to gates, doorways, opening and closing, or the space at a door.',
      vi: 'Thường liên quan đến cổng, cửa ra vào, việc đóng/mở, khoảng không gian ở cửa.'
    }
  },
  {
    number: 170,
    char: '阜',
    variants: ['阝'],
    strokes: 8,
    hanViet: 'phụ',
    meaning: { en: 'mound, hill, earthen steps', vi: 'gò đất, đồi núi, bậc thang đất' },
    componentMeaning: {
      en: 'Usually relates to hills, high and low ground, steps, going up and down, or separation.',
      vi: 'Thường liên quan đến đồi núi, địa hình cao thấp, bậc thềm, sự lên xuống, ngăn cách.'
    }
  },
  {
    number: 171,
    char: '隶',
    strokes: 8,
    hanViet: 'đãi, lệ',
    meaning: { en: 'reach, catch up, slave, dependent', vi: 'kịp, đuổi kịp, nô lệ, phụ thuộc' },
    componentMeaning: {
      en: 'Usually relates to dependence, reaching, or serves as a building block.',
      vi: 'Thường liên quan đến sự phụ thuộc, đạt tới hoặc đóng vai trò thành tố cấu tạo.'
    }
  },
  {
    number: 172,
    char: '隹',
    strokes: 8,
    hanViet: 'chuy',
    meaning: { en: 'short-tailed bird, birds', vi: 'chim đuôi ngắn, loài chim' },
    componentMeaning: {
      en: 'Usually relates to birds, gathering (like birds perched on a tree in 集), or serves as a building block.',
      vi: 'Thường liên quan đến loài chim, sự tụ họp (như chim đậu trên cây trong 集) hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 173,
    char: '雨',
    variants: ['⻗'],
    strokes: 8,
    hanViet: 'vũ',
    meaning: { en: 'rain, rainwater, weather', vi: 'mưa, nước mưa, thời tiết' },
    componentMeaning: {
      en: 'Usually relates to rain, snow, clouds, thunder and lightning, fog, and other weather.',
      vi: 'Thường liên quan đến mưa, tuyết, mây, sấm chớp, sương mù và các hiện tượng thời tiết.'
    }
  },
  {
    number: 174,
    char: '青',
    strokes: 8,
    hanViet: 'thanh',
    meaning: {
      en: 'blue or green (of leaves or sky), youthful, fresh',
      vi: 'màu xanh (xanh lá, xanh trời), trẻ trung, tươi mới'
    },
    componentMeaning: {
      en: 'Usually relates to blue and green, purity and youth, or serves as a sound element.',
      vi: 'Thường liên quan đến màu xanh, sự trong sạch/tươi trẻ, hoặc đóng vai trò thành tố gợi âm (thanh/tình/tĩnh/tinh).'
    }
  },
  {
    number: 175,
    char: '非',
    strokes: 8,
    hanViet: 'phi',
    meaning: {
      en: 'not, wrong, opposite, criticize',
      vi: 'không phải, sai trái, trái ngược, phê phán'
    },
    componentMeaning: {
      en: 'Usually shows negation, opposition, faults, or serves as a sound element.',
      vi: 'Thường biểu thị sự phủ định, trái ngược, lỗi lầm hoặc làm thành tố gợi âm (phi/bi/bài).'
    }
  },
  {
    number: 176,
    char: '面',
    strokes: 9,
    hanViet: 'diện',
    meaning: { en: 'face, surface, side, facing', vi: 'khuôn mặt, bề mặt, phía, đối diện' },
    componentMeaning: {
      en: 'Usually relates to the face, outer surfaces, or aspects.',
      vi: 'Thường liên quan đến khuôn mặt, bề mặt bên ngoài, phương diện.'
    }
  },
  {
    number: 177,
    char: '革',
    strokes: 9,
    hanViet: 'cách',
    meaning: { en: 'tanned leather, reform, change', vi: 'da thú đã thuộc, cải cách, thay đổi' },
    componentMeaning: {
      en: 'Usually relates to leather goods (shoes, bags, saddles) or renewal and change.',
      vi: 'Thường liên quan đến đồ da (giày, túi, yên ngựa) hoặc sự đổi mới, thay đổi.'
    }
  },
  {
    number: 178,
    char: '韋',
    strokes: 9,
    hanViet: 'vi',
    meaning: { en: 'soft leather, surround, oppose', vi: 'da mềm, vây quanh, trái ngược' },
    componentMeaning: {
      en: 'Usually serves as a sound element, or relates to soft leather or surrounding.',
      vi: 'Thường đóng vai trò thành tố gợi âm (vi/vĩ) hoặc liên quan đến da mềm/bao quanh.'
    }
  },
  {
    number: 179,
    char: '韭',
    strokes: 9,
    hanViet: 'cửu',
    meaning: { en: 'Chinese chives, garlic chives', vi: 'cây hẹ, rau hẹ' },
    componentMeaning: {
      en: 'Relates to chives or plants of the onion and garlic family.',
      vi: 'Liên quan đến rau hẹ hoặc thực vật họ hành tỏi.'
    }
  },
  {
    number: 180,
    char: '音',
    strokes: 9,
    hanViet: 'âm',
    meaning: { en: 'sound, noise, news', vi: 'âm thanh, tiếng động, tin tức' },
    componentMeaning: {
      en: 'Usually relates to sound, echoes, music, or serves as a sound element.',
      vi: 'Thường liên quan đến âm thanh, tiếng vang, âm nhạc hoặc làm thành tố gợi âm.'
    }
  },
  {
    number: 181,
    char: '頁',
    strokes: 9,
    hanViet: 'hiệt',
    meaning: { en: 'page, head (old sense)', vi: 'trang sách, cái đầu (nghĩa cổ)' },
    componentMeaning: {
      en: 'Usually relates to the head, face, forehead, neck, pages, or headings.',
      vi: 'Thường liên quan đến đầu, khuôn mặt, trán, cổ, trang giấy, đề mục.'
    }
  },
  {
    number: 182,
    char: '風',
    strokes: 9,
    hanViet: 'phong',
    meaning: {
      en: 'wind, style, custom, a cold (illness)',
      vi: 'gió, phong cách, phong tục, cảm mạo'
    },
    componentMeaning: {
      en: 'Usually relates to wind, storms, moving air, or manner and bearing.',
      vi: 'Thường liên quan đến gió, bão, không khí chuyển động, phong thái.'
    }
  },
  {
    number: 183,
    char: '飛',
    strokes: 9,
    hanViet: 'phi',
    meaning: { en: 'fly, soar, quick', vi: 'bay, bay lượn, nhanh chóng' },
    componentMeaning: {
      en: 'Shows flying up or high speed.',
      vi: 'Biểu thị sự bay lên, tốc độ nhanh.'
    }
  },
  {
    number: 184,
    char: '食',
    variants: ['飠'],
    strokes: 9,
    hanViet: 'thực',
    meaning: { en: 'eat, food, meal', vi: 'ăn, thức ăn, bữa ăn' },
    componentMeaning: {
      en: 'Usually relates to eating and drinking, food, dishes, nourishment, or hunger and fullness.',
      vi: 'Thường liên quan đến ăn uống, lương thực, món ăn, sự nuôi dưỡng, đói no.'
    }
  },
  {
    number: 185,
    char: '首',
    strokes: 9,
    hanViet: 'thủ',
    meaning: { en: 'head, neck, leader, beginning', vi: 'cái đầu, cổ, người đứng đầu, khởi đầu' },
    componentMeaning: {
      en: 'Usually relates to the head, a leading position, or serves as a building block.',
      vi: 'Thường liên quan đến đầu, vị trí dẫn đầu hoặc làm thành tố cấu tạo.'
    }
  },
  {
    number: 186,
    char: '香',
    strokes: 9,
    hanViet: 'hương',
    meaning: { en: 'fragrance, scent', vi: 'mùi thơm, hương thơm' },
    componentMeaning: {
      en: 'Usually relates to smells and fragrance.',
      vi: 'Thường liên quan đến mùi hương, hương thơm.'
    }
  },
  {
    number: 187,
    char: '馬',
    strokes: 10,
    hanViet: 'mã',
    meaning: { en: 'horse', vi: 'con ngựa' },
    componentMeaning: {
      en: 'Usually relates to horses, riding, post stations, travel, or surprise and noise.',
      vi: 'Thường liên quan đến ngựa, cưỡi ngựa, trạm dịch, giao thông, sự kinh ngạc/ồn ào.'
    }
  },
  {
    number: 188,
    char: '骨',
    strokes: 10,
    hanViet: 'cốt',
    meaning: { en: 'bone, skeleton, core', vi: 'xương, bộ xương, cốt lõi' },
    componentMeaning: {
      en: 'Usually relates to bones, the skeleton, or the body.',
      vi: 'Thường liên quan đến xương cốt, khung xương, cơ thể.'
    }
  },
  {
    number: 189,
    char: '高',
    strokes: 10,
    hanViet: 'cao',
    meaning: { en: 'tall, high, expensive, noble', vi: 'cao, cao lớn, đắt đỏ, cao quý' },
    componentMeaning: {
      en: 'Usually shows height, superiority, or nobility.',
      vi: 'Thường biểu thị độ cao, sự vượt trội, cao quý.'
    }
  },
  {
    number: 190,
    char: '髟',
    strokes: 10,
    hanViet: 'bưu, tiêu',
    meaning: { en: 'long hair, mane, beard', vi: 'tóc dài, bờm, râu' },
    componentMeaning: {
      en: 'Usually relates to hair, beards, or manes.',
      vi: 'Thường liên quan đến tóc, râu, lông bờm.'
    }
  },
  {
    number: 191,
    char: '鬥',
    strokes: 10,
    hanViet: 'đấu',
    meaning: { en: 'fight, battle, struggle', vi: 'đánh nhau, chiến đấu, tranh giành' },
    componentMeaning: {
      en: 'Usually relates to fighting, conflict, or contests.',
      vi: 'Thường liên quan đến giao đấu, xung đột, tranh tài.'
    }
  },
  {
    number: 192,
    char: '鬯',
    strokes: 10,
    hanViet: 'sưởng',
    meaning: {
      en: 'fragrant sticky-rice wine used in sacrifices',
      vi: 'rượu nếp thơm dùng để tế lễ'
    },
    componentMeaning: {
      en: 'Relates to traditional sacrificial wine.',
      vi: 'Liên quan đến rượu tế cổ truyền.'
    }
  },
  {
    number: 193,
    char: '鬲',
    strokes: 10,
    hanViet: 'cách',
    meaning: {
      en: 'three-legged cauldron of bronze or pottery',
      vi: 'cái đỉnh/vạc ba chân bằng đồng hoặc gốm'
    },
    componentMeaning: {
      en: 'Relates to three-legged cauldrons, or serves as a building block.',
      vi: 'Liên quan đến nồi vạc ba chân hoặc đóng vai trò thành tố cấu tạo.'
    }
  },
  {
    number: 194,
    char: '鬼',
    strokes: 10,
    hanViet: 'quỷ',
    meaning: { en: 'ghost, demon, spirit, mysterious', vi: 'ma quỷ, linh hồn, thần bí' },
    componentMeaning: {
      en: 'Usually relates to ghosts and demons, spirits, enchantment, or magic.',
      vi: 'Thường liên quan đến ma quỷ, linh hồn, sự mê hoặc, ma thuật.'
    }
  },
  {
    number: 195,
    char: '魚',
    strokes: 11,
    hanViet: 'ngư',
    meaning: { en: 'fish', vi: 'con cá, loài cá' },
    componentMeaning: {
      en: 'Usually relates to fish, seafood, or freshness (鮮).',
      vi: 'Thường liên quan đến cá, thủy sản, sự tươi sống (鮮).'
    }
  },
  {
    number: 196,
    char: '鳥',
    strokes: 11,
    hanViet: 'điểu',
    meaning: { en: 'bird', vi: 'con chim, loài chim' },
    componentMeaning: {
      en: 'Usually relates to birds, poultry, or birdsong.',
      vi: 'Thường liên quan đến các loài chim, gia cầm, tiếng hót.'
    }
  },
  {
    number: 197,
    char: '鹵',
    strokes: 11,
    hanViet: 'lỗ',
    meaning: { en: 'salty soil, rock salt, coarse', vi: 'đất mặn, muối mỏ, thô lỗ' },
    componentMeaning: {
      en: 'Relates to salt, saltiness, or salty land.',
      vi: 'Liên quan đến muối, vị mặn, vùng đất nhiễm mặn.'
    }
  },
  {
    number: 198,
    char: '鹿',
    strokes: 11,
    hanViet: 'lộc',
    meaning: { en: 'deer', vi: 'con hươu, con nai' },
    componentMeaning: {
      en: 'Usually relates to deer, graceful beauty (麗), or the foot of a mountain (麓).',
      vi: 'Thường liên quan đến hươu nai, vẻ đẹp thanh tú (麗), chân núi (麓).'
    }
  },
  {
    number: 199,
    char: '麥',
    variants: ['麦'],
    strokes: 11,
    hanViet: 'mạch',
    meaning: { en: 'barley, wheat', vi: 'lúa mạch, lúa mì' },
    componentMeaning: {
      en: 'Usually relates to wheat, barley, flour, or noodles.',
      vi: 'Thường liên quan đến lúa mì, lúa mạch, bột mì, mì sợi.'
    }
  },
  {
    number: 200,
    char: '麻',
    strokes: 11,
    hanViet: 'ma',
    meaning: { en: 'hemp, hemp fiber, numbness', vi: 'cây gai dầu, sợi gai, tê dại' },
    componentMeaning: {
      en: 'Usually relates to hemp and hemp cloth, polishing, or hints at the sound ma.',
      vi: 'Thường liên quan đến cây gai/vải gai, sự mài giũa hoặc làm thành tố gợi âm (ma).'
    }
  },
  {
    number: 201,
    char: '黃',
    variants: ['黄'],
    strokes: 12,
    hanViet: 'hoàng',
    meaning: { en: 'yellow', vi: 'màu vàng' },
    componentMeaning: {
      en: 'Usually relates to yellow or yellow earth.',
      vi: 'Thường liên quan đến màu vàng, đất vàng.'
    }
  },
  {
    number: 202,
    char: '黍',
    strokes: 12,
    hanViet: 'thử',
    meaning: { en: 'millet, glutinous millet', vi: 'cây kê, kê nếp' },
    componentMeaning: {
      en: 'Relates to grains, millet, or stickiness.',
      vi: 'Liên quan đến ngũ cốc, cây kê, chất dính.'
    }
  },
  {
    number: 203,
    char: '黑',
    variants: ['黒'],
    strokes: 12,
    hanViet: 'hắc',
    meaning: { en: 'black, dark, wicked', vi: 'màu đen, tối tăm, độc ác' },
    componentMeaning: {
      en: 'Usually relates to black, darkness, black ink, or silence.',
      vi: 'Thường liên quan đến màu đen, bóng tối, mực đen, sự im lặng.'
    }
  },
  {
    number: 204,
    char: '黹',
    strokes: 12,
    hanViet: 'chỉ',
    meaning: { en: 'sewing, embroidery', vi: 'may vá, thêu thùa' },
    componentMeaning: {
      en: 'Relates to embroidery and old-style needlework.',
      vi: 'Liên quan đến việc thêu thùa, may mặc cổ.'
    }
  },
  {
    number: 205,
    char: '黽',
    strokes: 13,
    hanViet: 'mãnh',
    meaning: { en: 'frog, toad, strive', vi: 'con ếch, con cóc, cố gắng' },
    componentMeaning: {
      en: 'Relates to frogs and toads, or effort.',
      vi: 'Liên quan đến loài ếch/nhái hoặc sự nỗ lực.'
    }
  },
  {
    number: 206,
    char: '鼎',
    strokes: 13,
    hanViet: 'đỉnh',
    meaning: {
      en: 'three-legged cauldron (an ancient vessel of ritual and power)',
      vi: 'cái đỉnh ba chân (đồ tế lễ/quyền lực thời cổ)'
    },
    componentMeaning: {
      en: 'Relates to the three-legged bronze cauldron, or stability.',
      vi: 'Liên quan đến chiếc đỉnh đồng ba chân, sự vững vàng.'
    }
  },
  {
    number: 207,
    char: '鼓',
    strokes: 13,
    hanViet: 'cổ',
    meaning: { en: 'drum, beat a drum, cheer on', vi: 'cái trống, đánh trống, cổ vũ' },
    componentMeaning: {
      en: 'Usually relates to drums, drumbeats, or urging on.',
      vi: 'Thường liên quan đến trống, tiếng trống, sự thúc giục.'
    }
  },
  {
    number: 208,
    char: '鼠',
    strokes: 13,
    hanViet: 'thử',
    meaning: { en: 'rat, mouse', vi: 'con chuột' },
    componentMeaning: {
      en: 'Relates to rats and other rodents.',
      vi: 'Liên quan đến loài chuột và các loài gặm nhấm.'
    }
  },
  {
    number: 209,
    char: '鼻',
    strokes: 14,
    hanViet: 'tỵ',
    meaning: { en: 'nose, beginning', vi: 'cái mũi, khởi đầu' },
    componentMeaning: {
      en: 'Relates to the nose and the sense of smell.',
      vi: 'Liên quan đến cái mũi và khứu giác.'
    }
  },
  {
    number: 210,
    char: '齊',
    variants: ['斉'],
    strokes: 14,
    hanViet: 'tề',
    meaning: {
      en: 'even, neat, orderly, the state of Qi',
      vi: 'bằng nhau, ngay ngắn, chỉnh tề, nước Tề'
    },
    componentMeaning: {
      en: 'Usually relates to evenness, neat arrangement, or completion.',
      vi: 'Thường liên quan đến sự đồng đều, sắp xếp ngay ngắn, hoàn tất.'
    }
  },
  {
    number: 211,
    char: '齒',
    variants: ['歯'],
    strokes: 15,
    hanViet: 'xỉ',
    meaning: { en: 'tooth, age', vi: 'cái răng, tuổi tác' },
    componentMeaning: {
      en: 'Usually relates to teeth and age.',
      vi: 'Thường liên quan đến răng và tuổi tác.'
    }
  },
  {
    number: 212,
    char: '龍',
    variants: ['竜'],
    strokes: 16,
    hanViet: 'long',
    meaning: { en: 'dragon, emperor, extraordinary', vi: 'con rồng, bậc đế vương, phi thường' },
    componentMeaning: {
      en: 'Usually relates to dragons, majesty, or waterfalls.',
      vi: 'Thường liên quan đến rồng, sự uy nghiêm, thác nước.'
    }
  },
  {
    number: 213,
    char: '龜',
    variants: ['亀'],
    strokes: 16,
    hanViet: 'quy',
    meaning: { en: 'turtle, tortoise', vi: 'con rùa' },
    componentMeaning: {
      en: 'Relates to turtles and long life.',
      vi: 'Liên quan đến loài rùa, sự trường thọ.'
    }
  },
  {
    number: 214,
    char: '龠',
    strokes: 17,
    hanViet: 'dược',
    meaning: { en: 'ancient flute with many holes, harmony', vi: 'ống sáo cổ nhiều lỗ, hòa hợp' },
    componentMeaning: {
      en: 'Relates to the ancient flute and harmony of sound.',
      vi: 'Liên quan đến nhạc cụ sáo cổ và sự hòa âm.'
    }
  }
];

/**
 * Default radicals-page order (sort = Default): by stroke count, then Kangxi number
 * within the same stroke group. Card labels, `#radical-N` anchors, and quiz From/To
 * use 1-based indexes into this list (not `Radical.number`).
 */
export function radicalsInStrokeOrder(items: readonly Radical[] = radicals): Radical[] {
  return [...items].sort((a, b) => a.strokes - b.strokes || a.number - b.number);
}

export type RadicalStrokeGroup = {
  strokes: number;
  items: Radical[];
};

/** Stroke groups in the same order as `radicalsInStrokeOrder` (for the radicals page). */
export function groupRadicalsByStrokes(items: readonly Radical[] = radicals): RadicalStrokeGroup[] {
  const groups: RadicalStrokeGroup[] = [];

  for (const radical of radicalsInStrokeOrder(items)) {
    const last = groups.at(-1);

    if (last && last.strokes === radical.strokes) {
      last.items.push(radical);
    } else {
      groups.push({ strokes: radical.strokes, items: [radical] });
    }
  }

  return groups;
}

const strokeIndexByKangxiNumber = new Map(
  radicalsInStrokeOrder().map((radical, index) => [radical.number, index + 1] as const)
);

/** 1-based display index in default stroke order (card tag, `#radical-N`, quiz range). */
export function getRadicalStrokeIndex(radical: Pick<Radical, 'number'> | number): number {
  const kangxiNumber = typeof radical === 'number' ? radical : radical.number;

  return strokeIndexByKangxiNumber.get(kangxiNumber) ?? 0;
}
