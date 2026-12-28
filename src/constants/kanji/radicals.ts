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
      vi: 'một, số một, thứ nhất, toàn bộ',
      en: 'one, the number one, first, the whole'
    },
    componentMeaning: {
      vi: 'Trong 三 là vạch đếm. Trong 上, 下 là đường mốc để chỉ phía trên và phía dưới. Ở nhiều chữ khác (七, 万, 不) chỉ là một nét ngang.',
      en: 'In 三 it is a counting stroke. In 上 and 下 it is the base line that shows above and below. In many others (七, 万, 不) it is just a horizontal stroke.'
    }
  },
  {
    number: 2,
    char: '丨',
    strokes: 1,
    hanViet: 'cổn',
    meaning: {
      vi: 'nét sổ thẳng, thông suốt từ trên xuống dưới',
      en: 'vertical stroke, passing straight through from top to bottom'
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
      vi: 'nét chấm, dấu chấm để đánh dấu, ngọn lửa đèn (nghĩa cổ)',
      en: 'dot, a dot made as a mark, lamp flame (old sense)'
    },
    componentMeaning: {
      vi: 'Thường chỉ là một nét chấm (như trong 丸, 太). Trong 主 nét chấm trên cùng vốn là ngọn lửa đèn.',
      en: 'Usually just a dot (as in 丸, 太). In 主 the dot on top was a lamp flame.'
    }
  },
  {
    number: 4,
    char: '丿',
    strokes: 1,
    hanViet: 'phiệt',
    meaning: {
      vi: 'nét phẩy (kéo từ trên phải xuống dưới trái)',
      en: 'left-falling stroke (from top right down to bottom left)'
    },
    componentMeaning: {
      vi: 'Chỉ là một nét phẩy trong chữ (như trong 久, 千), không mang nghĩa riêng.',
      en: 'Just a falling stroke in the kanji (as in 久, 千), with no meaning of its own.'
    }
  },
  {
    number: 5,
    char: '乙',
    variants: ['乚'],
    variantNotes: {
      乚: {
        vi: 'bên phải chữ',
        en: 'on the right of a kanji'
      }
    },
    strokes: 1,
    hanViet: 'ất',
    meaning: {
      vi: 'Ất (can thứ hai trong mười thiên can), hạng nhì, mầm cây uốn cong mọc lên (nghĩa gốc)',
      en: 'second of the ten old calendar signs (like B in A, B, C), second in rank, a bent sprout pushing up (original sense)'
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
      vi: 'nét sổ móc (kéo thẳng xuống rồi hất móc sang trái), cái móc',
      en: 'hooked vertical stroke (straight down, then hooking left), hook'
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
      vi: 'hai, số hai, thứ nhì',
      en: 'two, the number two, second'
    },
    componentMeaning: {
      vi: 'Trong 二 là hai vạch đếm. Trong 五, 井, 互 chỉ là một phần hình dạng.',
      en: 'In 二 it is two counting strokes. In 五, 井 and 互 it is only part of the shape.'
    }
  },
  {
    number: 8,
    char: '亠',
    strokes: 2,
    hanViet: 'đầu',
    meaning: {
      vi: 'cái nắp, phần đỉnh của chữ (không có nghĩa riêng)',
      en: 'lid, the top part of a character (no meaning of its own)'
    },
    componentMeaning: {
      vi: 'Chỉ là hình dạng ở phía trên chữ, không gợi nghĩa (như trong 京, 交, 市).',
      en: 'Only a shape at the top of a kanji, with no meaning (as in 京, 交, 市).'
    }
  },
  {
    number: 9,
    char: '人',
    variants: ['亻', '𠆢'],
    variantNotes: {
      亻: {
        vi: 'bên trái chữ',
        en: 'on the left of a kanji'
      },
      '𠆢': {
        vi: 'phía trên chữ',
        en: 'at the top of a kanji'
      }
    },
    strokes: 2,
    hanViet: 'nhân',
    meaning: {
      vi: 'người, con người, loài người',
      en: 'person, human being, mankind'
    },
    componentMeaning: {
      vi: 'Thường chỉ con người và việc con người làm (như trong 休, 住, 作).',
      en: 'Usually refers to people and what they do (as in 休, 住, 作).'
    }
  },
  {
    number: 10,
    char: '儿',
    strokes: 2,
    hanViet: 'nhân',
    meaning: {
      vi: 'chân người, người đang đi',
      en: "a person's legs, a walking person"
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
      vi: 'vào, đi vào, đưa vào, cho vào',
      en: 'enter, go in, put in'
    },
    componentMeaning: {
      vi: 'Gợi sự đi vào, đưa vào trong (như trong 込). Trong 全 phần trên ngày nay viết giống 人.',
      en: 'Suggests going in or putting in (as in 込). In 全 the top is now written like 人.'
    }
  },
  {
    number: 12,
    char: '八',
    variants: ['丷'],
    variantNotes: {
      丷: {
        vi: 'phía trên chữ',
        en: 'at the top of a kanji'
      }
    },
    strokes: 2,
    hanViet: 'bát',
    meaning: {
      vi: 'tám, số tám, tách ra hai phía (nghĩa gốc)',
      en: 'eight, the number eight, splitting to two sides (original sense)'
    },
    componentMeaning: {
      vi: 'Gợi sự chia tách, mở ra hai phía (như trong 分). Trong 六, 具, 共, 兵 chỉ là một phần hình dạng.',
      en: 'Suggests splitting or opening to both sides (as in 分). In 六, 具, 共 and 兵 it is only part of the shape.'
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
      vi: 'Là khung bao phía trên và hai bên. Trong 内 gợi không gian bên trong. Trong 円, 再, 冊 chỉ là một phần hình dạng.',
      en: 'A frame over the top and both sides. In 内 it suggests the space inside. In 円, 再 and 冊 it is only part of the shape.'
    }
  },
  {
    number: 14,
    char: '冖',
    strokes: 2,
    hanViet: 'mịch',
    meaning: {
      vi: 'khăn trùm, vải phủ, che phủ từ phía trên',
      en: 'cloth cover, covering from above'
    },
    componentMeaning: {
      vi: 'Thường gợi sự che phủ, trùm lên từ trên (như trong 冠). Trong 写 nó là dạng rút gọn của 宀.',
      en: 'Usually suggests covering from above (as in 冠). In 写 it is a shortened 宀.'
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
      vi: 'Thường liên quan đến băng giá, cái lạnh, sự đông cứng (như trong 冷, 凍, 冬). Trong 次 chỉ là một phần hình dạng.',
      en: 'Usually relates to ice, cold and freezing (as in 冷, 凍, 冬). In 次 it is only part of the shape.'
    }
  },
  {
    number: 16,
    char: '几',
    strokes: 2,
    hanViet: 'kỷ',
    meaning: {
      vi: 'cái bàn nhỏ thấp, chỗ tựa tay khi ngồi',
      en: 'small low table, armrest'
    },
    componentMeaning: {
      vi: 'Gợi cái bàn nhỏ, chỗ tựa (như trong 机, 処). Gợi âm trong 飢, 肌. Trong 凡 chỉ là một phần hình dạng.',
      en: 'Suggests a small table or a rest (as in 机, 処). Hints at sound in 飢 and 肌. In 凡 it is only part of the shape.'
    }
  },
  {
    number: 17,
    char: '凵',
    strokes: 2,
    hanViet: 'khảm',
    meaning: {
      vi: 'hố trũng, chỗ lõm xuống, vật chứa mở phía trên',
      en: 'pit, hollow, container open at the top'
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
    variantNotes: {
      刂: {
        vi: 'bên phải chữ',
        en: 'on the right of a kanji'
      }
    },
    strokes: 2,
    hanViet: 'đao',
    meaning: {
      vi: 'con dao, cây đao, thanh kiếm, lưỡi dao',
      en: 'knife, sword, blade'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến dao kiếm, việc cắt, chia, khắc (như trong 切, 分, 割, 刻).',
      en: 'Usually relates to blades, cutting, dividing and carving (as in 切, 分, 割, 刻).'
    }
  },
  {
    number: 19,
    char: '力',
    strokes: 2,
    hanViet: 'lực',
    meaning: {
      vi: 'sức mạnh, sức lực, năng lực, nỗ lực',
      en: 'strength, power, ability, effort'
    },
    componentMeaning: {
      vi: 'Thường gợi sức lực, sự gắng sức (như trong 助, 動, 男).',
      en: 'Usually suggests strength and effort (as in 助, 動, 男).'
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
      vi: 'Thường gợi sự bao bọc, gói lại, ôm lấy (như trong 包).',
      en: 'Usually suggests wrapping, bundling or embracing (as in 包).'
    }
  },
  {
    number: 21,
    char: '匕',
    strokes: 2,
    hanViet: 'chủy',
    meaning: {
      vi: 'cái thìa, cái muỗng, dao găm',
      en: 'spoon, dagger'
    },
    componentMeaning: {
      vi: 'Trong 旨 là cái thìa. Trong 化, 北, 死 vốn là hình người: 化 là người lộn ngược (đổi dạng), 北 là hai người quay lưng vào nhau.',
      en: 'In 旨 it is a spoon. In 化, 北 and 死 it was a person: 化 shows a person turned upside down (changed), 北 two people back to back.'
    }
  },
  {
    number: 22,
    char: '匚',
    strokes: 2,
    hanViet: 'phương',
    meaning: {
      vi: 'cái hộp, cái tráp đựng đồ, khung vuông mở bên phải',
      en: 'box, chest for holding things, square frame open to the right'
    },
    componentMeaning: {
      vi: 'Gợi cái hộp, vật chứa (như trong 匠: hộp đựng rìu của người thợ).',
      en: "Suggests a box or container (as in 匠: the box holding a craftsman's axe)."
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
      vi: 'Thường gợi sự che khuất, cất giấu (như trong 匿, 区).',
      en: 'Usually suggests hiding or keeping out of sight (as in 匿, 区).'
    }
  },
  {
    number: 24,
    char: '十',
    strokes: 2,
    hanViet: 'thập',
    meaning: {
      vi: 'mười, số mười, đầy đủ, trọn vẹn, hình chữ thập',
      en: 'ten, the number ten, complete, a cross shape'
    },
    componentMeaning: {
      vi: 'Gợi số mười, số nhiều, sự gom đủ (như trong 計, 協). Gợi âm trong 針, 汁. Trong 午, 半, 南, 早 chỉ là một phần hình dạng.',
      en: 'Suggests ten, many, or gathering in full (as in 計, 協). Hints at sound in 針 and 汁. In 午, 半, 南 and 早 it is only part of the shape.'
    }
  },
  {
    number: 25,
    char: '卜',
    strokes: 2,
    hanViet: 'bốc',
    meaning: {
      vi: 'xem bói, bói toán, vết nứt trên mai rùa khi bói (hình gốc của chữ)',
      en: 'divination, fortune-telling, a crack in a turtle shell read as an omen (original pictograph)'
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
    variantNotes: {
      '⺋': {
        vi: 'phía dưới chữ',
        en: 'at the bottom of a kanji'
      }
    },
    strokes: 2,
    hanViet: 'tiết',
    meaning: {
      vi: 'người quỳ, ấn tín, thẻ làm tin, đốt của cây tre (nghĩa của tên gọi Tiết)',
      en: 'kneeling person, seal or tally used as a token, bamboo joint (the ふし in its Japanese name, ふしづくり)'
    },
    componentMeaning: {
      vi: 'Thường là hình người quỳ (như trong 印, 即, 危). Trong 卵 chỉ là một phần hình dạng.',
      en: 'Usually a kneeling person (as in 印, 即, 危). In 卵 it is only part of the shape.'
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
      vi: 'Thường chỉ vách đá, sườn núi, chỗ trú dưới mái đá (như trong 原, 岸, 厚). Trong 圧, 灰 chỉ là một phần hình dạng.',
      en: 'Usually refers to a cliff, a mountainside, or a shelter under an overhanging rock (as in 原, 岸, 厚). In 圧 and 灰 it is only part of the shape.'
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
      vi: 'Mang nghĩa riêng tư trong 私 và 公 (公 là trái với riêng tư). Ở các chữ khác (去, 参, 台, 広) chỉ là một phần hình dạng.',
      en: 'Means private in 私 and 公 (公 is the opposite of private). In others (去, 参, 台, 広) it is only part of the shape.'
    }
  },
  {
    number: 29,
    char: '又',
    strokes: 2,
    hanViet: 'hựu',
    meaning: {
      vi: 'lại, một lần nữa, thêm nữa, bàn tay phải (hình gốc của chữ)',
      en: 'again, once more, moreover, right hand (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường là bàn tay, việc cầm nắm (như trong 取, 受, 友). Khi ghép chữ hầu như không mang nghĩa lặp lại.',
      en: 'Usually a hand, or holding and taking (as in 取, 受, 友). As a part it almost never means again.'
    }
  },
  {
    number: 30,
    char: '口',
    strokes: 3,
    hanViet: 'khẩu',
    meaning: {
      vi: 'cái miệng, cửa ra vào, chỗ mở, nhân khẩu (số người)',
      en: 'mouth, entrance, opening, number of people'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến miệng và việc của miệng như ăn, nói, kêu, thở (như trong 味, 呼, 吸, 唱). Ở một số chữ nó là hình đồ vật hay ô cửa (品, 器, 向).',
      en: 'Usually relates to the mouth and what it does, such as eating, speaking, calling and breathing (as in 味, 呼, 吸, 唱). In some kanji it pictures an object or a window (品, 器, 向).'
    }
  },
  {
    number: 31,
    char: '囗',
    strokes: 3,
    hanViet: 'vi',
    meaning: {
      vi: 'vây quanh, bao kín bốn phía, ranh giới bao quanh',
      en: 'surround, enclose on all four sides, the boundary around something'
    },
    componentMeaning: {
      vi: 'Gợi sự bao quanh, vùng có ranh giới (như trong 国, 園, 囲, 囚). Trong 四, 回 chỉ là hình dạng.',
      en: 'Suggests surrounding or an area with a boundary (as in 国, 園, 囲, 囚). In 四 and 回 it is only a shape.'
    }
  },
  {
    number: 32,
    char: '土',
    strokes: 3,
    hanViet: 'thổ',
    meaning: {
      vi: 'đất, đất đai, mặt đất',
      en: 'earth, soil, ground'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến đất đai, địa hình, nơi chốn, công trình đắp bằng đất (như trong 地, 場, 坂, 城).',
      en: 'Usually relates to land, terrain, places, or things built of earth (as in 地, 場, 坂, 城).'
    }
  },
  {
    number: 33,
    char: '士',
    strokes: 3,
    hanViet: 'sĩ',
    meaning: {
      vi: 'kẻ sĩ, người có học, võ sĩ (samurai), người đàn ông',
      en: 'scholar, learned man, warrior (samurai), man'
    },
    componentMeaning: {
      vi: 'Gợi người đàn ông, kẻ sĩ (như trong 壮). Trong 仕 bộ này gợi âm. Trong 売, 声 chỉ là hình dạng còn lại sau khi chữ được giản hóa.',
      en: 'Suggests a man or a scholar (as in 壮). In 仕 it hints at sound. In 売 and 声 it is only a shape left by simplification.'
    }
  },
  {
    number: 34,
    char: '夂',
    strokes: 3,
    hanViet: 'truy',
    meaning: {
      vi: 'theo sau, đến sau, bàn chân hướng xuống (hình gốc của chữ)',
      en: 'follow behind, arrive after, a foot pointing down (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường là bàn chân đang bước tới hoặc đi sau (như trong 各, 後). Trong 変 chỉ là một phần hình dạng.',
      en: 'Usually a foot arriving or lagging behind (as in 各, 後). In 変 it is only part of the shape.'
    }
  },
  {
    number: 35,
    char: '夊',
    strokes: 3,
    hanViet: 'tuy',
    meaning: {
      vi: 'đi chậm, lê bước',
      en: "walk slowly, drag one's feet"
    },
    componentMeaning: {
      vi: 'Gợi bàn chân, bước đi chậm (như trong 夏). Trong kanji tiếng Nhật ngày nay viết giống 夂.',
      en: "Suggests a foot or slow steps (as in 夏). In today's Japanese kanji it is written like 夂."
    }
  },
  {
    number: 36,
    char: '夕',
    strokes: 3,
    hanViet: 'tịch',
    meaning: {
      vi: 'buổi chiều tối, hoàng hôn, đêm, trăng lưỡi liềm (hình gốc của chữ)',
      en: 'evening, dusk, night, crescent moon (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến buổi tối, ban đêm (như trong 夜, 夢, 名).',
      en: 'Usually relates to evening and night (as in 夜, 夢, 名).'
    }
  },
  {
    number: 37,
    char: '大',
    strokes: 3,
    hanViet: 'đại',
    meaning: {
      vi: 'to lớn, rộng lớn, vĩ đại, người đứng dang tay chân (hình gốc của chữ)',
      en: 'big, wide, great, a person standing with arms and legs spread (original pictograph)'
    },
    componentMeaning: {
      vi: 'Gợi sự to lớn (như trong 太), hoặc là hình người đứng dang tay (như trong 天, 夫, 央).',
      en: 'Suggests bigness (as in 太), or pictures a person standing with arms spread (as in 天, 夫, 央).'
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
      vi: 'Thường liên quan đến phụ nữ, quan hệ gia đình và hôn nhân, họ tộc (như trong 姉, 妻, 婚, 姓), đôi khi gợi âm (như trong 如).',
      en: 'Usually relates to women, family and marriage ties, or clans (as in 姉, 妻, 婚, 姓), and sometimes hints at sound (as in 如).'
    }
  },
  {
    number: 39,
    char: '子',
    strokes: 3,
    hanViet: 'tử',
    meaning: {
      vi: 'con, trẻ con, con cái, hạt giống, bậc thầy (như Khổng Tử)',
      en: 'child, kid, offspring, seed, master (a title, as for Confucius)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến trẻ em, con cháu (như trong 孫, 孝, 学, 好), và gợi âm trong 字.',
      en: 'Usually relates to children and descendants (as in 孫, 孝, 学, 好), and hints at sound in 字.'
    }
  },
  {
    number: 40,
    char: '宀',
    strokes: 3,
    hanViet: 'miên',
    meaning: {
      vi: 'mái nhà, ngôi nhà',
      en: 'roof, house'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến nhà cửa, nơi ở, không gian trong nhà (như trong 家, 室, 宿, 安).',
      en: 'Usually relates to houses, dwellings and indoor space (as in 家, 室, 宿, 安).'
    }
  },
  {
    number: 41,
    char: '寸',
    strokes: 3,
    hanViet: 'thốn',
    meaning: {
      vi: 'tấc (đơn vị đo độ dài, khoảng 3 cm), một chút, chỗ bắt mạch ở cổ tay (nghĩa gốc)',
      en: 'an old unit of length (about 3 cm), a little, the pulse point on the wrist (original sense)'
    },
    componentMeaning: {
      vi: 'Thường là bàn tay, việc làm bằng tay (như trong 射, 導, 対), đôi khi gợi phép tắc, chừng mực, và gợi âm trong 村.',
      en: 'Usually a hand or handwork (as in 射, 導, 対), sometimes rules and measure, and hints at sound in 村.'
    }
  },
  {
    number: 42,
    char: '小',
    variants: ['⺌'],
    variantNotes: {
      '⺌': {
        vi: 'phía trên chữ',
        en: 'at the top of a kanji'
      }
    },
    strokes: 3,
    hanViet: 'tiểu',
    meaning: {
      vi: 'nhỏ, bé, ít ỏi',
      en: 'small, little, slight'
    },
    componentMeaning: {
      vi: 'Gợi sự nhỏ, ít (như trong 少). Trong 京, 原 chỉ là một phần hình dạng.',
      en: 'Suggests smallness or a small amount (as in 少). In 京 and 原 it is only part of the shape.'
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
      vi: 'Gợi chân què, ống chân cong. Trong kanji thường dùng chỉ gặp ở 就, viết thành 尤 (thêm một chấm) và chỉ là một phần hình dạng.',
      en: 'Suggests a lame leg or a bent shin. In common kanji it appears only in 就, written 尤 (with an added dot), and only as part of the shape.'
    }
  },
  {
    number: 44,
    char: '尸',
    strokes: 3,
    hanViet: 'thi',
    meaning: {
      vi: 'xác chết, thi thể, hình người nằm (hình gốc của chữ)',
      en: 'corpse, dead body, a person lying down (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến thân thể, tư thế con người (như trong 尾, 居, 尻), hoặc là mái nhà, nơi ở (như trong 屋, 層).',
      en: 'Usually relates to the body and posture (as in 尾, 居, 尻), or is a roof or dwelling (as in 屋, 層).'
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
      vi: 'Gợi sự nảy mầm, cây non (như trong 屯). Ít gặp trong kanji thông dụng.',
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
      vi: 'Thường liên quan đến núi non, địa hình cao, đá, đảo (như trong 岩, 岸, 島, 峠).',
      en: 'Usually relates to mountains, high ground, rocks and islands (as in 岩, 岸, 島, 峠).'
    }
  },
  {
    number: 47,
    char: '巛',
    variants: ['川'],
    variantNotes: {
      川: {
        vi: 'dạng viết thường gặp',
        en: 'the usual written form'
      }
    },
    strokes: 3,
    hanViet: 'xuyên',
    meaning: {
      vi: 'sông ngòi, dòng nước chảy, suối',
      en: 'rivers and streams, flowing water, brook'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến sông suối, dòng chảy (như trong 州, 災). Gợi âm trong 順, 訓.',
      en: 'Usually relates to rivers, streams and flowing water (as in 州, 災). Hints at sound in 順 and 訓.'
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
      vi: 'Hầu như chỉ gợi âm (như trong 記, 紀, 起, 忌). Trong 配, 巻 chỉ là một phần hình dạng.',
      en: 'Almost only hints at sound (as in 記, 紀, 起, 忌). In 配 and 巻 it is only part of the shape.'
    }
  },
  {
    number: 50,
    char: '巾',
    strokes: 3,
    hanViet: 'cân',
    meaning: {
      vi: 'cái khăn, mảnh vải',
      en: 'cloth, towel, piece of fabric'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến vải, khăn, đồ dệt, màn rèm (như trong 布, 帯, 帽, 幕). Trong 市, 師 chỉ là một phần hình dạng.',
      en: 'Usually relates to cloth, towels, textiles and curtains (as in 布, 帯, 帽, 幕). In 市 and 師 it is only part of the shape.'
    }
  },
  {
    number: 51,
    char: '干',
    strokes: 3,
    hanViet: 'can',
    meaning: {
      vi: 'phơi khô, khô cạn, can dự vào, cái khiên (nghĩa gốc), thiên can',
      en: 'dry, dry up, meddle, shield (original sense), the ten old calendar signs (heavenly stems)'
    },
    componentMeaning: {
      vi: 'Chủ yếu gợi âm (như trong 汗, 刊, 肝, 幹, 軒). Trong 平, 年, 幸 chỉ là một phần hình dạng.',
      en: 'Mostly hints at sound (as in 汗, 刊, 肝, 幹, 軒). In 平, 年 and 幸 it is only part of the shape.'
    }
  },
  {
    number: 52,
    char: '幺',
    strokes: 3,
    hanViet: 'yêu',
    meaning: {
      vi: 'nhỏ bé, sợi tơ mảnh (hình gốc của chữ)',
      en: 'tiny, a fine silk thread (original pictograph)'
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
      vi: 'nhà dựa vào vách núi (nghĩa gốc), mái hiên, nhà lớn',
      en: 'a house built against a cliff (original sense), eaves, large building'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến nhà cửa, công trình có mái (như trong 店, 庫, 庭, 府). Trong 応 chỉ là một phần hình dạng.',
      en: 'Usually relates to houses and roofed buildings (as in 店, 庫, 庭, 府). In 応 it is only part of the shape.'
    }
  },
  {
    number: 54,
    char: '廴',
    strokes: 3,
    hanViet: 'dẫn',
    meaning: {
      vi: 'bước dài, đi xa',
      en: 'long stride, go far'
    },
    componentMeaning: {
      vi: 'Gợi sự bước đi, kéo dài ra (như trong 延). Gặp cả trong 建, 廷.',
      en: 'Suggests walking on or stretching out (as in 延). Also seen in 建 and 廷.'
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
      vi: 'Là hình hai bàn tay nâng, cầm, dâng (như trong 弄, 算).',
      en: 'Two hands lifting, holding or offering (as in 弄, 算).'
    }
  },
  {
    number: 56,
    char: '弋',
    strokes: 3,
    hanViet: 'dặc',
    meaning: {
      vi: 'mũi tên buộc dây để bắn chim, cái cọc gỗ',
      en: 'arrow with a cord tied to it for shooting birds, wooden stake'
    },
    componentMeaning: {
      vi: 'Hầu như chỉ gợi âm (như trong 式, 代).',
      en: 'Almost only hints at sound (as in 式, 代).'
    }
  },
  {
    number: 57,
    char: '弓',
    strokes: 3,
    hanViet: 'cung',
    meaning: {
      vi: 'cây cung (bắn tên), hình cung',
      en: 'bow (for arrows), arc'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cung tên, sự kéo căng, hình cong (như trong 引, 張, 弾, 弦). Trong 弟 chỉ là một phần hình dạng.',
      en: 'Usually relates to bows, drawing tight, or curved shapes (as in 引, 張, 弾, 弦). In 弟 it is only part of the shape.'
    }
  },
  {
    number: 58,
    char: '彐',
    strokes: 3,
    hanViet: 'kệ',
    meaning: {
      vi: 'đầu con lợn, đầu con nhím',
      en: "pig's head, hedgehog's head"
    },
    componentMeaning: {
      vi: 'Thường là hình bàn tay (như trong 雪, 急). Trong 彙 là đầu con thú. Trong 当 chỉ là một phần hình dạng.',
      en: "Usually a hand (as in 雪, 急). In 彙 it is an animal's head. In 当 it is only part of the shape."
    }
  },
  {
    number: 59,
    char: '彡',
    strokes: 3,
    hanViet: 'sam',
    meaning: {
      vi: 'nét vẽ trang trí, hoa văn, lông tóc',
      en: 'decorative strokes, pattern, hair or bristles'
    },
    componentMeaning: {
      vi: 'Thường gợi hình dáng, hoa văn, màu sắc, cái bóng (như trong 形, 彩, 彫, 影). Gợi âm trong 杉.',
      en: 'Usually suggests shape, pattern, color or shadow (as in 形, 彩, 彫, 影). Hints at sound in 杉.'
    }
  },
  {
    number: 60,
    char: '彳',
    strokes: 3,
    hanViet: 'xích',
    meaning: {
      vi: 'bước ngắn, bước chân trái, nửa ngã tư đường (hình gốc của chữ)',
      en: 'short step, step with the left foot, half of a crossroads (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến việc đi lại, đường sá (như trong 往, 径, 徒, 待, 後).',
      en: 'Usually relates to going about and roads (as in 往, 径, 徒, 待, 後).'
    }
  },
  {
    number: 61,
    char: '心',
    variants: ['忄', '㣺'],
    variantNotes: {
      忄: {
        vi: 'bên trái chữ',
        en: 'on the left of a kanji'
      },
      㣺: {
        vi: 'phía dưới chữ',
        en: 'at the bottom of a kanji'
      }
    },
    strokes: 4,
    hanViet: 'tâm',
    meaning: {
      vi: 'trái tim, tấm lòng, tâm trí, tinh thần, trung tâm',
      en: 'heart, feelings, mind, spirit, center'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến tình cảm, cảm xúc, suy nghĩ (như trong 思, 悲, 感, 忘). Trong 必 chỉ là một phần hình dạng.',
      en: 'Usually relates to feelings, emotions and thoughts (as in 思, 悲, 感, 忘). In 必 it is only part of the shape.'
    }
  },
  {
    number: 62,
    char: '戈',
    strokes: 4,
    hanViet: 'qua',
    meaning: {
      vi: 'cây qua (vũ khí cổ có lưỡi ngang), chiến tranh, binh đao',
      en: 'halberd (an old weapon with a side blade), war, fighting'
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
      vi: 'cửa một cánh, cửa nhà, hộ gia đình',
      en: 'single-leaf door, house door, household'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cửa, nhà, phòng (như trong 扉, 房, 戻). Gợi âm trong 雇. Trong 肩 chỉ là một phần hình dạng.',
      en: 'Usually relates to doors, houses and rooms (as in 扉, 房, 戻). Hints at sound in 雇. In 肩 it is only part of the shape.'
    }
  },
  {
    number: 64,
    char: '手',
    variants: ['扌'],
    variantNotes: {
      扌: {
        vi: 'bên trái chữ',
        en: 'on the left of a kanji'
      }
    },
    strokes: 4,
    hanViet: 'thủ',
    meaning: {
      vi: 'bàn tay, cánh tay, người làm một nghề (như ca sĩ, tài xế)',
      en: 'hand, arm, a person who does a certain job (such as a singer or driver)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến việc làm bằng tay như cầm, đánh, đẩy, ném (như trong 持, 打, 押, 投). Trong 才 chỉ là một phần hình dạng.',
      en: 'Usually relates to things the hand does, such as holding, hitting, pushing and throwing (as in 持, 打, 押, 投). In 才 it is only part of the shape.'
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
      vi: 'Vừa gợi cành nhánh, sự chia nhánh, vừa gợi âm (như trong 枝, 肢, 岐). Trong 技 chỉ gợi âm.',
      en: 'Suggests a branch or branching off and hints at sound too (as in 枝, 肢, 岐). In 技 it only hints at sound.'
    }
  },
  {
    number: 66,
    char: '攴',
    variants: ['攵'],
    variantNotes: {
      攵: {
        vi: 'bên phải chữ',
        en: 'on the right of a kanji'
      }
    },
    strokes: 4,
    hanViet: 'phộc',
    meaning: {
      vi: 'đánh khẽ, gõ nhẹ, tay cầm gậy (hình gốc của chữ)',
      en: 'tap lightly, knock, a hand holding a stick (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường gợi hành động tác động lên người hoặc vật: đánh, sửa đổi, dạy dỗ, chăn dắt (như trong 攻, 改, 教, 牧).',
      en: 'Usually suggests acting on someone or something: striking, correcting, teaching, herding (as in 攻, 改, 教, 牧).'
    }
  },
  {
    number: 67,
    char: '文',
    strokes: 4,
    hanViet: 'văn',
    meaning: {
      vi: 'chữ viết, văn chương, hoa văn, văn hóa',
      en: 'writing, literature, pattern, culture'
    },
    componentMeaning: {
      vi: 'Gợi hoa văn (như trong 紋, 斑), và gợi âm trong 紋, 蚊. Trong 対 chỉ là một phần hình dạng.',
      en: 'Suggests a pattern (as in 紋, 斑), and hints at sound in 紋 and 蚊. In 対 it is only part of the shape.'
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
      vi: 'cái rìu, cân (đơn vị đo khối lượng, khoảng 600 g)',
      en: 'axe, a unit of weight (kin, about 600 g)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến rìu, việc chặt, cắt (như trong 新, 断, 折, 析), và gợi âm trong 近, 祈.',
      en: 'Usually relates to axes, chopping and cutting (as in 新, 断, 折, 析), and hints at sound in 近 and 祈.'
    }
  },
  {
    number: 70,
    char: '方',
    strokes: 4,
    hanViet: 'phương',
    meaning: {
      vi: 'phương hướng, phía, hình vuông, cách làm',
      en: 'direction, side, square, way of doing'
    },
    componentMeaning: {
      vi: 'Ở bên trái các chữ như 旅, 族, 旗 là hình lá cờ. Ở các chữ khác chủ yếu gợi âm (như trong 放, 訪, 防).',
      en: 'On the left of kanji such as 旅, 族 and 旗 it pictures a flag. Elsewhere it mostly hints at sound (as in 放, 訪, 防).'
    }
  },
  {
    number: 71,
    char: '无',
    variants: ['旡'],
    variantNotes: {
      旡: {
        vi: 'bên phải chữ',
        en: 'on the right of a kanji'
      }
    },
    strokes: 4,
    hanViet: 'vô',
    meaning: {
      vi: 'không có, hư không, nghẹn hơi (nghĩa cổ)',
      en: 'nothing, not having, choking (old sense)'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của 既, viết thành 旡, và không mang nghĩa phủ định.',
      en: 'In common kanji it heads only 既, written 旡, and does not mean negation.'
    }
  },
  {
    number: 72,
    char: '日',
    strokes: 4,
    hanViet: 'nhật',
    meaning: {
      vi: 'mặt trời, ban ngày, ngày, ánh nắng',
      en: 'sun, daytime, day, sunlight'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến mặt trời, ánh sáng, thời tiết, ngày giờ (như trong 明, 晴, 暑, 時). Trong 東, 者 chỉ là một phần hình dạng.',
      en: 'Usually relates to the sun, light, weather, days and hours (as in 明, 晴, 暑, 時). In 東 and 者 it is only part of the shape.'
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
      vi: 'Trong các kanji thường dùng (書, 最, 曲, 更) chỉ là một phần hình dạng, không mang nghĩa nói.',
      en: 'In common kanji (書, 最, 曲, 更) it is only part of the shape and does not mean saying.'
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
      vi: 'Gợi mặt trăng, tháng, thời gian (như trong 期, 望, 朗, 明). Trong 服, 朕 vốn là hình con thuyền. Nhiều chữ có 月 bên trái hoặc ở dưới (⺼, như 肝, 腕, 胃) thực chất là biến thể của bộ Nhục 肉 và chỉ bộ phận cơ thể.',
      en: 'Suggests the moon, months and time (as in 期, 望, 朗, 明). In 服 and 朕 it was originally a picture of a boat. Many kanji with 月 on the left or bottom (⺼, as in 肝, 腕, 胃) actually use a form of 肉 (meat) and relate to body parts.'
    }
  },
  {
    number: 75,
    char: '木',
    strokes: 4,
    hanViet: 'mộc',
    meaning: {
      vi: 'cây, cây cối, gỗ',
      en: 'tree, wood, timber'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cây cối, rừng, gỗ, đồ làm bằng gỗ (như trong 林, 枝, 板, 机, 橋). Trong 東, 来 chỉ là một phần hình dạng.',
      en: 'Usually relates to trees, forests, wood and wooden objects (as in 林, 枝, 板, 机, 橋). In 東 and 来 it is only part of the shape.'
    }
  },
  {
    number: 76,
    char: '欠',
    strokes: 4,
    hanViet: 'khiếm',
    meaning: {
      vi: 'thiếu, khuyết, ngáp, người há to miệng (hình gốc của chữ)',
      en: 'lack, be missing, yawn, a person with mouth wide open (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường gợi miệng há ra, hơi thở (như trong 歌, 飲, 吹). Khi ghép chữ hầu như không mang nghĩa thiếu.',
      en: 'Usually suggests an open mouth or breath (as in 歌, 飲, 吹). As a part it almost never means lacking.'
    }
  },
  {
    number: 77,
    char: '止',
    strokes: 4,
    hanViet: 'chỉ',
    meaning: {
      vi: 'dừng lại, ngừng, bàn chân (hình gốc của chữ)',
      en: 'stop, halt, foot (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường là bàn chân, việc bước đi hoặc dừng lại (như trong 歩, 武, 企). Gợi âm trong 祉.',
      en: 'Usually a foot, walking or stopping (as in 歩, 武, 企). Hints at sound in 祉.'
    }
  },
  {
    number: 78,
    char: '歹',
    strokes: 4,
    hanViet: 'đãi, ngạt',
    meaning: {
      vi: 'xương người chết còn sót lại (nghĩa gốc), xấu xa, tồi tệ',
      en: 'skeletal remains (original sense), bad, wicked'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cái chết, sự tàn phá (như trong 死, 残, 殉).',
      en: 'Usually relates to death and ruin (as in 死, 残, 殉).'
    }
  },
  {
    number: 79,
    char: '殳',
    strokes: 4,
    hanViet: 'thù',
    meaning: {
      vi: 'binh khí dài bằng tre hoặc gỗ, tay cầm gậy đánh (hình gốc của chữ)',
      en: 'long weapon of bamboo or wood, a hand striking with a stick (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường gợi việc đánh, đập, dùng tay cầm dụng cụ (như trong 殴, 殺, 投).',
      en: 'Usually suggests striking, or a hand using a tool (as in 殴, 殺, 投).'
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
      vi: 'Trong kanji thường dùng không mang nghĩa cấm đoán. 母 được xếp vào bộ này vì hình dạng gần giống. Trong 毎, 毒 chỉ là một phần hình dạng.',
      en: 'In common kanji it does not mean forbidding. 母 is filed under this radical because it looks similar. In 毎 and 毒 it is only part of the shape.'
    }
  },
  {
    number: 81,
    char: '比',
    strokes: 4,
    hanViet: 'tỷ',
    meaning: {
      vi: 'so sánh, xếp cạnh nhau, hai người đứng sát nhau (hình gốc của chữ)',
      en: 'compare, set side by side, two people standing close together (original pictograph)'
    },
    componentMeaning: {
      vi: 'Gợi nhiều người đứng cạnh nhau (như trong 皆). Gợi âm trong 批, 陛.',
      en: 'Suggests people standing side by side (as in 皆). Hints at sound in 批 and 陛.'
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
      vi: 'Gợi lông, tóc (như trong 尾). Gợi âm trong 耗.',
      en: 'Suggests fur or hair (as in 尾). Hints at sound in 耗.'
    }
  },
  {
    number: 83,
    char: '氏',
    strokes: 4,
    hanViet: 'thị',
    meaning: {
      vi: 'họ (trong họ tên), dòng họ, thị tộc, ông, bà (gọi kèm sau họ tên)',
      en: 'family name, clan, Mr. or Ms. (after a name)'
    },
    componentMeaning: {
      vi: 'Gợi âm trong 紙. Trong 民 chỉ là một phần hình dạng.',
      en: 'Hints at sound in 紙. In 民 it is only part of the shape.'
    }
  },
  {
    number: 84,
    char: '气',
    strokes: 4,
    hanViet: 'khí',
    meaning: {
      vi: 'hơi nước, làn hơi bốc lên, không khí',
      en: 'steam, rising vapor, air'
    },
    componentMeaning: {
      vi: 'Gợi hơi, khí (như trong 気, 汽).',
      en: 'Suggests vapor or air (as in 気, 汽).'
    }
  },
  {
    number: 85,
    char: '水',
    variants: ['氵', '氺'],
    variantNotes: {
      氵: {
        vi: 'bên trái chữ',
        en: 'on the left of a kanji'
      },
      氺: {
        vi: 'phía dưới chữ',
        en: 'at the bottom of a kanji'
      }
    },
    strokes: 4,
    hanViet: 'thủy',
    meaning: {
      vi: 'nước, dòng nước, chất lỏng',
      en: 'water, stream, liquid'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến nước, sông biển, ao hồ, chất lỏng và việc gắn với nước như rửa, bơi, chảy (như trong 海, 池, 油, 洗, 泳, 流).',
      en: 'Usually relates to water, rivers and seas, ponds and lakes, liquids, and things done with water such as washing, swimming and flowing (as in 海, 池, 油, 洗, 泳, 流).'
    }
  },
  {
    number: 86,
    char: '火',
    variants: ['灬'],
    variantNotes: {
      灬: {
        vi: 'phía dưới chữ',
        en: 'at the bottom of a kanji'
      }
    },
    strokes: 4,
    hanViet: 'hỏa',
    meaning: {
      vi: 'lửa, ngọn lửa, đám cháy',
      en: 'fire, flame, a blaze'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến lửa, sức nóng, việc đốt và nấu (như trong 焼, 灯, 熱, 煮). Trong 無, 為 chỉ là một phần hình dạng.',
      en: 'Usually relates to fire, heat, burning and cooking (as in 焼, 灯, 熱, 煮). In 無 and 為 it is only part of the shape.'
    }
  },
  {
    number: 87,
    char: '爪',
    variants: ['爫'],
    variantNotes: {
      爫: {
        vi: 'phía trên chữ',
        en: 'at the top of a kanji'
      }
    },
    strokes: 4,
    hanViet: 'trảo',
    meaning: {
      vi: 'móng tay, móng vuốt, bàn tay úp xuống (hình gốc của chữ)',
      en: 'fingernail, claw, a hand reaching down (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường là bàn tay từ trên đưa xuống để nắm, giữ (như trong 受, 妥, 印). Trong 愛 chỉ là một phần hình dạng.',
      en: 'Usually a hand reaching down to grasp or hold (as in 受, 妥, 印). In 愛 it is only part of the shape.'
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
      vi: 'Gợi người cha. Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 父.',
      en: 'Suggests a father. In common kanji it heads only 父 itself.'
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
      vi: 'Gợi các nét đan chéo nhau (như trong 爽).',
      en: 'Suggests strokes crossing each other (as in 爽).'
    }
  },
  {
    number: 90,
    char: '爿',
    variants: ['丬'],
    variantNotes: {
      丬: {
        vi: 'bên trái chữ',
        en: 'on the left of a kanji'
      }
    },
    strokes: 4,
    hanViet: 'tường',
    meaning: {
      vi: 'tấm ván gỗ, mảnh gỗ xẻ, cái giường',
      en: 'wooden board, split piece of wood, bed'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ gặp ở dạng 丬 và chỉ gợi âm (như trong 将, 状, 壮).',
      en: 'In common kanji it appears only as 丬 and only hints at sound (as in 将, 状, 壮).'
    }
  },
  {
    number: 91,
    char: '片',
    strokes: 4,
    hanViet: 'phiến',
    meaning: {
      vi: 'mảnh, tấm, miếng mỏng (gỗ, giấy, đá, ...), một phía',
      en: 'piece, slab, thin sheet (of wood, paper, stone, ...), one side'
    },
    componentMeaning: {
      vi: 'Gợi vật mỏng dẹt, tấm ván (như trong 版).',
      en: 'Suggests something thin and flat, a board (as in 版).'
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
      vi: 'Chủ yếu gợi âm (như trong 芽, 雅, 邪).',
      en: 'Mostly hints at sound (as in 芽, 雅, 邪).'
    }
  },
  {
    number: 93,
    char: '牛',
    variants: ['牜'],
    variantNotes: {
      牜: {
        vi: 'bên trái chữ',
        en: 'on the left of a kanji'
      }
    },
    strokes: 4,
    hanViet: 'ngưu',
    meaning: {
      vi: 'con bò, con trâu',
      en: 'cow, ox, cattle'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến trâu bò, gia súc, con vật đem hiến tế (như trong 牧, 特, 犠, 牲).',
      en: 'Usually relates to cattle, livestock, or animals offered in sacrifice (as in 牧, 特, 犠, 牲).'
    }
  },
  {
    number: 94,
    char: '犬',
    variants: ['犭'],
    variantNotes: {
      犭: {
        vi: 'bên trái chữ',
        en: 'on the left of a kanji'
      }
    },
    strokes: 4,
    hanViet: 'khuyển',
    meaning: {
      vi: 'con chó',
      en: 'dog'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến loài chó, thú vật, săn bắn (như trong 猫, 猿, 獣, 狩).',
      en: 'Usually relates to dogs, animals and hunting (as in 猫, 猿, 獣, 狩).'
    }
  },
  {
    number: 95,
    char: '玄',
    strokes: 5,
    hanViet: 'huyền',
    meaning: {
      vi: 'màu đen sẫm, sâu xa, huyền bí',
      en: 'deep black, profound, mysterious'
    },
    componentMeaning: {
      vi: 'Gợi âm trong 弦, 舷. Trong 率 chỉ là một phần hình dạng.',
      en: 'Hints at sound in 弦 and 舷. In 率 it is only part of the shape.'
    }
  },
  {
    number: 96,
    char: '玉',
    variants: ['王'],
    variantNotes: {
      王: {
        vi: 'bên trái chữ',
        en: 'on the left of a kanji'
      }
    },
    strokes: 5,
    hanViet: 'ngọc',
    meaning: {
      vi: 'ngọc, đá quý, viên tròn',
      en: 'jade, gem, ball or bead'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến ngọc, đá quý, đồ trang sức (như trong 宝, 珠, 環). 王 đứng bên trái chữ (như 球, 理, 現) nghĩa là ngọc, không phải vua. Trong 望, 聖 chỉ là một phần hình dạng.',
      en: 'Usually relates to jade, gems and jewelry (as in 宝, 珠, 環). 王 on the left (as in 球, 理, 現) means jade, not king. In 望 and 聖 it is only part of the shape.'
    }
  },
  {
    number: 97,
    char: '瓜',
    strokes: 5,
    hanViet: 'qua',
    meaning: {
      vi: 'quả dưa, các loài dây leo có quả (dưa, bí, ...)',
      en: 'melon, climbing plants with fruit (melons, gourds, ...)'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ gợi âm (như trong 孤, 弧).',
      en: 'In common kanji it only hints at sound (as in 孤, 弧).'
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
      vi: 'ngọt, vị ngọt, ngon, cam chịu',
      en: 'sweet, sweetness, tasty, willing to accept'
    },
    componentMeaning: {
      vi: 'Gợi vị ngọt, và gợi âm trong 紺.',
      en: 'Suggests sweetness, and hints at sound in 紺.'
    }
  },
  {
    number: 100,
    char: '生',
    strokes: 5,
    hanViet: 'sinh',
    meaning: {
      vi: 'sống, sinh ra, mọc lên, tươi sống (chưa nấu), cuộc đời',
      en: 'live, be born, grow, raw or fresh, life'
    },
    componentMeaning: {
      vi: 'Gợi sự sống, sinh nở (như trong 産, 姓), và hay gợi âm (như trong 性, 星, 牲).',
      en: 'Suggests life and birth (as in 産, 姓), and often hints at sound (as in 性, 星, 牲).'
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
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 用.',
      en: 'In common kanji it heads only 用 itself.'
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
      vi: 'Thường liên quan đến ruộng đất, bờ ruộng, ranh giới (như trong 男, 町, 畑, 界, 苗). Trong 申, 由, 甲 chỉ là một phần hình dạng.',
      en: 'Usually relates to fields, field paths and boundaries (as in 男, 町, 畑, 界, 苗). In 申, 由 and 甲 it is only part of the shape.'
    }
  },
  {
    number: 103,
    char: '疋',
    variants: ['⺪'],
    variantNotes: {
      '⺪': {
        vi: 'bên trái chữ',
        en: 'on the left of a kanji'
      }
    },
    strokes: 5,
    hanViet: 'thất, sơ',
    meaning: {
      vi: 'súc vải (đơn vị đếm vải), cái chân (nghĩa cổ)',
      en: 'bolt of cloth (a counter for cloth), leg or foot (old sense)'
    },
    componentMeaning: {
      vi: 'Vốn là hình bàn chân, nhưng trong kanji thường dùng (疑, 疎) nghĩa này không còn rõ.',
      en: 'Originally a foot, but in common kanji (疑, 疎) that sense is no longer clear.'
    }
  },
  {
    number: 104,
    char: '疒',
    strokes: 5,
    hanViet: 'nạch',
    meaning: {
      vi: 'bệnh tật, đau ốm, người bệnh nằm trên giường (hình gốc của chữ)',
      en: 'illness, sickness, a sick person lying on a bed (original pictograph)'
    },
    componentMeaning: {
      vi: 'Hầu như luôn chỉ bệnh tật, cơn đau, sự mệt mỏi, vết thương (như trong 病, 痛, 疲, 痕).',
      en: 'Almost always refers to illness, pain, tiredness or wounds (as in 病, 痛, 疲, 痕).'
    }
  },
  {
    number: 105,
    char: '癶',
    strokes: 5,
    hanViet: 'bát',
    meaning: {
      vi: 'hai bàn chân bước ra, gạt sang hai bên',
      en: 'two feet stepping out, push aside'
    },
    componentMeaning: {
      vi: 'Gợi hai bàn chân bước đi, bước lên (như trong 登). Gặp cả trong 発.',
      en: 'Suggests two feet walking or stepping up (as in 登). Also seen in 発.'
    }
  },
  {
    number: 106,
    char: '白',
    strokes: 5,
    hanViet: 'bạch',
    meaning: {
      vi: 'màu trắng, sáng, rõ ràng, trong sạch, nói rõ ra',
      en: 'white, bright, clear, pure, state openly'
    },
    componentMeaning: {
      vi: 'Chủ yếu gợi âm (như trong 百, 拍, 泊, 迫, 伯). Trong 的, 皆, 習, 泉 chỉ là một phần hình dạng.',
      en: 'Mostly hints at sound (as in 百, 拍, 泊, 迫, 伯). In 的, 皆, 習 and 泉 it is only part of the shape.'
    }
  },
  {
    number: 107,
    char: '皮',
    strokes: 5,
    hanViet: 'bì',
    meaning: {
      vi: 'da, lớp vỏ bên ngoài (da người, da thú, vỏ cây, ...)',
      en: 'skin, outer layer (human skin, animal hide, tree bark, ...)'
    },
    componentMeaning: {
      vi: 'Chủ yếu gợi âm (như trong 波, 破, 彼, 被, 疲).',
      en: 'Mostly hints at sound (as in 波, 破, 彼, 被, 疲).'
    }
  },
  {
    number: 108,
    char: '皿',
    strokes: 5,
    hanViet: 'mãnh',
    meaning: {
      vi: 'cái đĩa, đồ đựng thức ăn',
      en: 'dish, plate, food vessel'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến đĩa, chậu, khay và việc đựng đồ ăn (như trong 盆, 盤, 盛).',
      en: 'Usually relates to dishes, basins and trays, and to holding food (as in 盆, 盤, 盛).'
    }
  },
  {
    number: 109,
    char: '目',
    strokes: 5,
    hanViet: 'mục',
    meaning: {
      vi: 'con mắt, thị lực, mục (trong danh sách)',
      en: 'eye, eyesight, item (in a list)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến mắt, việc nhìn, ngủ (như trong 眼, 看, 眠, 睡). Trong 県, 着, 具 chỉ là một phần hình dạng.',
      en: 'Usually relates to the eyes, looking and sleeping (as in 眼, 看, 眠, 睡). In 県, 着 and 具 it is only part of the shape.'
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
      vi: 'Gợi âm trong 務. Gặp cả trong 柔.',
      en: 'Hints at sound in 務. Also seen in 柔.'
    }
  },
  {
    number: 111,
    char: '矢',
    strokes: 5,
    hanViet: 'thỉ',
    meaning: {
      vi: 'mũi tên',
      en: 'arrow'
    },
    componentMeaning: {
      vi: 'Gợi mũi tên (như trong 医, 族, 矯). Trong 知, 短 nghĩa này không còn rõ.',
      en: 'Suggests an arrow (as in 医, 族, 矯). In 知 and 短 that sense is no longer clear.'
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
      vi: 'Thường liên quan đến đá, cát sỏi, vật cứng, việc mài, nghiền (như trong 岩, 砂, 硬, 研, 磨).',
      en: 'Usually relates to stones, sand and gravel, hard things, or grinding and crushing (as in 岩, 砂, 硬, 研, 磨).'
    }
  },
  {
    number: 113,
    char: '示',
    variants: ['礻'],
    variantNotes: {
      礻: {
        vi: 'bên trái chữ',
        en: 'on the left of a kanji'
      }
    },
    strokes: 5,
    hanViet: 'thị, kỳ',
    meaning: {
      vi: 'chỉ ra, cho thấy, bàn thờ thần (hình gốc của chữ)',
      en: 'show, point out, an altar to the gods (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến thần linh, cúng tế, lễ nghi, phúc họa (như trong 神, 社, 祭, 礼, 福, 祝). Trong 票 chỉ là một phần hình dạng.',
      en: 'Usually relates to gods, offerings, rites, and good or bad fortune (as in 神, 社, 祭, 礼, 福, 祝). In 票 it is only part of the shape.'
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
      vi: 'Không làm bộ thủ của kanji thường dùng nào.',
      en: 'Heads no common kanji.'
    }
  },
  {
    number: 115,
    char: '禾',
    strokes: 5,
    hanViet: 'hòa',
    meaning: {
      vi: 'cây lúa, ngũ cốc, cây lương thực',
      en: 'rice plant, grain, crops'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến lúa, ngũ cốc, mùa màng, thuế nộp bằng thóc (như trong 秋, 稲, 種, 税). Gợi âm trong 和.',
      en: 'Usually relates to rice, grain, harvests, or taxes paid in grain (as in 秋, 稲, 種, 税). Hints at sound in 和.'
    }
  },
  {
    number: 116,
    char: '穴',
    strokes: 5,
    hanViet: 'huyệt',
    meaning: {
      vi: 'cái lỗ, cái hang, cái hố',
      en: 'hole, cave, pit'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cái lỗ, hang hốc, khoảng trống (như trong 空, 窓, 窟).',
      en: 'Usually relates to holes, caves or empty space (as in 空, 窓, 窟).'
    }
  },
  {
    number: 117,
    char: '立',
    strokes: 5,
    hanViet: 'lập',
    meaning: {
      vi: 'đứng, đứng dậy, dựng lên, lập ra',
      en: 'stand, stand up, set up, establish'
    },
    componentMeaning: {
      vi: 'Gợi tư thế đứng (như trong 位, 端). Gợi âm trong 粒. Trong 章, 童, 親, 新 chỉ là một phần hình dạng.',
      en: 'Suggests standing (as in 位, 端). Hints at sound in 粒. In 章, 童, 親 and 新 it is only part of the shape.'
    }
  },
  {
    number: 118,
    char: '竹',
    variants: ['⺮'],
    variantNotes: {
      '⺮': {
        vi: 'phía trên chữ',
        en: 'at the top of a kanji'
      }
    },
    strokes: 6,
    hanViet: 'trúc',
    meaning: {
      vi: 'cây tre, cây trúc, đồ làm bằng tre',
      en: 'bamboo, things made of bamboo'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến tre trúc, đồ làm bằng tre như hộp, sáo, bút, và thẻ tre để viết (như trong 箱, 笛, 筆, 簡).',
      en: 'Usually relates to bamboo, things made of it such as boxes, flutes and brushes, and bamboo slips for writing (as in 箱, 笛, 筆, 簡).'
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
      vi: 'Thường liên quan đến gạo, lương thực, bột, hạt nhỏ (như trong 粉, 粒, 糖, 料). Gợi âm trong 迷.',
      en: 'Usually relates to rice, food, flour and small grains (as in 粉, 粒, 糖, 料). Hints at sound in 迷.'
    }
  },
  {
    number: 120,
    char: '糸',
    strokes: 6,
    hanViet: 'mịch',
    meaning: {
      vi: 'sợi chỉ, sợi tơ, sợi dây',
      en: 'thread, silk thread, cord'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến sợi chỉ, dây, vải lụa và việc dệt, buộc, nối (như trong 線, 絹, 織, 結, 続).',
      en: 'Usually relates to thread, cords and silk cloth, and to weaving, tying and joining (as in 線, 絹, 織, 結, 続).'
    }
  },
  {
    number: 121,
    char: '缶',
    strokes: 6,
    hanViet: 'phẫu',
    meaning: {
      vi: 'cái lon, hộp kim loại (như lon nước, đồ hộp), cái vò sành (nghĩa gốc)',
      en: 'can, tin (as for drinks or canned food), earthenware jar (original sense)'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 缶.',
      en: 'In common kanji it heads only 缶 itself.'
    }
  },
  {
    number: 122,
    char: '网',
    variants: ['罒'],
    variantNotes: {
      罒: {
        vi: 'phía trên chữ',
        en: 'at the top of a kanji'
      }
    },
    strokes: 6,
    hanViet: 'võng',
    meaning: {
      vi: 'cái lưới, mạng lưới, bẫy lưới',
      en: 'net, network, snare'
    },
    componentMeaning: {
      vi: 'Thường gợi cái lưới, việc giăng bắt, tội và hình phạt (như trong 羅, 罪, 罰, 置).',
      en: 'Usually suggests a net, catching, or crime and punishment (as in 羅, 罪, 罰, 置).'
    }
  },
  {
    number: 123,
    char: '羊',
    variants: ['⺷'],
    variantNotes: {
      '⺷': {
        vi: 'phía trên chữ',
        en: 'at the top of a kanji'
      }
    },
    strokes: 6,
    hanViet: 'dương',
    meaning: {
      vi: 'con cừu, con dê',
      en: 'sheep, goat'
    },
    componentMeaning: {
      vi: 'Gợi con cừu, điều tốt đẹp (như trong 群, 美, 義, 善). Hay gợi âm (như trong 洋, 様, 養, 詳). Trong 着 chỉ là một phần hình dạng.',
      en: 'Suggests sheep or something good (as in 群, 美, 義, 善). Often hints at sound (as in 洋, 様, 養, 詳). In 着 it is only part of the shape.'
    }
  },
  {
    number: 124,
    char: '羽',
    strokes: 6,
    hanViet: 'vũ',
    meaning: {
      vi: 'lông vũ, cánh chim',
      en: "feather, bird's wing"
    },
    componentMeaning: {
      vi: 'Thường liên quan đến lông chim, đôi cánh, việc bay (như trong 翼, 翻, 扇). Trong 習 là chim non vỗ cánh tập bay.',
      en: 'Usually relates to feathers, wings and flying (as in 翼, 翻, 扇). In 習 it is a young bird flapping its wings as it learns to fly.'
    }
  },
  {
    number: 125,
    char: '老',
    variants: ['耂'],
    variantNotes: {
      耂: {
        vi: 'phía trên chữ',
        en: 'at the top of a kanji'
      }
    },
    strokes: 6,
    hanViet: 'lão',
    meaning: {
      vi: 'già, người cao tuổi, lâu năm',
      en: 'old, elderly person, long-standing'
    },
    componentMeaning: {
      vi: 'Gợi người già (như trong 孝: con đỡ cha mẹ già). Trong 考 nghĩa này đã mất. Trong 者 chỉ là một phần hình dạng.',
      en: 'Suggests an old person (as in 孝, a child supporting an aged parent). In 考 that sense is lost. In 者 it is only part of the shape.'
    }
  },
  {
    number: 126,
    char: '而',
    strokes: 6,
    hanViet: 'nhi',
    meaning: {
      vi: 'mà, và (liên từ), bộ râu cằm (hình gốc của chữ)',
      en: 'and, but (conjunction), beard (original pictograph)'
    },
    componentMeaning: {
      vi: 'Ít khi mang nghĩa riêng. Gặp trong 耐, 需.',
      en: 'Rarely carries a meaning of its own. Seen in 耐 and 需.'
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
      vi: 'Gợi việc cày ruộng (như trong 耕). Gặp cả trong 耗.',
      en: 'Suggests plowing a field (as in 耕). Also seen in 耗.'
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
      vi: 'Thường liên quan đến tai, việc nghe (như trong 聞, 聴, 取). Gợi âm trong 餌.',
      en: 'Usually relates to ears and hearing (as in 聞, 聴, 取). Hints at sound in 餌.'
    }
  },
  {
    number: 129,
    char: '聿',
    variants: ['⺻'],
    variantNotes: {
      '⺻': {
        vi: 'phía trên chữ',
        en: 'at the top of a kanji'
      }
    },
    strokes: 6,
    hanViet: 'duật',
    meaning: {
      vi: 'cây bút lông, tay cầm bút (hình gốc của chữ)',
      en: 'writing brush, a hand holding a brush (original pictograph)'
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
    variantNotes: {
      '⺼': {
        vi: 'viết giống 月 nhưng không phải bộ Nguyệt',
        en: 'written like 月, but not the moon radical'
      }
    },
    strokes: 6,
    hanViet: 'nhục',
    meaning: {
      vi: 'thịt, da thịt',
      en: 'meat, flesh'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến thịt, nội tạng, các bộ phận cơ thể (như trong 胃, 腸, 胸, 腕, 脳). Trong 能 chỉ là một phần hình dạng.',
      en: 'Usually relates to meat, internal organs and parts of the body (as in 胃, 腸, 胸, 腕, 脳). In 能 it is only part of the shape.'
    }
  },
  {
    number: 131,
    char: '臣',
    strokes: 6,
    hanViet: 'thần',
    meaning: {
      vi: 'bề tôi, quan lại, thần dân, con mắt nhìn xuống (hình gốc của chữ)',
      en: 'retainer, official, subject (of a ruler), an eye looking down (original pictograph)'
    },
    componentMeaning: {
      vi: 'Trong 臨 là con mắt nhìn xuống. Trong 姫 chỉ là một phần hình dạng.',
      en: 'In 臨 it is an eye looking down. In 姫 it is only part of the shape.'
    }
  },
  {
    number: 132,
    char: '自',
    strokes: 6,
    hanViet: 'tự',
    meaning: {
      vi: 'tự mình (tự làm lấy), từ (chỉ điểm bắt đầu), cái mũi (hình gốc của chữ)',
      en: 'by oneself (doing it oneself), from (a starting point), nose (original pictograph)'
    },
    componentMeaning: {
      vi: 'Vốn là hình cái mũi (như trong 息, 臭).',
      en: 'Originally a nose (as in 息, 臭).'
    }
  },
  {
    number: 133,
    char: '至',
    strokes: 6,
    hanViet: 'chí',
    meaning: {
      vi: 'đến nơi, đạt tới, tột cùng',
      en: 'arrive, reach, utmost'
    },
    componentMeaning: {
      vi: 'Gợi việc đến nơi, đạt tới (như trong 到, 致). Gợi âm trong 室, 窒.',
      en: 'Suggests arriving or reaching (as in 到, 致). Hints at sound in 室 and 窒.'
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
      vi: 'Trong 興 không phải cái cối mà là hình hai bàn tay nâng lên.',
      en: 'In 興 it is not a mortar but two hands lifting.'
    }
  },
  {
    number: 135,
    char: '舌',
    strokes: 6,
    hanViet: 'thiệt',
    meaning: {
      vi: 'cái lưỡi, lời nói',
      en: 'tongue, speech'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng (話, 活, 括, 辞, 舎) chỉ là một phần hình dạng, không mang nghĩa cái lưỡi.',
      en: 'In common kanji (話, 活, 括, 辞, 舎) it is only part of the shape and does not mean tongue.'
    }
  },
  {
    number: 136,
    char: '舛',
    strokes: 6,
    hanViet: 'suyễn',
    meaning: {
      vi: 'trái ngược, sai lệch, hai bàn chân quay ngược chiều (hình gốc của chữ)',
      en: 'contrary, error, two feet turned in opposite directions (original pictograph)'
    },
    componentMeaning: {
      vi: 'Là hình hai bàn chân (như trong 舞: chân người đang múa).',
      en: 'Two feet (as in 舞, the feet of a dancer).'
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
      vi: 'Thường liên quan đến thuyền bè, việc đi lại trên nước (như trong 船, 航, 艦, 舶).',
      en: 'Usually relates to boats and travel by water (as in 船, 航, 艦, 舶).'
    }
  },
  {
    number: 138,
    char: '艮',
    strokes: 6,
    hanViet: 'cấn',
    meaning: {
      vi: 'quẻ Cấn (núi), dừng lại, cứng rắn',
      en: 'the sign for mountain in the I Ching (an old Chinese book of fortune-telling), stop, hard and unyielding'
    },
    componentMeaning: {
      vi: 'Chủ yếu gợi âm (như trong 根, 銀, 眼, 限, 恨). Trong 良, 退 chỉ là một phần hình dạng.',
      en: 'Mostly hints at sound (as in 根, 銀, 眼, 限, 恨). In 良 and 退 it is only part of the shape.'
    }
  },
  {
    number: 139,
    char: '色',
    strokes: 6,
    hanViet: 'sắc',
    meaning: {
      vi: 'màu sắc, vẻ mặt, sắc đẹp, tình dục',
      en: 'color, facial expression, beauty, lust'
    },
    componentMeaning: {
      vi: 'Gợi vẻ đẹp, sự bóng bẩy trong 艶. Trong 絶 chỉ là một phần hình dạng.',
      en: 'Suggests beauty and gloss in 艶. In 絶 it is only part of the shape.'
    }
  },
  {
    number: 140,
    char: '艸',
    variants: ['艹'],
    variantNotes: {
      艹: {
        vi: 'phía trên chữ',
        en: 'at the top of a kanji'
      }
    },
    strokes: 6,
    hanViet: 'thảo',
    meaning: {
      vi: 'cỏ, cây cỏ, thảo mộc',
      en: 'grass, plants, herbs'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cây cỏ, hoa lá, rau, cây thuốc (như trong 花, 草, 茶, 葉, 菜, 薬).',
      en: 'Usually relates to grass, flowers and leaves, vegetables, and medicinal plants (as in 花, 草, 茶, 葉, 菜, 薬).'
    }
  },
  {
    number: 141,
    char: '虍',
    strokes: 6,
    hanViet: 'hô, hổ',
    meaning: {
      vi: 'vằn hổ, đầu con hổ',
      en: "tiger stripes, tiger's head"
    },
    componentMeaning: {
      vi: 'Gợi con hổ, sự hung dữ (như trong 虎, 虐). Ở các chữ khác chủ yếu gợi âm (như trong 虚, 虜, 慮).',
      en: 'Suggests a tiger or ferocity (as in 虎, 虐). Elsewhere it mostly hints at sound (as in 虚, 虜, 慮).'
    }
  },
  {
    number: 142,
    char: '虫',
    strokes: 6,
    hanViet: 'trùng',
    meaning: {
      vi: 'sâu bọ, côn trùng, con rắn (hình gốc của chữ)',
      en: 'insect, bug, snake (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến côn trùng, sâu bọ, rắn và các con vật nhỏ (như trong 蚊, 蜂, 蛇, 蚕). Trong 独, 触 chỉ là một phần hình dạng.',
      en: 'Usually relates to insects, bugs, snakes and other small creatures (as in 蚊, 蜂, 蛇, 蚕). In 独 and 触 it is only part of the shape.'
    }
  },
  {
    number: 143,
    char: '血',
    strokes: 6,
    hanViet: 'huyết',
    meaning: {
      vi: 'máu, dòng máu (huyết thống)',
      en: 'blood, bloodline'
    },
    componentMeaning: {
      vi: 'Ngoài chính chữ 血, trong kanji thường dùng chỉ gặp ở 衆, và ở đó chỉ là một phần hình dạng.',
      en: 'Apart from 血 itself, the only common kanji with it is 衆, where it is only part of the shape.'
    }
  },
  {
    number: 144,
    char: '行',
    strokes: 6,
    hanViet: 'hành',
    meaning: {
      vi: 'đi, làm, thực hiện, hàng hay dòng (chữ), ngã tư đường (hình gốc của chữ)',
      en: 'go, do or carry out, row or line, crossroads (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến đường sá, việc đi lại (như trong 街, 衛, 衝). Ở các chữ này, phần còn lại nằm giữa hai nửa của 行. Gợi âm trong 桁.',
      en: 'Usually relates to roads and going about (as in 街, 衛, 衝). In these, the rest of the kanji sits between the two halves of 行. Hints at sound in 桁.'
    }
  },
  {
    number: 145,
    char: '衣',
    variants: ['衤', '𧘇'],
    variantNotes: {
      衤: {
        vi: 'bên trái chữ',
        en: 'on the left of a kanji'
      },
      '𧘇': {
        vi: 'phía dưới chữ',
        en: 'at the bottom of a kanji'
      }
    },
    strokes: 6,
    hanViet: 'y',
    meaning: {
      vi: 'áo, quần áo, trang phục',
      en: 'clothes, garment'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến quần áo, vải và việc may mặc (như trong 袖, 襟, 裸, 裁, 製, 表, 裏). Gợi âm trong 依.',
      en: 'Usually relates to clothes, cloth and making clothes (as in 袖, 襟, 裸, 裁, 製, 表, 裏). Hints at sound in 依.'
    }
  },
  {
    number: 146,
    char: '襾',
    variants: ['覀'],
    variantNotes: {
      覀: {
        vi: 'phía trên chữ',
        en: 'at the top of a kanji'
      }
    },
    strokes: 6,
    hanViet: 'á',
    meaning: {
      vi: 'che đậy, úp lên',
      en: 'cover, place over'
    },
    componentMeaning: {
      vi: 'Gợi sự che phủ từ trên xuống trong 覆. Trong 西, 要, 覇, 票 chỉ là một phần hình dạng.',
      en: 'Suggests covering from above in 覆. In 西, 要, 覇 and 票 it is only part of the shape.'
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
      vi: 'Thường liên quan đến việc nhìn, quan sát, nhận biết (như trong 視, 観, 覧, 覚, 親). Gợi âm trong 現.',
      en: 'Usually relates to looking, observing and noticing (as in 視, 観, 覧, 覚, 親). Hints at sound in 現.'
    }
  },
  {
    number: 148,
    char: '角',
    strokes: 7,
    hanViet: 'giác',
    meaning: {
      vi: 'cái sừng, cái góc, góc (trong hình học)',
      en: 'horn, corner, angle'
    },
    componentMeaning: {
      vi: 'Gợi cái sừng (như trong 解: dùng dao cắt sừng bò, và 触: chạm bằng sừng).',
      en: 'Suggests a horn (as in 解, cutting the horns off an ox, and 触, touching with the horns).'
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
      vi: 'Thường liên quan đến lời nói, ngôn ngữ, việc nói, đọc, kể, bàn bạc (như trong 話, 語, 読, 説, 談, 議).',
      en: 'Usually relates to speech and language, and to speaking, reading, telling and discussing (as in 話, 語, 読, 説, 談, 議).'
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
      vi: 'Chủ yếu gợi âm (như trong 浴, 欲, 俗, 裕). Gặp cả trong 容.',
      en: 'Mostly hints at sound (as in 浴, 欲, 俗, 裕). Also seen in 容.'
    }
  },
  {
    number: 151,
    char: '豆',
    strokes: 7,
    hanViet: 'đậu',
    meaning: {
      vi: 'hạt đậu, cây đậu, cái bát có chân cao để đựng đồ cúng (nghĩa gốc)',
      en: 'bean, bean plant, a tall-footed dish for offerings (original sense)'
    },
    componentMeaning: {
      vi: 'Trong 豊 là cái bát có chân cao đựng đầy đồ cúng. Gợi âm trong 頭, 痘. Gặp cả trong 登, 短.',
      en: 'In 豊 it is a tall-footed dish heaped with offerings. Hints at sound in 頭 and 痘. Also seen in 登 and 短.'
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
      vi: 'Gợi con lợn (như trong 豚, 家, 逐). Trong 象 chỉ là một phần hình dạng.',
      en: 'Suggests a pig (as in 豚, 家, 逐). In 象 it is only part of the shape.'
    }
  },
  {
    number: 153,
    char: '豸',
    strokes: 7,
    hanViet: 'trĩ, trãi',
    meaning: {
      vi: 'thú rừng (báo, chồn, ...), sâu bọ không chân (nghĩa cổ)',
      en: 'wild beasts (leopards, weasels, ...), legless crawling creatures (old sense)'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của 貌 (dáng vẻ), và ở đó không mang nghĩa thú rừng.',
      en: 'In common kanji it heads only 貌 (appearance), where it does not mean a beast.'
    }
  },
  {
    number: 154,
    char: '貝',
    strokes: 7,
    hanViet: 'bối',
    meaning: {
      vi: 'con sò, con ốc, vỏ sò, tiền (thời cổ dùng vỏ sò làm tiền)',
      en: 'shellfish, seashell, money (shells were used as money in ancient times)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến tiền bạc, của cải, mua bán (như trong 買, 貨, 財, 費, 貯, 貧). Trong 員, 則 chỉ là một phần hình dạng.',
      en: 'Usually relates to money, wealth, and buying and selling (as in 買, 貨, 財, 費, 貯, 貧). In 員 and 則 it is only part of the shape.'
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
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của 赤 và 赦. Trong 赦 nó gợi âm.',
      en: 'In common kanji it heads only 赤 and 赦. In 赦 it hints at sound.'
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
      vi: 'Thường liên quan đến việc chạy, đi tới, vượt qua (như trong 越, 超, 赴). Nét cuối kéo dài sang phải để đỡ phần còn lại của chữ (起, 越). Trong 徒 chỉ là một phần hình dạng.',
      en: 'Usually relates to running, heading somewhere, or going past (as in 越, 超, 赴). Its last stroke stretches to the right to carry the rest of the kanji (起, 越). In 徒 it is only part of the shape.'
    }
  },
  {
    number: 157,
    char: '足',
    variants: ['⻊'],
    variantNotes: {
      '⻊': {
        vi: 'bên trái chữ',
        en: 'on the left of a kanji'
      }
    },
    strokes: 7,
    hanViet: 'túc',
    meaning: {
      vi: 'bàn chân, cái chân, đầy đủ',
      en: 'foot, leg, enough'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến bàn chân và việc đi, nhảy, giẫm, đá (như trong 路, 跳, 踏, 踊, 蹴, 跡). Gợi âm trong 促, 捉.',
      en: 'Usually relates to the foot and to walking, jumping, stepping and kicking (as in 路, 跳, 踏, 踊, 蹴, 跡). Hints at sound in 促 and 捉.'
    }
  },
  {
    number: 158,
    char: '身',
    strokes: 7,
    hanViet: 'thân',
    meaning: {
      vi: 'thân thể, cơ thể, bản thân',
      en: 'body, oneself'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 身. Trong 射 vốn là hình cây cung, không phải cơ thể.',
      en: 'In common kanji it heads only 身 itself. In 射 it was originally a bow, not a body.'
    }
  },
  {
    number: 159,
    char: '車',
    strokes: 7,
    hanViet: 'xa',
    meaning: {
      vi: 'cái xe, xe cộ, bánh xe',
      en: 'car, vehicle, wheel'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến xe, bánh xe, việc chở và sự quay, lăn (như trong 転, 輪, 輸, 軸, 載). Trong 軍, 庫 là xe đánh trận thời cổ.',
      en: 'Usually relates to vehicles and wheels, and to carrying, turning and rolling (as in 転, 輪, 輸, 軸, 載). In 軍 and 庫 it is an ancient war chariot.'
    }
  },
  {
    number: 160,
    char: '辛',
    strokes: 7,
    hanViet: 'tân',
    meaning: {
      vi: 'cay, vất vả, khổ sở, Tân (can thứ tám trong mười thiên can)',
      en: 'spicy, hard to bear, painful, eighth of the ten old calendar signs'
    },
    componentMeaning: {
      vi: 'Gợi vị cay trong 辣. Trong 辞 gợi tội và hình phạt thời cổ.',
      en: 'Suggests a sharp taste in 辣. In 辞 it suggests crime and punishment in old times.'
    }
  },
  {
    number: 161,
    char: '辰',
    strokes: 7,
    hanViet: 'thần',
    meaning: {
      vi: 'Thìn (con giáp thứ năm, ứng với con rồng), ngày giờ và các vì sao (nghĩa cổ)',
      en: 'fifth sign of the Chinese zodiac (the dragon), days, hours and the stars (old sense)'
    },
    componentMeaning: {
      vi: 'Chủ yếu gợi âm (như trong 震, 振, 娠, 唇). Gặp cả trong 農, 辱.',
      en: 'Mostly hints at sound (as in 震, 振, 娠, 唇). Also seen in 農 and 辱.'
    }
  },
  {
    number: 162,
    char: '辵',
    variants: ['辶'],
    variantNotes: {
      辶: {
        vi: 'bên trái và phía dưới chữ',
        en: 'on the left and bottom of a kanji'
      }
    },
    strokes: 7,
    hanViet: 'sước',
    meaning: {
      vi: 'lúc đi lúc dừng, di chuyển, bàn chân trên đường (hình gốc của chữ)',
      en: 'walk and stop by turns, move along, a foot on a road (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến việc đi lại, đường sá, xa gần, đưa và gửi (như trong 道, 通, 進, 送, 遠, 近).',
      en: 'Usually relates to going about, roads, near and far, and sending (as in 道, 通, 進, 送, 遠, 近).'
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
      vi: 'thị trấn, khu dân cư, làng mạc',
      en: 'town, settlement, village'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng luôn viết thành 阝 ở bên phải chữ. Thường liên quan đến địa danh, thành thị, làng xã, vùng hành chính (như trong 都, 郡, 郊, 邦).',
      en: 'In common kanji it is always written as 阝, on the right. Usually relates to place names, towns, villages and administrative areas (as in 都, 郡, 郊, 邦).'
    }
  },
  {
    number: 164,
    char: '酉',
    strokes: 7,
    hanViet: 'dậu',
    meaning: {
      vi: 'Dậu (con giáp thứ mười, ứng với con gà), cái bình rượu (hình gốc của chữ)',
      en: 'tenth sign of the Chinese zodiac (the rooster), wine jar (original pictograph)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến rượu, đồ lên men, vị chua, cơn say (như trong 酒, 酔, 酸, 酢, 酵).',
      en: 'Usually relates to alcohol, fermented things, sourness and drunkenness (as in 酒, 酔, 酸, 酢, 酵).'
    }
  },
  {
    number: 165,
    char: '釆',
    strokes: 7,
    hanViet: 'biện',
    meaning: {
      vi: 'phân biệt, tách bạch, vết móng chân thú (hình gốc của chữ)',
      en: "distinguish, separate clearly, an animal's claw marks (original pictograph)"
    },
    componentMeaning: {
      vi: 'Gợi việc phân biệt, giải thích rõ trong 釈. Trong 番 là vết chân thú. Trong 采 chỉ là một phần hình dạng.',
      en: "Suggests telling apart and explaining in 釈. In 番 it is an animal's footprint. In 采 it is only part of the shape."
    }
  },
  {
    number: 166,
    char: '里',
    strokes: 7,
    hanViet: 'lý',
    meaning: {
      vi: 'làng xóm, quê nhà, dặm Nhật (đơn vị đo độ dài, khoảng 3,9 km)',
      en: 'village, hometown, ri (an old unit of distance, about 3.9 km)'
    },
    componentMeaning: {
      vi: 'Gợi làng quê, ruộng đồng trong 野. Hay gợi âm (như trong 理, 裏). Trong 重, 量, 童 chỉ là một phần hình dạng.',
      en: 'Suggests the countryside and fields in 野. Often hints at sound (as in 理, 裏). In 重, 量 and 童 it is only part of the shape.'
    }
  },
  {
    number: 167,
    char: '金',
    strokes: 8,
    hanViet: 'kim',
    meaning: {
      vi: 'vàng (kim loại quý), kim loại, tiền bạc',
      en: 'gold, metal, money'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến kim loại, tiền, và đồ làm bằng kim loại như gương, kim, chuông, nồi (như trong 銀, 鉄, 銅, 銭, 鏡, 針, 鐘, 鍋).',
      en: 'Usually relates to metals, money, and things made of metal such as mirrors, needles, bells and pots (as in 銀, 鉄, 銅, 銭, 鏡, 針, 鐘, 鍋).'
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
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 長. Gợi âm trong 張, 帳.',
      en: 'In common kanji it heads only 長 itself. Hints at sound in 張 and 帳.'
    }
  },
  {
    number: 169,
    char: '門',
    strokes: 8,
    hanViet: 'môn',
    meaning: {
      vi: 'cổng, cửa hai cánh, môn phái, ngành chuyên môn',
      en: 'gate, double door, school (of an art), field of study'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến cổng, cửa, việc đóng mở (như trong 開, 閉, 関, 間). Phần còn lại của chữ nằm bên trong 門. Gợi âm trong 問, 聞. Trong 闘 chỉ là một phần hình dạng.',
      en: 'Usually relates to gates, doors, and opening and closing (as in 開, 閉, 関, 間). The rest of the kanji sits inside 門. Hints at sound in 問 and 聞. In 闘 it is only part of the shape.'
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
      vi: 'Trừ chính chữ 阜, luôn viết thành 阝 ở bên trái chữ. Thường liên quan đến đồi núi, sườn dốc, bậc thềm, việc lên xuống, ngăn chặn (như trong 陸, 阪, 階, 降, 防, 限).',
      en: 'Except in 阜 itself, it is always written as 阝 on the left of a kanji. Usually relates to hills, slopes, steps, going up and down, or blocking off (as in 陸, 阪, 階, 降, 防, 限).'
    }
  },
  {
    number: 171,
    char: '隶',
    strokes: 8,
    hanViet: 'đãi',
    meaning: {
      vi: 'đuổi kịp, bắt kịp, bàn tay nắm lấy đuôi con thú (hình gốc của chữ)',
      en: "catch up with, reach, a hand grasping an animal's tail (original pictograph)"
    },
    componentMeaning: {
      vi: 'Gợi việc đuổi theo và bắt lấy trong 逮. Gặp cả trong 隷.',
      en: 'Suggests chasing and catching in 逮. Also seen in 隷.'
    }
  },
  {
    number: 172,
    char: '隹',
    strokes: 8,
    hanViet: 'chuy',
    meaning: {
      vi: 'chim đuôi ngắn',
      en: 'short-tailed bird'
    },
    componentMeaning: {
      vi: 'Gợi con chim (như trong 集, 雄, 雌, 隻, 焦). Hay gợi âm (như trong 推, 維, 唯, 誰).',
      en: 'Suggests a bird (as in 集, 雄, 雌, 隻, 焦). Often hints at sound (as in 推, 維, 唯, 誰).'
    }
  },
  {
    number: 173,
    char: '雨',
    variants: ['⻗'],
    variantNotes: {
      '⻗': {
        vi: 'phía trên chữ',
        en: 'at the top of a kanji'
      }
    },
    strokes: 8,
    hanViet: 'vũ',
    meaning: {
      vi: 'mưa, cơn mưa',
      en: 'rain, rainfall'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến mưa, tuyết, mây, sấm chớp, sương và các hiện tượng thời tiết khác (như trong 雪, 雲, 雷, 電, 霧, 霜).',
      en: 'Usually relates to rain, snow, clouds, thunder and lightning, fog and frost, and other weather (as in 雪, 雲, 雷, 電, 霧, 霜).'
    }
  },
  {
    number: 174,
    char: '青',
    strokes: 8,
    hanViet: 'thanh',
    meaning: {
      vi: 'màu xanh (xanh da trời, xanh lá cây), trẻ, non nớt',
      en: 'blue, also green (as of leaves), young, inexperienced'
    },
    componentMeaning: {
      vi: 'Chủ yếu gợi âm (như trong 清, 晴, 精, 請, 情). Gặp cả trong 静.',
      en: 'Mostly hints at sound (as in 清, 晴, 精, 請, 情). Also seen in 静.'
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
      vi: 'Chủ yếu gợi âm (như trong 悲, 俳, 排, 輩, 扉). Gặp cả trong 罪.',
      en: 'Mostly hints at sound (as in 悲, 俳, 排, 輩, 扉). Also seen in 罪.'
    }
  },
  {
    number: 176,
    char: '面',
    strokes: 9,
    hanViet: 'diện',
    meaning: {
      vi: 'khuôn mặt, mặt nạ, bề mặt, quay mặt về một phía',
      en: 'face, mask, surface, to face toward'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 面. Gợi âm trong 麺.',
      en: 'In common kanji it heads only 面 itself. Hints at sound in 麺.'
    }
  },
  {
    number: 177,
    char: '革',
    strokes: 9,
    hanViet: 'cách',
    meaning: {
      vi: 'da thú đã cạo lông (để làm giày, túi, ...), đổi mới, cải cách',
      en: 'leather (for shoes, bags, ...), renew, reform'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của 革 và 靴. Trong 靴 gợi đồ làm bằng da.',
      en: 'In common kanji it heads only 革 and 靴. In 靴 it suggests something made of leather.'
    }
  },
  {
    number: 178,
    char: '韋',
    strokes: 9,
    hanViet: 'vi',
    meaning: {
      vi: 'da mềm đã thuộc kỹ, làm trái, đi ngược lại (nghĩa cổ)',
      en: 'soft tanned hide, go against (old sense)'
    },
    componentMeaning: {
      vi: 'Chủ yếu gợi âm (như trong 違, 偉, 緯, 衛). Gặp cả trong 韓. Không chữ nào trong số này mang nghĩa da thú.',
      en: 'Mostly hints at sound (as in 違, 偉, 緯, 衛). Also seen in 韓. None of these carries the sense of hide.'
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
      vi: 'Không làm bộ thủ của kanji thường dùng nào.',
      en: 'Heads no common kanji.'
    }
  },
  {
    number: 180,
    char: '音',
    strokes: 9,
    hanViet: 'âm',
    meaning: {
      vi: 'âm thanh, tiếng động, âm đọc của chữ Hán (âm on)',
      en: 'sound, noise, the Chinese-based reading of a kanji (on reading)'
    },
    componentMeaning: {
      vi: 'Mang nghĩa âm thanh, tiếng vang trong 響, 韻. Trong 意 là tiếng nói trong lòng. Trong 暗, 闇 chỉ gợi cách đọc.',
      en: 'Carries the sense of sound in 響 and 韻. In 意 it is the voice of the heart. In 暗 and 闇 it only hints at the reading.'
    }
  },
  {
    number: 181,
    char: '頁',
    strokes: 9,
    hanViet: 'hiệt',
    meaning: {
      vi: 'trang sách, trang giấy, cái đầu người (nghĩa gốc)',
      en: "page, a person's head (original sense)"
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
      vi: 'gió, kiểu, phong cách (như kiểu Nhật, kiểu Tây), phong tục',
      en: 'wind, style (as in Japanese style, Western style), custom'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 風.',
      en: 'In common kanji it heads only 風 itself.'
    }
  },
  {
    number: 183,
    char: '飛',
    strokes: 9,
    hanViet: 'phi',
    meaning: {
      vi: 'bay, bay lượn',
      en: 'fly, soar'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 飛.',
      en: 'In common kanji it heads only 飛 itself.'
    }
  },
  {
    number: 184,
    char: '食',
    variants: ['飠'],
    variantNotes: {
      飠: {
        vi: 'bên trái chữ',
        en: 'on the left of a kanji'
      }
    },
    strokes: 9,
    hanViet: 'thực',
    meaning: {
      vi: 'ăn, thức ăn, bữa ăn',
      en: 'eat, food, meal'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến việc ăn uống, đồ ăn, việc nuôi, đói no (như trong 飲, 飯, 養, 飼, 飽, 飢).',
      en: 'Usually relates to eating and drinking, food, feeding and raising, or hunger and fullness (as in 飲, 飯, 養, 飼, 飽, 飢).'
    }
  },
  {
    number: 185,
    char: '首',
    strokes: 9,
    hanViet: 'thủ',
    meaning: {
      vi: 'cái cổ, cái đầu (nghĩa gốc), người đứng đầu',
      en: 'neck, head (original sense), leader'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 首. Gặp cả trong 道.',
      en: 'In common kanji it heads only 首 itself. Also seen in 道.'
    }
  },
  {
    number: 186,
    char: '香',
    strokes: 9,
    hanViet: 'hương',
    meaning: {
      vi: 'mùi thơm, hương thơm, nhang (hương để đốt)',
      en: 'fragrance, scent, incense'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 香.',
      en: 'In common kanji it heads only 香 itself.'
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
      vi: 'Thường liên quan đến ngựa, việc cưỡi ngựa, phi ngựa (như trong 騎, 駆, 駒). 駅 vốn là trạm đổi ngựa. Trong 驚, 騒 là con ngựa hoảng sợ, lồng lên. Gợi âm trong 罵.',
      en: 'Usually relates to horses, riding and galloping (as in 騎, 駆, 駒). 駅 was originally a station for changing horses. In 驚 and 騒 it is a startled, restless horse. Hints at sound in 罵.'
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
      vi: 'Gợi xương (như trong 髄, 骸). Gợi âm trong 滑.',
      en: 'Suggests bone (as in 髄, 骸). Hints at sound in 滑.'
    }
  },
  {
    number: 189,
    char: '高',
    strokes: 10,
    hanViet: 'cao',
    meaning: {
      vi: 'cao, đắt (giá cao)',
      en: 'high, tall, expensive'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 高. Gợi âm trong 稿.',
      en: 'In common kanji it heads only 高 itself. Hints at sound in 稿.'
    }
  },
  {
    number: 190,
    char: '髟',
    strokes: 10,
    hanViet: 'tiêu, bưu',
    meaning: {
      vi: 'tóc dài rủ xuống',
      en: 'long hair hanging down'
    },
    componentMeaning: {
      vi: 'Luôn nằm ở phía trên chữ. Trong kanji thường dùng chỉ làm bộ thủ của 髪 (tóc).',
      en: 'Always sits at the top of a kanji. In common kanji it heads only 髪 (hair).'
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
      vi: 'Không làm bộ thủ của kanji thường dùng nào. Trong tiếng Nhật ngày nay chữ 闘 viết với 門, không còn viết với bộ này.',
      en: 'Heads no common kanji. In Japanese today 闘 is written with 門, no longer with this radical.'
    }
  },
  {
    number: 192,
    char: '鬯',
    strokes: 10,
    hanViet: 'sưởng',
    meaning: {
      vi: 'rượu thơm ủ với cỏ thơm, dùng để cúng tế thời cổ',
      en: 'fragrant wine brewed with herbs, used in ancient rites'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của 鬱.',
      en: 'In common kanji it heads only 鬱.'
    }
  },
  {
    number: 193,
    char: '鬲',
    strokes: 10,
    hanViet: 'cách, lịch',
    meaning: {
      vi: 'cái nồi cổ có ba chân rỗng, dùng để nấu',
      en: 'ancient cooking pot with three hollow legs'
    },
    componentMeaning: {
      vi: 'Không làm bộ thủ của kanji thường dùng nào. Gợi âm trong 隔.',
      en: 'Heads no common kanji. Hints at sound in 隔.'
    }
  },
  {
    number: 194,
    char: '鬼',
    strokes: 10,
    hanViet: 'quỷ',
    meaning: {
      vi: 'con quỷ, ma quỷ, hồn người chết (nghĩa gốc)',
      en: 'demon, ogre, spirit of the dead (original sense)'
    },
    componentMeaning: {
      vi: 'Thường liên quan đến ma quỷ, linh hồn (như trong 魂, 魔, 魅). Gợi âm trong 塊. Gặp cả trong 醜.',
      en: 'Usually relates to demons and spirits (as in 魂, 魔, 魅). Hints at sound in 塊. Also seen in 醜.'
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
      vi: 'Thường liên quan đến cá, con vật sống dưới nước và việc đánh cá (như trong 鯨, 漁). Trong 鮮 là cá còn tươi.',
      en: 'Usually relates to fish, other animals that live in water, and fishing (as in 鯨, 漁). In 鮮 it is fish that is still fresh.'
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
      vi: 'Thường liên quan đến các loài chim (như trong 鶏, 鶴). Trong 鳴 là con chim đang kêu.',
      en: 'Usually relates to birds (as in 鶏, 鶴). In 鳴 it is a bird calling.'
    }
  },
  {
    number: 197,
    char: '鹵',
    strokes: 11,
    hanViet: 'lỗ',
    meaning: {
      vi: 'đất mặn, muối mỏ',
      en: 'salty soil, rock salt'
    },
    componentMeaning: {
      vi: 'Không làm bộ thủ của kanji thường dùng nào.',
      en: 'Heads no common kanji.'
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
      vi: 'Gặp trong 麗 (đẹp đẽ). Gợi âm trong 麓 (chân núi).',
      en: 'Seen in 麗 (beautiful). Hints at sound in 麓 (foot of a mountain).'
    }
  },
  {
    number: 199,
    char: '麥',
    variants: ['麦'],
    variantNotes: {
      麦: {
        vi: 'dạng dùng trong tiếng Nhật',
        en: 'the form used in Japanese'
      }
    },
    strokes: 11,
    hanViet: 'mạch',
    meaning: {
      vi: 'lúa mạch, lúa mì',
      en: 'barley, wheat'
    },
    componentMeaning: {
      vi: 'Gợi lúa mì, bột mì (như trong 麺: mì sợi).',
      en: 'Suggests wheat and flour (as in 麺, noodles).'
    }
  },
  {
    number: 200,
    char: '麻',
    strokes: 11,
    hanViet: 'ma',
    meaning: {
      vi: 'cây gai dầu, sợi gai, tê (mất cảm giác)',
      en: 'hemp, hemp fiber, numbness'
    },
    componentMeaning: {
      vi: 'Chủ yếu gợi âm (như trong 摩, 磨, 魔).',
      en: 'Mostly hints at sound (as in 摩, 磨, 魔).'
    }
  },
  {
    number: 201,
    char: '黃',
    variants: ['黄'],
    variantNotes: {
      黄: {
        vi: 'dạng dùng trong tiếng Nhật',
        en: 'the form used in Japanese'
      }
    },
    strokes: 12,
    hanViet: 'hoàng',
    meaning: {
      vi: 'màu vàng',
      en: 'yellow'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 黄. Gợi âm trong 横.',
      en: 'In common kanji it heads only 黄 itself. Hints at sound in 横.'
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
      vi: 'Không làm bộ thủ của kanji thường dùng nào.',
      en: 'Heads no common kanji.'
    }
  },
  {
    number: 203,
    char: '黑',
    variants: ['黒'],
    variantNotes: {
      黒: {
        vi: 'dạng dùng trong tiếng Nhật',
        en: 'the form used in Japanese'
      }
    },
    strokes: 12,
    hanViet: 'hắc',
    meaning: {
      vi: 'màu đen, tối',
      en: 'black, dark'
    },
    componentMeaning: {
      vi: 'Gợi màu đen trong 墨 (mực). Gặp cả trong 黙.',
      en: 'Suggests black in 墨 (ink). Also seen in 黙.'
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
      vi: 'Không làm bộ thủ của kanji thường dùng nào.',
      en: 'Heads no common kanji.'
    }
  },
  {
    number: 205,
    char: '黽',
    strokes: 13,
    hanViet: 'mãnh',
    meaning: {
      vi: 'con ếch, con cóc',
      en: 'frog, toad'
    },
    componentMeaning: {
      vi: 'Không làm bộ thủ của kanji thường dùng nào.',
      en: 'Heads no common kanji.'
    }
  },
  {
    number: 206,
    char: '鼎',
    strokes: 13,
    hanViet: 'đỉnh',
    meaning: {
      vi: 'cái đỉnh (vạc đồng thời cổ có ba chân và hai quai, dùng trong tế lễ)',
      en: 'ancient bronze cauldron with three legs and two handles, used in rites'
    },
    componentMeaning: {
      vi: 'Không làm bộ thủ của kanji thường dùng nào.',
      en: 'Heads no common kanji.'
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
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 鼓.',
      en: 'In common kanji it heads only 鼓 itself.'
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
      vi: 'Không làm bộ thủ của kanji thường dùng nào.',
      en: 'Heads no common kanji.'
    }
  },
  {
    number: 209,
    char: '鼻',
    strokes: 14,
    hanViet: 'tỵ',
    meaning: {
      vi: 'cái mũi',
      en: 'nose'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 鼻.',
      en: 'In common kanji it heads only 鼻 itself.'
    }
  },
  {
    number: 210,
    char: '齊',
    variants: ['斉'],
    variantNotes: {
      斉: {
        vi: 'dạng dùng trong tiếng Nhật',
        en: 'the form used in Japanese'
      }
    },
    strokes: 14,
    hanViet: 'tề',
    meaning: {
      vi: 'đều nhau, ngay ngắn, cùng một lúc',
      en: 'even, neatly in line, all at once'
    },
    componentMeaning: {
      vi: 'Dạng 斉 gợi âm trong 済, 剤.',
      en: 'Its form 斉 hints at sound in 済 and 剤.'
    }
  },
  {
    number: 211,
    char: '齒',
    variants: ['歯'],
    variantNotes: {
      歯: {
        vi: 'dạng dùng trong tiếng Nhật',
        en: 'the form used in Japanese'
      }
    },
    strokes: 15,
    hanViet: 'xỉ',
    meaning: {
      vi: 'cái răng',
      en: 'tooth'
    },
    componentMeaning: {
      vi: 'Gợi tuổi tác trong 齢.',
      en: 'Suggests age in 齢.'
    }
  },
  {
    number: 212,
    char: '龍',
    variants: ['竜'],
    variantNotes: {
      竜: {
        vi: 'dạng dùng trong tiếng Nhật',
        en: 'the form used in Japanese'
      }
    },
    strokes: 16,
    hanViet: 'long',
    meaning: {
      vi: 'con rồng',
      en: 'dragon'
    },
    componentMeaning: {
      vi: 'Dạng 竜 gợi âm trong 滝. Dạng đầy đủ gợi âm trong 襲, 籠.',
      en: 'Its form 竜 hints at sound in 滝. The full form hints at sound in 襲 and 籠.'
    }
  },
  {
    number: 213,
    char: '龜',
    variants: ['亀'],
    variantNotes: {
      亀: {
        vi: 'dạng dùng trong tiếng Nhật',
        en: 'the form used in Japanese'
      }
    },
    strokes: 16,
    hanViet: 'quy',
    meaning: {
      vi: 'con rùa',
      en: 'turtle, tortoise'
    },
    componentMeaning: {
      vi: 'Trong kanji thường dùng chỉ làm bộ thủ của chính chữ 亀.',
      en: 'In common kanji it heads only 亀 itself.'
    }
  },
  {
    number: 214,
    char: '龠',
    strokes: 17,
    hanViet: 'dược',
    meaning: {
      vi: 'ống sáo cổ bằng tre có nhiều lỗ',
      en: 'ancient bamboo flute with several holes'
    },
    componentMeaning: {
      vi: 'Không làm bộ thủ của kanji thường dùng nào.',
      en: 'Heads no common kanji.'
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

/** A radical that is the main radical of this many kanji of the site, or more, is a common one. */
export const COMMON_RADICAL_MIN_KANJI = 10;

/**
 * The common radicals, by Kangxi number: the ones to learn first, together the main radical of
 * about 80% of the site's kanji. A fixed list, because the client must not load the kanji
 * lessons; `radical-meaning.test.ts` fails when it no longer matches the kanji data.
 */
export const COMMON_RADICAL_NUMBERS: readonly number[] = [
  1, 9, 10, 18, 19, 24, 29, 30, 31, 32, 37, 38, 40, 41, 44, 46, 50, 53, 57, 60, 61, 64, 66, 72, 75,
  85, 86, 94, 96, 102, 104, 109, 112, 113, 115, 116, 118, 119, 120, 130, 140, 142, 145, 149, 154,
  157, 159, 162, 163, 164, 167, 169, 170, 173, 181, 184, 187
];

const commonRadicalNumbers = new Set(COMMON_RADICAL_NUMBERS);

export function isCommonRadical(radical: Pick<Radical, 'number'>): boolean {
  return commonRadicalNumbers.has(radical.number);
}

/** The common radicals in the order of the radicals page. */
export function commonRadicalsInStrokeOrder(locale: Locale): Radical[] {
  return radicalsInStrokeOrder(locale).filter(isCommonRadical);
}

/** Glyphs of different radicals that the site font draws alike: never two answers of one question. */
const SAME_SHAPE_GLYPHS: readonly (readonly string[])[] = [
  ['月', '⺼'],
  ['口', '囗'],
  ['夂', '夊'],
  ['日', '曰']
];

/**
 * Whether a radical could be taken for the glyph a question shows: it has that glyph (阝 is a
 * form of both 邑 and 阜) or one drawn like it (⺼ of 肉 looks like 月).
 */
export function radicalLooksLike(
  radical: Pick<Radical, 'char' | 'variants'>,
  glyph: string
): boolean {
  const alike = SAME_SHAPE_GLYPHS.find((group) => group.includes(glyph)) ?? [glyph];

  return [radical.char, ...(radical.variants ?? [])].some((form) => alike.includes(form));
}

/** Radicals a learner mixes up by shape, with one sentence on how to tell them apart. */
type ConfusableRadicalGroup<T = string> = {
  /** Kangxi numbers of the radicals in the group. */
  numbers: number[];
  note: T;
};

const confusableRadicalGroups: ConfusableRadicalGroup<Bilingual>[] = [
  {
    numbers: [32, 33],
    note: {
      vi: 'Ở 土 nét ngang dưới dài hơn, ở 士 nét ngang trên dài hơn.',
      en: 'In 土 the lower bar is longer; in 士 the upper bar is longer.'
    }
  },
  {
    numbers: [2, 6],
    note: {
      vi: '丨 là nét sổ thẳng. 亅 có thêm móc hất sang trái ở cuối nét.',
      en: '丨 is a plain vertical stroke. 亅 ends with a hook to the left.'
    }
  },
  {
    numbers: [8, 14, 40],
    note: {
      vi: '亠 là một chấm trên nét ngang thẳng (京). 冖 không có chấm, hai đầu nét ngang gập xuống (冠). 宀 là 冖 thêm một chấm ở trên (家).',
      en: '亠 is a dot on a straight bar (京). 冖 has no dot, and both ends of the bar turn down (冠). 宀 is 冖 with a dot on top (家).'
    }
  },
  {
    numbers: [9, 11, 60],
    note: {
      vi: 'Ở 人 nét trái dài hơn, nét phải tựa vào nó. Ở 入 nét phải dài hơn và trùm lên đầu nét trái. 亻 (dạng của 人 ở bên trái chữ) có một nét phẩy trên nét sổ, 彳 có hai: 休, 待.',
      en: 'In 人 the left stroke is longer and the right one leans on it. In 入 the right stroke is longer and covers the top of the left one. 亻 (the form of 人 on the left of a kanji) has one falling stroke above the upright; 彳 has two: 休, 待.'
    }
  },
  {
    numbers: [10, 12, 16],
    note: {
      vi: '八 là hai nét xiên rời nhau. Ở 儿 nét phải cong rồi móc lên. Ở 几 hai nét nối liền nhau bằng một đoạn ngang ở trên.',
      en: '八 is two slanting strokes apart. In 儿 the right stroke bends and hooks up. In 几 the two are joined across the top.'
    }
  },
  {
    numbers: [15, 85],
    note: {
      vi: '冫 có hai chấm (băng, lạnh: 冷), 氵 có ba chấm (nước: 海).',
      en: '冫 has two dots (ice, cold: 冷); 氵 has three (water: 海).'
    }
  },
  {
    numbers: [18, 19],
    note: {
      vi: 'Ở 力 nét phẩy xuyên qua nét ngang và nhô lên trên. Ở 刀 nét phẩy không nhô lên.',
      en: 'In 力 the falling stroke crosses the bar and sticks out above it. In 刀 it does not stick out.'
    }
  },
  {
    numbers: [22, 23],
    note: {
      vi: 'Trong kanji tiếng Nhật ngày nay hai bộ viết gần như nhau. 匚 là cái hộp (匠), 匸 là che giấu (区, 医, 匿); ở dạng gốc nét trên của 匸 nhô ra bên trái.',
      en: "In today's Japanese kanji the two are written almost alike. 匚 is a box (匠), 匸 is hiding (区, 医, 匿); in its original form the top stroke of 匸 sticks out to the left."
    }
  },
  {
    numbers: [26, 163, 170],
    note: {
      vi: '卩 chỉ gập một lần ở góc trên. 阝 gập hai lần, như số 3 gắn vào nét sổ. 阝 ở bên phải chữ là 邑 (都), ở bên trái chữ là 阜 (院).',
      en: '卩 bends once, at the top corner. 阝 bends twice, like a 3 joined to the vertical stroke. On the right of a kanji 阝 is 邑 (都); on the left it is 阜 (院).'
    }
  },
  {
    numbers: [27, 53, 104],
    note: {
      vi: '厂 không có gì ở trên (原). 广 thêm một chấm trên đầu (店). 疒 thêm chấm trên đầu và hai nét nhỏ bên trái (病).',
      en: '厂 has nothing on top (原). 广 adds a dot on top (店). 疒 adds the dot and two small strokes on the left (病).'
    }
  },
  {
    numbers: [30, 31],
    note: {
      vi: '口 nhỏ, là một phần của chữ (味, 右). 囗 lớn, bao quanh các phần khác của chữ (国, 回).',
      en: '口 is small and is one part of a kanji (味, 右). 囗 is large and encloses the other parts (国, 回).'
    }
  },
  {
    numbers: [34, 35],
    note: {
      vi: 'Trong kanji tiếng Nhật ngày nay hai bộ viết giống nhau, chỉ khác ở cách từ điển xếp chữ: 変 thuộc 夂, 夏 thuộc 夊.',
      en: "In today's Japanese kanji the two are written alike; they differ only in how dictionaries file a kanji: 変 is under 夂, 夏 under 夊."
    }
  },
  {
    numbers: [37, 94],
    note: {
      vi: '犬 là 大 thêm một chấm ở góc trên bên phải.',
      en: '犬 is 大 with a dot at the top right.'
    }
  },
  {
    numbers: [44, 63],
    note: {
      vi: '戸 là 尸 thêm một nét ngang ở trên cùng.',
      en: '戸 is 尸 with one more bar on top.'
    }
  },
  {
    numbers: [54, 162],
    note: {
      vi: '廴 không có chấm trên đầu (建). 辶 (dạng của 辵) thì có (近).',
      en: '廴 has no dot on top (建). 辶 (the form of 辵) does (近).'
    }
  },
  {
    numbers: [56, 62],
    note: {
      vi: '戈 là 弋 thêm một nét phẩy cắt qua nét móc dài ở phía dưới.',
      en: '戈 is 弋 with one more falling stroke crossing the long hook near the bottom.'
    }
  },
  {
    numbers: [64, 82, 93],
    note: {
      vi: 'Nét dọc của 手 móc sang trái ở cuối, của 毛 cong rồi hất lên bên phải. 扌 (dạng của 手 ở bên trái chữ) không có nét phẩy trên đầu, 牜 (dạng của 牛) thì có: 持, 物.',
      en: 'The vertical stroke of 手 hooks left at the end; that of 毛 curves and flicks up to the right. 扌 (the form of 手 on the left of a kanji) has no short stroke on top, while 牜 (the form of 牛) does: 持, 物.'
    }
  },
  {
    numbers: [65, 66, 76],
    note: {
      vi: 'Phần trên của 支 là 十, của 攴 là 卜. 攵 (dạng của 攴 ở bên phải chữ) có hai nét dưới bắt chéo nhau (教). Ở 欠 hai nét dưới là 人, không cắt nhau (歌).',
      en: 'The top of 支 is 十; the top of 攴 is 卜. In 攵 (the form of 攴 on the right of a kanji) the two lower strokes cross (教). In 欠 the two lower strokes are 人 and do not cross (歌).'
    }
  },
  {
    numbers: [72, 73],
    note: {
      vi: 'Đứng riêng thì 日 cao và hẹp, 曰 thấp và rộng hơn. Trong kanji hai bộ viết như nhau, chỉ khác ở cách từ điển xếp chữ: 時 thuộc 日, 書 thuộc 曰.',
      en: 'On its own 日 is tall and narrow, 曰 lower and wider. Inside a kanji the two are written alike; they differ only in how dictionaries file a kanji: 時 is under 日, 書 under 曰.'
    }
  },
  {
    numbers: [74, 130],
    note: {
      vi: '⺼ (dạng của 肉) viết giống 月. Đứng bên trái hoặc phía dưới chữ và chỉ bộ phận cơ thể thì là 肉 (腕, 胃). Chỉ thời gian, ánh sáng thì là 月 (期, 明).',
      en: '⺼ (the form of 肉) is written like 月. On the left or at the bottom of a kanji for a body part it is 肉 (腕, 胃). In a kanji about time or light it is 月 (期, 明).'
    }
  },
  {
    numbers: [75, 115],
    note: {
      vi: '禾 là 木 thêm một nét phẩy ngắn trên đầu (秋, 私).',
      en: '禾 is 木 with a short falling stroke on top (秋, 私).'
    }
  },
  {
    numbers: [87, 97],
    note: {
      vi: 'Ở 爪 nét giữa là một nét sổ thẳng. Ở 瓜 nét giữa gập lại và có thêm một chấm, giống chữ ム.',
      en: 'In 爪 the middle stroke is a plain vertical. In 瓜 the middle stroke bends and has a dot added, like ム.'
    }
  },
  {
    numbers: [90, 91],
    note: {
      vi: 'Hai bộ quay lưng vào nhau: các nét ngang của 爿 nằm bên trái nét dọc, của 片 nằm bên phải.',
      en: 'The two are back to back: the bars of 爿 are on the left of the upright stroke, those of 片 on the right.'
    }
  },
  {
    numbers: [103, 156, 157],
    note: {
      vi: 'Phần dưới của ba bộ giống nhau. Phần trên của 足 là 口, của 走 là 土, của 疋 chỉ là một nét ngang gập xuống.',
      en: 'The lower part of all three is the same. The top of 足 is 口, the top of 走 is 土, and the top of 疋 is just a bar that turns down.'
    }
  },
  {
    numbers: [106, 109, 132, 134],
    note: {
      vi: '目 có hai nét ngang ở trong. 自 là 目 thêm một nét phẩy trên đầu. 白 cũng có nét phẩy trên đầu nhưng chỉ có một nét ngang ở trong. Ở 臼 nét ngang ở giữa đứt làm hai đoạn không chạm nhau.',
      en: '目 has two bars inside. 自 is 目 with a short falling stroke on top. 白 has that stroke on top too, but only one bar inside. In 臼 the middle bar is broken into two pieces that do not meet.'
    }
  },
  {
    numbers: [108, 122, 143],
    note: {
      vi: '血 là 皿 thêm một nét phẩy trên đầu. 罒 (dạng của 网) không có nét ngang dài ở đáy và nằm ở phía trên chữ (置, 買). 皿 có nét đáy dài thò ra hai bên và nằm ở phía dưới chữ (盛, 益).',
      en: '血 is 皿 with a short falling stroke on top. 罒 (the form of 网) has no long bar at the base and sits at the top of a kanji (置, 買). 皿 has a long base bar sticking out on both sides and sits at the bottom (盛, 益).'
    }
  },
  {
    numbers: [113, 145],
    note: {
      vi: '礻 (dạng của 示 ở bên trái chữ) có một nét chấm bên phải nét sổ: 社, 神. 衤 (dạng của 衣 ở bên trái chữ) có hai nét: 複, 補. 礻 chỉ thần linh, cúng tế, 衤 chỉ quần áo.',
      en: '礻 (the form of 示 on the left of a kanji) has one dot to the right of the upright: 社, 神. 衤 (the form of 衣 on the left of a kanji) has two strokes there: 複, 補. 礻 is about gods and rites, 衤 about clothes.'
    }
  },
  {
    numbers: [118, 140],
    note: {
      vi: 'Cả hai nằm ở phía trên chữ. ⺮ (dạng của 竹) là hai chữ ケ đặt cạnh nhau (答). 艹 (dạng của 艸) là một nét ngang có hai nét sổ ngắn cắt qua (花).',
      en: 'Both sit at the top of a kanji. ⺮ (the form of 竹) is two ケ shapes side by side (答). 艹 (the form of 艸) is one bar crossed by two short uprights (花).'
    }
  },
  {
    numbers: [147, 154, 181],
    note: {
      vi: 'Cả ba đều có 目. Dưới 目 của 見 là hai chân dài, nét phải cong rồi móc lên. Dưới 目 của 貝 là hai nét ngắn xòe ra. 頁 là 貝 thêm một nét ngang và một nét phẩy ngắn trên đầu.',
      en: 'All three contain 目. Under the 目 of 見 are two long legs, the right one bending and hooking up. Under the 目 of 貝 are two short strokes spreading apart. 頁 is 貝 with a bar and a short falling stroke on top.'
    }
  },
  {
    numbers: [152, 153],
    note: {
      vi: 'Trên cùng của 豕 là một nét ngang, và bên phải phần dưới có thêm hai nét xòe ra (豚). Trên cùng của 豸 không có nét ngang mà là mấy nét ngắn xòe ra như móng vuốt, và phần dưới không có hai nét bên phải đó (貌).',
      en: '豕 has a bar on top, and two extra strokes spreading out on the right of its lower part (豚). 豸 has no bar on top but a few short strokes spread like claws, and its lower part lacks those two strokes on the right (貌).'
    }
  },
  {
    numbers: [169, 191],
    note: {
      vi: 'Phần trên của 門 là hai ô kín giống 日. Phần trên của 鬥 là các nét ngang ngắn, không khép thành ô. Trong tiếng Nhật ngày nay chữ 闘 viết với 門, không còn viết với 鬥.',
      en: 'The top of 門 is two closed boxes like 日. The top of 鬥 is short bars that do not close into boxes. In Japanese today 闘 is written with 門, no longer with 鬥.'
    }
  },
  {
    numbers: [177, 178],
    note: {
      vi: 'Cả hai đều chỉ da thú. 革 có hai nét sổ ngắn cắt qua nét ngang trên cùng và là bộ của đồ da (靴). 韋 không có hai nét sổ đó, và trong kanji thường dùng chủ yếu gợi âm (違, 偉).',
      en: 'Both mean animal hide. 革 has two short uprights crossing its top bar and is the radical of leather goods (靴). 韋 has no such uprights, and in common kanji it mostly hints at sound (違, 偉).'
    }
  },
  {
    numbers: [187, 195, 196],
    note: {
      vi: 'Cả ba đều có bốn chấm ở dưới. Ở 馬 và 鳥 bốn chấm nằm trong một nét móc lớn, ở 魚 thì nằm riêng dưới 田. Phần trên của 鳥 giống 白, có nét phẩy trên đầu. Phần trên của 馬 không có nét phẩy, các nét ngang thò sang phải. 魚 có ク trên đầu.',
      en: 'All three have four dots at the bottom. In 馬 and 鳥 the dots sit inside one large hooked stroke; in 魚 they stand alone under 田. The top of 鳥 looks like 白, with a short falling stroke on top. The top of 馬 has no such stroke, and its bars stick out to the right. 魚 has ク on top.'
    }
  }
];

export type RadicalConfusables = {
  /** The other radicals of the group. */
  radicals: Radical[];
  note: string;
};

/** The radicals this one is easily taken for and how to tell them apart, if it is in a group. */
export function confusableRadicalsOf(
  radical: Pick<Radical, 'number'>,
  locale: Locale
): RadicalConfusables | undefined {
  const group = inLocale(confusableRadicalGroups, locale).find((item) =>
    item.numbers.includes(radical.number)
  );

  if (!group) {
    return undefined;
  }

  const all = radicalsIn(locale);

  return {
    radicals: group.numbers
      .filter((number) => number !== radical.number)
      .flatMap((number) => all.find((item) => item.number === number) ?? []),
    note: group.note
  };
}
