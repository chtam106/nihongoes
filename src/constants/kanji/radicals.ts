import type { Locale } from '@/types/i18n.ts';
import type { ViText } from './types.ts';

/** One of the 214 traditional Kangxi radicals (部首) used to build kanji. */
export type Radical = {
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
  variantNotes?: Record<string, ViText>;
  /** Stroke count of the radical. */
  strokes: number;
  /** Sino-Vietnamese reading (Hán-Việt), e.g. `khuyển`. */
  hanViet: string;
  /** Plain meanings only - NO `hán-việt - ` prefix in vi. */
  meaning: ViText;
  /** Extra sense when used as a building block in other kanji (optional). */
  componentMeaning?: ViText;
};

/** The radical's meaning with its Hán-Việt first: `[Khuyển] con chó`. */
export function formatRadicalMeaning(radical: Radical): string {
  const capitalized = radical.hanViet.charAt(0).toUpperCase() + radical.hanViet.slice(1);

  return `[${capitalized}] ${radical.meaning.vi}`;
}

/** Component-sense gloss when the radical is used as a building block, if any. */
export function formatRadicalComponentMeaning(
  radical: Radical,
  locale: Locale
): string | undefined {
  return radical.componentMeaning?.[locale];
}

export const radicals: Radical[] = [
  {
    number: 1,
    char: '一',
    strokes: 1,
    hanViet: 'nhất',
    meaning: { vi: 'một, số một, thứ nhất, duy nhất, thống nhất, khởi đầu, toàn bộ' },
    componentMeaning: {
      vi: 'Biểu thị số lượng một, sự khởi đầu, sự thống nhất, mặt phẳng hoặc đường ranh giới trên-dưới.'
    }
  },
  {
    number: 2,
    char: '丨',
    strokes: 1,
    hanViet: 'cổn',
    meaning: { vi: 'nét sổ thẳng từ trên xuống dưới, cây gậy, trục thẳng đứng, sự thông suốt' },
    componentMeaning: {
      vi: 'Thường là nét sổ thẳng, trục dọc chia hoặc nối phần trên và dưới (như trong 中).'
    }
  },
  {
    number: 3,
    char: '丶',
    strokes: 1,
    hanViet: 'chủ',
    meaning: { vi: 'nét chấm, điểm, ngọn đèn/ánh sáng nhỏ, dấu hiệu, trọng tâm' },
    componentMeaning: { vi: 'Thường là nét chấm nhỏ, điểm nhấn (như trong 主, 丸).' }
  },
  {
    number: 4,
    char: '丿',
    strokes: 1,
    hanViet: 'phiệt',
    meaning: {
      vi: 'nét phẩy (kéo từ trên phải xuống dưới trái), sự lướt qua, chuyển động nghiêng'
    },
    componentMeaning: { vi: 'Thường chỉ là một nét phẩy trong chữ, không mang nghĩa riêng.' }
  },
  {
    number: 5,
    char: '乙',
    variants: ['乚'],
    strokes: 1,
    hanViet: 'ất',
    meaning: { vi: 'thiên can thứ hai (Ất), vật uốn cong/mầm non uốn lượn, sự chuyển tiếp' },
    componentMeaning: {
      vi: 'Thường là nét cong có móc ở đáy hoặc bên phải chữ (như trong 九, 乳), ít khi mang nghĩa riêng.'
    }
  },
  {
    number: 6,
    char: '亅',
    strokes: 1,
    hanViet: 'quyết',
    meaning: {
      vi: 'nét sổ móc (kéo thẳng xuống rồi hất móc sang trái), cái móc, sự giữ lại/kết thúc'
    },
    componentMeaning: {
      vi: 'Thường chỉ là nét sổ có móc (như trong 事, 予), không mang nghĩa riêng.'
    }
  },
  {
    number: 7,
    char: '二',
    strokes: 2,
    hanViet: 'nhị',
    meaning: { vi: 'hai, số hai, đôi, hai tầng/hai mặt, sự song song' },
    componentMeaning: {
      vi: 'Biểu thị số hai, cặp/đôi, hai tầng (trên-dưới, trời-đất). Trong 五, 井 chỉ là một phần hình dạng.'
    }
  },
  {
    number: 8,
    char: '亠',
    strokes: 2,
    hanViet: 'đầu',
    meaning: { vi: 'phần trên, phần đỉnh, nắp đậy phía trên' },
    componentMeaning: {
      vi: 'Thường đóng vai trò phần đỉnh, phần đầu hoặc nắp che phía trên của chữ.'
    }
  },
  {
    number: 9,
    char: '人',
    variants: ['亻', '𠆢'],
    strokes: 2,
    hanViet: 'nhân',
    meaning: { vi: 'người, con người, nhân loại, thân người, cá nhân' },
    componentMeaning: {
      vi: 'Thường chỉ con người, hành động/trạng thái/tính cách/quan hệ của con người.'
    }
  },
  {
    number: 10,
    char: '儿',
    strokes: 2,
    hanViet: 'nhân',
    meaning: { vi: 'chân người, người đi, trẻ con (nghĩa phụ)' },
    componentMeaning: { vi: 'Thường chỉ chân người, người đang đi (như trong 元, 先, 兄, 光).' }
  },
  {
    number: 11,
    char: '入',
    strokes: 2,
    hanViet: 'nhập',
    meaning: { vi: 'vào, đi vào, đưa vào, nhận vào, thu nạp, hòa vào, thấm vào, nộp/dâng' },
    componentMeaning: {
      vi: 'Biểu thị chuyển động đi vào/hướng vào trong, sự tiếp nhận/gia nhập/thẩm thấu.'
    }
  },
  {
    number: 12,
    char: '八',
    variants: ['丷'],
    strokes: 2,
    hanViet: 'bát',
    meaning: { vi: 'tám, số tám, tách ra, chia đều, phân tán ra hai phía' },
    componentMeaning: {
      vi: 'Thường gợi ý chia tách, phân tán, mở rộng ra hai phía, hoặc số lượng tám.'
    }
  },
  {
    number: 13,
    char: '冂',
    strokes: 2,
    hanViet: 'quynh',
    meaning: { vi: 'khung mở phía dưới, phạm vi bao ngoài, vùng đất xa (nghĩa cổ)' },
    componentMeaning: {
      vi: 'Thường tạo khung bao che phía trên và hai bên để chứa nội dung bên trong, chỉ phạm vi hoặc không gian bao bọc.'
    }
  },
  {
    number: 14,
    char: '冖',
    strokes: 2,
    hanViet: 'mịch',
    meaning: { vi: 'khăn trùm/mái che, che phủ, bao trùm từ phía trên' },
    componentMeaning: { vi: 'Thường biểu thị sự che phủ, trùm lên từ trên (như trong 写, 冠).' }
  },
  {
    number: 15,
    char: '冫',
    strokes: 2,
    hanViet: 'băng',
    meaning: { vi: 'băng, nước đá, lạnh lẽo, đông cứng, giá rét' },
    componentMeaning: {
      vi: 'Thường liên quan đến băng giá, thời tiết lạnh, cảm giác rét/lạnh hoặc trạng thái đông cứng/giảm sút.'
    }
  },
  {
    number: 16,
    char: '几',
    strokes: 2,
    hanViet: 'kỷ',
    meaning: { vi: 'cái bàn nhỏ/ghế đẩu, bệ đỡ, khung chân' },
    componentMeaning: {
      vi: 'Thường liên quan đến cái ghế, bệ đỡ (như trong 机). Trong 凡 chỉ là một phần hình dạng.'
    }
  },
  {
    number: 17,
    char: '凵',
    strokes: 2,
    hanViet: 'khảm',
    meaning: { vi: 'hố trũng/miệng hố, chỗ lõm xuống, khung mở phía trên, cái hộp/thùng mở miệng' },
    componentMeaning: {
      vi: 'Thường gợi hố, chỗ trũng, vật chứa mở phía trên (như trong 凶). Trong 出 chỉ là một phần hình dạng.'
    }
  },
  {
    number: 18,
    char: '刀',
    variants: ['刂'],
    strokes: 2,
    hanViet: 'đao',
    meaning: { vi: 'con dao, cây đao, lưỡi dao, sự cắt/gọt/phân chia/sắc bén' },
    componentMeaning: {
      vi: 'Thường liên quan đến dao/vũ khí sắc, hành động cắt, xẻ, phân chia, gọt giũa hoặc tính sắc bén/quyết đoán.'
    }
  },
  {
    number: 19,
    char: '力',
    strokes: 2,
    hanViet: 'lực',
    meaning: { vi: 'sức mạnh, sức lực, năng lực, nỗ lực, sự tác động' },
    componentMeaning: {
      vi: 'Thường biểu thị sức lực, sự cố gắng, khả năng hành động hoặc sự tác động mạnh.'
    }
  },
  {
    number: 20,
    char: '勹',
    strokes: 2,
    hanViet: 'bao',
    meaning: { vi: 'bao bọc, ôm lấy, gói lại, bao quanh' },
    componentMeaning: {
      vi: 'Thường biểu thị sự bao bọc, gói ghém, ôm lấy hoặc giới hạn bên trong một đường bao.'
    }
  },
  {
    number: 21,
    char: '匕',
    strokes: 2,
    hanViet: 'chủy',
    meaning: { vi: 'cái thìa/muỗng, dao găm nhỏ, vật có đầu mũi/cong' },
    componentMeaning: {
      vi: 'Thường gợi hình cái thìa hoặc người quay ngược. Trong 化 bộ này gợi sự biến đổi. Trong 北 chỉ là một phần hình dạng.'
    }
  },
  {
    number: 22,
    char: '匚',
    strokes: 2,
    hanViet: 'phương',
    meaning: { vi: 'cái hộp/tráp/tủ đựng mở một phía, khung vuông mở bên phải' },
    componentMeaning: { vi: 'Thường gợi ý hộp đựng, vật chứa hoặc khung bao che một phần.' }
  },
  {
    number: 23,
    char: '匸',
    strokes: 2,
    hanViet: 'hễ',
    meaning: { vi: 'che giấu, ẩn náu, khuất lấp, khung che chắn' },
    componentMeaning: { vi: 'Thường liên quan đến sự che khuất, ẩn giấu hoặc khung bao bọc.' }
  },
  {
    number: 24,
    char: '十',
    strokes: 2,
    hanViet: 'thập',
    meaning: { vi: 'mười, số mười, đầy đủ/hoàn chỉnh, giao nhau hình chữ thập' },
    componentMeaning: { vi: 'Biểu thị số mười, sự giao cắt/hội tụ, hoặc tính đầy đủ.' }
  },
  {
    number: 25,
    char: '卜',
    strokes: 2,
    hanViet: 'bốc',
    meaning: { vi: 'xem bói, bói toán, dự đoán, vết rạn/dấu hiệu trên mai rùa/xương thú khi bói' },
    componentMeaning: {
      vi: 'Thường liên quan đến bói toán, đoán định, dấu hiệu (như trong 占), đôi khi gợi âm (như trong 朴).'
    }
  },
  {
    number: 26,
    char: '卩',
    variants: ['⺋'],
    strokes: 2,
    hanViet: 'tiết',
    meaning: { vi: 'người quỳ, ấn tín/thẻ tín vật, đốt tre (nghĩa của tên gọi Tiết)' },
    componentMeaning: {
      vi: 'Thường chỉ người quỳ (như trong 印, 危, 卵), hoặc liên quan đến ấn tín/quyền lực.'
    }
  },
  {
    number: 27,
    char: '厂',
    strokes: 2,
    hanViet: 'hán',
    meaning: { vi: 'vách đá, sườn núi, mái đá che chắn từ trên và bên trái' },
    componentMeaning: {
      vi: 'Thường chỉ vách đá, chỗ trú dưới mái đá, hoặc tính chất liên quan đến bề mặt/nền tảng.'
    }
  },
  {
    number: 28,
    char: '厶',
    strokes: 2,
    hanViet: 'khư, tư',
    meaning: { vi: 'riêng tư, cá nhân, tự mình' },
    componentMeaning: {
      vi: 'Thường chỉ là thành tố cấu tạo (như trong 去, 参), ít khi mang nghĩa riêng.'
    }
  },
  {
    number: 29,
    char: '又',
    strokes: 2,
    hanViet: 'hựu',
    meaning: { vi: 'lại, một lần nữa, thêm nữa, bàn tay phải (nghĩa gốc tượng hình)' },
    componentMeaning: {
      vi: 'Thường liên quan đến bàn tay/thao tác cầm nắm (như trong 取, 受), hoặc sự lặp lại/thêm vào.'
    }
  },
  {
    number: 30,
    char: '口',
    strokes: 3,
    hanViet: 'khẩu',
    meaning: { vi: 'cái miệng, cửa/lối ra vào, lỗ hổng, lời nói, ăn uống, nhân khẩu' },
    componentMeaning: {
      vi: 'Thường liên quan đến miệng, hoạt động của miệng (ăn, uống, nói, kêu, thở), hoặc cửa/lối thông.'
    }
  },
  {
    number: 31,
    char: '囗',
    strokes: 3,
    hanViet: 'vi',
    meaning: { vi: 'vây quanh, bao bọc kín bốn phía, biên giới, vòng tròn khép kín' },
    componentMeaning: {
      vi: 'Biểu thị sự bao quanh, vây kín, ranh giới, lãnh thổ, khu vực khép kín.'
    }
  },
  {
    number: 32,
    char: '土',
    strokes: 3,
    hanViet: 'thổ',
    meaning: { vi: 'đất, đất đai, mặt đất, thổ nhưỡng, địa điểm, quê hương' },
    componentMeaning: {
      vi: 'Thường liên quan đến đất đai, địa hình, công trình xây dựng, nơi chốn, nền tảng.'
    }
  },
  {
    number: 33,
    char: '士',
    strokes: 3,
    hanViet: 'sĩ',
    meaning: { vi: 'kẻ sĩ, học trò, người có học thức/tài đức, chiến binh, đàn ông trưởng thành' },
    componentMeaning: {
      vi: 'Liên quan đến kẻ sĩ, người có học, nam giới. Trong 仕 bộ này gợi âm. Trong 売, 声 chỉ là hình dạng còn lại sau khi chữ được giản hóa.'
    }
  },
  {
    number: 34,
    char: '夂',
    strokes: 3,
    hanViet: 'truy',
    meaning: { vi: 'đi chậm, bước theo sau, đến sau' },
    componentMeaning: { vi: 'Thường gợi bước chân, sự di chuyển chậm rãi (như trong 夏, 変).' }
  },
  {
    number: 35,
    char: '夊',
    strokes: 3,
    hanViet: 'tuy',
    meaning: { vi: 'đi chậm rãi, lê bước, bước đi kéo dài' },
    componentMeaning: {
      vi: 'Gợi bước chân đi chậm. Ít gặp riêng, thường lẫn với bộ 夂 trông gần giống.'
    }
  },
  {
    number: 36,
    char: '夕',
    strokes: 3,
    hanViet: 'tịch',
    meaning: { vi: 'chiều tối, hoàng hôn, ban đêm, trăng khuyết đầu tối' },
    componentMeaning: {
      vi: 'Thường liên quan đến buổi tối, ban đêm, ánh trăng, thời gian cuối ngày.'
    }
  },
  {
    number: 37,
    char: '大',
    strokes: 3,
    hanViet: 'đại',
    meaning: { vi: 'to lớn, rộng lớn, vĩ đại, trưởng thành, người dang tay chân' },
    componentMeaning: {
      vi: 'Biểu thị sự to lớn, rộng mở, mức độ cao, hoặc hình dáng con người dang tay.'
    }
  },
  {
    number: 38,
    char: '女',
    strokes: 3,
    hanViet: 'nữ',
    meaning: { vi: 'phụ nữ, con gái, giới nữ' },
    componentMeaning: {
      vi: 'Thường liên quan đến phụ nữ, quan hệ gia đình/hôn nhân, họ tộc, đôi khi gợi âm (như trong 如).'
    }
  },
  {
    number: 39,
    char: '子',
    strokes: 3,
    hanViet: 'tử',
    meaning: { vi: 'con, trẻ con, con cái, hạt giống, thầy/bậc hiền triết' },
    componentMeaning: {
      vi: 'Thường liên quan đến trẻ em, con cháu, sự sinh sôi/hạt giống, và gợi âm trong 字.'
    }
  },
  {
    number: 40,
    char: '宀',
    strokes: 3,
    hanViet: 'miên',
    meaning: { vi: 'mái nhà, ngôi nhà, sự che chở bên trong' },
    componentMeaning: {
      vi: 'Thường liên quan đến nhà cửa, nơi ở, không gian trong nhà, sự che chở, bình yên.'
    }
  },
  {
    number: 41,
    char: '寸',
    strokes: 3,
    hanViet: 'thốn',
    meaning: { vi: 'tấc (đơn vị đo độ dài), bàn tay/cổ tay (bắt mạch), phép tắc, một chút' },
    componentMeaning: {
      vi: 'Thường liên quan đến bàn tay/thao tác tay (như trong 射, 導), đo lường, quy tắc/pháp độ, và gợi âm trong 村.'
    }
  },
  {
    number: 42,
    char: '小',
    variants: ['⺌'],
    strokes: 3,
    hanViet: 'tiểu',
    meaning: { vi: 'nhỏ, bé, ít, trẻ nhỏ, chi tiết nhỏ' },
    componentMeaning: { vi: 'Biểu thị kích thước nhỏ, số lượng ít, sự tinh tế.' }
  },
  {
    number: 43,
    char: '尢',
    strokes: 3,
    hanViet: 'uông',
    meaning: { vi: 'người thọt chân, yếu ớt, cong vẹo' },
    componentMeaning: {
      vi: 'Thường gợi chân què, sự lệch lạc. Trong 就 chỉ là một phần hình dạng.'
    }
  },
  {
    number: 44,
    char: '尸',
    strokes: 3,
    hanViet: 'thi',
    meaning: { vi: 'xác chết, thi thể, người ngồi/nằm, mái che/nơi ở' },
    componentMeaning: {
      vi: 'Thường liên quan đến thân thể/tư thế con người (như trong 尾, 居), hoặc nhà cửa/mái che (như trong 屋).'
    }
  },
  {
    number: 45,
    char: '屮',
    strokes: 3,
    hanViet: 'triệt',
    meaning: { vi: 'mầm non mới nhú, cỏ non đâm chồi' },
    componentMeaning: {
      vi: 'Gợi ý sự nảy mầm, cây non (như trong 屯). Ít gặp trong kanji thông dụng.'
    }
  },
  {
    number: 46,
    char: '山',
    strokes: 3,
    hanViet: 'sơn',
    meaning: { vi: 'núi, ngọn núi, đồi núi, vùng núi' },
    componentMeaning: { vi: 'Thường liên quan đến núi non, địa hình cao, đá, đảo, sự vững chãi.' }
  },
  {
    number: 47,
    char: '巛',
    variants: ['川'],
    strokes: 3,
    hanViet: 'xuyên',
    meaning: { vi: 'sông ngòi, dòng nước chảy, suối' },
    componentMeaning: { vi: 'Thường liên quan đến sông suối, dòng chảy (như trong 州, 巡).' }
  },
  {
    number: 48,
    char: '工',
    strokes: 3,
    hanViet: 'công',
    meaning: { vi: 'thợ thủ công, công việc, kỹ thuật, thước thợ (nghĩa cổ)' },
    componentMeaning: {
      vi: 'Thường liên quan đến lao động, chế tác, kỹ năng (như trong 巧), và hay gợi âm (như trong 江, 紅, 功).'
    }
  },
  {
    number: 49,
    char: '己',
    strokes: 3,
    hanViet: 'kỷ',
    meaning: { vi: 'bản thân, chính mình, thiên can thứ sáu (Kỷ)' },
    componentMeaning: { vi: 'Liên quan đến bản thân. Hay gợi âm (như trong 記, 紀, 起).' }
  },
  {
    number: 50,
    char: '巾',
    strokes: 3,
    hanViet: 'cân',
    meaning: { vi: 'cái khăn, mảnh vải, lụa là, rèm/trướng' },
    componentMeaning: { vi: 'Thường liên quan đến vải vóc, khăn, quần áo, cờ, rèm, đồ dệt may.' }
  },
  {
    number: 51,
    char: '干',
    strokes: 3,
    hanViet: 'can',
    meaning: { vi: 'cái khiên/mộc đỡ, can thiệp, phạm vào, khô ráo, thiên can' },
    componentMeaning: {
      vi: 'Thường liên quan đến vũ khí phòng vệ, sự can dự, sự khô/cạn, và hay gợi âm (như trong 汗, 刊, 肝). Trong 平, 年, 幸 chỉ là một phần hình dạng.'
    }
  },
  {
    number: 52,
    char: '幺',
    strokes: 3,
    hanViet: 'yêu',
    meaning: { vi: 'nhỏ bé, út, sợi tơ mảnh, non nớt' },
    componentMeaning: { vi: 'Thường biểu thị sự nhỏ bé, mỏng manh, sợi tơ nhỏ (như trong 幼, 幽).' }
  },
  {
    number: 53,
    char: '广',
    strokes: 3,
    hanViet: 'nghiễm',
    meaning: { vi: 'mái nhà rộng, hiên nhà, tòa nhà lớn' },
    componentMeaning: {
      vi: 'Thường liên quan đến nhà cửa, công trình kiến trúc, cửa hàng, phủ đệ, không gian có mái che.'
    }
  },
  {
    number: 54,
    char: '廴',
    strokes: 3,
    hanViet: 'dẫn',
    meaning: { vi: 'bước dài, kéo dài, di chuyển xa' },
    componentMeaning: { vi: 'Thường liên quan đến sự kéo dài, bước đi dài, xây dựng/triển khai.' }
  },
  {
    number: 55,
    char: '廾',
    strokes: 3,
    hanViet: 'củng',
    meaning: { vi: 'chắp hai tay, dâng lên bằng hai tay' },
    componentMeaning: { vi: 'Thường biểu thị hai tay nâng, dâng, giữ (như trong 弄, 弊).' }
  },
  {
    number: 56,
    char: '弋',
    strokes: 3,
    hanViet: 'dặc',
    meaning: { vi: 'bắn tên có buộc dây, cái cọc gỗ, phép tắc' },
    componentMeaning: { vi: 'Thường liên quan đến mũi tên/săn bắn, cọc gỗ. Gặp trong 式, 弐.' }
  },
  {
    number: 57,
    char: '弓',
    strokes: 3,
    hanViet: 'cung',
    meaning: { vi: 'cây cung (bắn tên), hình vòng cung, uốn cong' },
    componentMeaning: { vi: 'Thường liên quan đến cung tên, bắn tên, lực căng/giãn, hình cong.' }
  },
  {
    number: 58,
    char: '彐',
    strokes: 3,
    hanViet: 'kệ',
    meaning: { vi: 'đầu con lợn/nhím, bàn tay nắm' },
    componentMeaning: {
      vi: 'Thường là dạng bàn tay (như trong 争, 事, 君), có khi gợi hình đầu thú (như trong 彙).'
    }
  },
  {
    number: 59,
    char: '彡',
    strokes: 3,
    hanViet: 'sam',
    meaning: { vi: 'lông dài, tóc, hoa văn trang trí' },
    componentMeaning: {
      vi: 'Thường liên quan đến hình dáng, hoa văn, màu sắc trang trí, tóc/lông hoặc ánh sáng/bóng.'
    }
  },
  {
    number: 60,
    char: '彳',
    strokes: 3,
    hanViet: 'xích',
    meaning: { vi: 'bước chân trái, bước đi ngắn, đường đi' },
    componentMeaning: {
      vi: 'Thường liên quan đến việc đi lại, hành động di chuyển, đường sá, sự chờ đợi/theo sau.'
    }
  },
  {
    number: 61,
    char: '心',
    variants: ['忄', '㣺'],
    strokes: 4,
    hanViet: 'tâm',
    meaning: { vi: 'trái tim, tấm lòng, tâm trí, tinh thần, trung tâm' },
    componentMeaning: {
      vi: 'Thường liên quan đến tình cảm, cảm xúc, suy nghĩ, tâm lý, tính cách, ý chí.'
    }
  },
  {
    number: 62,
    char: '戈',
    strokes: 4,
    hanViet: 'qua',
    meaning: { vi: 'cây qua (vũ khí cổ có lưỡi ngang), chiến tranh, binh đao' },
    componentMeaning: { vi: 'Thường liên quan đến vũ khí, chiến đấu, phòng vệ (như trong 戦, 戒).' }
  },
  {
    number: 63,
    char: '戸',
    strokes: 4,
    hanViet: 'hộ',
    meaning: { vi: 'cánh cửa một cánh, cửa nhà, hộ gia đình' },
    componentMeaning: { vi: 'Thường liên quan đến cửa ra vào, nhà cửa, phòng ốc, hộ gia đình.' }
  },
  {
    number: 64,
    char: '手',
    variants: ['扌'],
    strokes: 4,
    hanViet: 'thủ',
    meaning: { vi: 'bàn tay, cánh tay, người làm nghề, thao tác' },
    componentMeaning: {
      vi: 'Thường liên quan đến các hành động của bàn tay (cầm, nắm, đánh, đẩy, ném, giữ, mở...).'
    }
  },
  {
    number: 65,
    char: '支',
    strokes: 4,
    hanViet: 'chi',
    meaning: { vi: 'cành cây, nhánh, chi nhánh, chống đỡ, chi trả' },
    componentMeaning: {
      vi: 'Thường liên quan đến cành nhánh, sự phân chia, chống đỡ, và hay gợi âm (như trong 枝, 技).'
    }
  },
  {
    number: 66,
    char: '攴',
    variants: ['攵'],
    strokes: 4,
    hanViet: 'phộc',
    meaning: { vi: 'đánh khẽ, gõ nhẹ, tay cầm roi/gậy thúc giục' },
    componentMeaning: {
      vi: 'Thường biểu thị hành động tác động, sửa chữa, cai quản, dạy dỗ, đánh/gõ.'
    }
  },
  {
    number: 67,
    char: '文',
    strokes: 4,
    hanViet: 'văn',
    meaning: { vi: 'văn chương, chữ viết, hoa văn, văn hóa, vẻ đẹp' },
    componentMeaning: {
      vi: 'Thường liên quan đến chữ viết, hoa văn, học vấn, văn hóa, và gợi âm trong 紋, 蚊.'
    }
  },
  {
    number: 68,
    char: '斗',
    strokes: 4,
    hanViet: 'đẩu',
    meaning: { vi: 'cái đấu (dụng cụ đong lường), chòm sao Bắc Đẩu' },
    componentMeaning: {
      vi: 'Thường liên quan đến việc đong đo, phân chia, vật chứa (như trong 料).'
    }
  },
  {
    number: 69,
    char: '斤',
    strokes: 4,
    hanViet: 'cân',
    meaning: { vi: 'cái rìu, đơn vị cân nặng (cân/600g)' },
    componentMeaning: {
      vi: 'Thường liên quan đến rìu/búa, hành động chặt/cắt/đứt (như trong 新, 断), và gợi âm trong 近.'
    }
  },
  {
    number: 70,
    char: '方',
    strokes: 4,
    hanViet: 'phương',
    meaning: { vi: 'phương hướng, hình vuông, phương pháp, phía/bên' },
    componentMeaning: {
      vi: 'Thường liên quan đến phương hướng, khu vực, cách thức. Ở bên trái chữ như 旅, 族, 旗 thì gợi hình lá cờ. Hay gợi âm (như trong 放, 訪, 防).'
    }
  },
  {
    number: 71,
    char: '无',
    variants: ['旡'],
    strokes: 4,
    hanViet: 'vô',
    meaning: { vi: 'không, không có, nghẹn hơi (nghĩa cổ)' },
    componentMeaning: {
      vi: 'Thường biểu thị sự phủ định/không có. Trong 既 chỉ là một phần hình dạng.'
    }
  },
  {
    number: 72,
    char: '日',
    strokes: 4,
    hanViet: 'nhật',
    meaning: { vi: 'mặt trời, ban ngày, ngày, ánh nắng, thời gian' },
    componentMeaning: {
      vi: 'Thường liên quan đến mặt trời, ánh sáng, thời tiết, ngày tháng, thời gian.'
    }
  },
  {
    number: 73,
    char: '曰',
    strokes: 4,
    hanViet: 'viết',
    meaning: { vi: 'nói rằng, gọi là' },
    componentMeaning: {
      vi: 'Thường liên quan đến lời nói, phát biểu. Trong nhiều chữ (書, 最, 曲) chỉ là một phần hình dạng.'
    }
  },
  {
    number: 74,
    char: '月',
    strokes: 4,
    hanViet: 'nguyệt',
    meaning: { vi: 'mặt trăng, tháng, ánh trăng' },
    componentMeaning: {
      vi: 'Thường liên quan đến mặt trăng, tháng, thời gian, ánh sáng đêm. Nhiều chữ có 月 bên trái hoặc ở dưới (⺼, như 肝, 腕, 胃) thực chất là biến thể của bộ Nhục 肉 và chỉ bộ phận cơ thể.'
    }
  },
  {
    number: 75,
    char: '木',
    strokes: 4,
    hanViet: 'mộc',
    meaning: { vi: 'cây, gỗ, chất liệu gỗ, đồ gỗ' },
    componentMeaning: {
      vi: 'Thường liên quan đến cây cối, rừng, gỗ, đồ vật làm bằng gỗ, thực vật.'
    }
  },
  {
    number: 76,
    char: '欠',
    strokes: 4,
    hanViet: 'khiếm',
    meaning: { vi: 'thiếu thốn, ngáp, há miệng' },
    componentMeaning: {
      vi: 'Thường liên quan đến hoạt động của miệng/hơi thở (ngáp, uống, hát, thổi) hoặc sự thiếu hụt.'
    }
  },
  {
    number: 77,
    char: '止',
    strokes: 4,
    hanViet: 'chỉ',
    meaning: { vi: 'dừng lại, ngừng, bàn chân (nghĩa gốc tượng hình)' },
    componentMeaning: { vi: 'Thường liên quan đến bàn chân, sự bước đi, dừng lại, ngăn chặn.' }
  },
  {
    number: 78,
    char: '歹',
    strokes: 4,
    hanViet: 'đãi, ngạt',
    meaning: { vi: 'xấu xa, tàn hại, xương tàn, cái chết' },
    componentMeaning: { vi: 'Thường liên quan đến cái chết, sự hủy hoại, thương vong, điều xấu.' }
  },
  {
    number: 79,
    char: '殳',
    strokes: 4,
    hanViet: 'thù',
    meaning: { vi: 'binh khí dài bằng tre/gỗ, đánh đập, thao tác bằng tay cầm gậy' },
    componentMeaning: {
      vi: 'Thường liên quan đến hành động đánh, phá, thao tác mạnh (như trong 殴, 段, 殺).'
    }
  },
  {
    number: 80,
    char: '毋',
    strokes: 4,
    hanViet: 'vô',
    meaning: { vi: 'chớ, đừng, không được' },
    componentMeaning: {
      vi: 'Thường biểu thị sự cấm đoán/phủ định. Trong 毎, 毒, 母 bộ này chỉ là một phần hình dạng (phần 母), còn 毎 lại gợi âm trong 海, 梅.'
    }
  },
  {
    number: 81,
    char: '比',
    strokes: 4,
    hanViet: 'tỷ',
    meaning: { vi: 'so sánh, sánh ngang, kề cận, theo sát' },
    componentMeaning: {
      vi: 'Thường liên quan đến sự so sánh, xếp hàng sát nhau, và gợi âm trong 批.'
    }
  },
  {
    number: 82,
    char: '毛',
    strokes: 4,
    hanViet: 'mao',
    meaning: { vi: 'lông, tóc, lông thú, len dạ' },
    componentMeaning: { vi: 'Thường liên quan đến lông, tóc, đồ dệt từ lông/len.' }
  },
  {
    number: 83,
    char: '氏',
    strokes: 4,
    hanViet: 'thị',
    meaning: { vi: 'họ, dòng họ, thị tộc, danh xưng tôn kính' },
    componentMeaning: {
      vi: 'Thường liên quan đến dòng họ, gia tộc. Hay gợi âm (như trong 紙, và dạng 氐 trong 低, 底).'
    }
  },
  {
    number: 84,
    char: '气',
    strokes: 4,
    hanViet: 'khí',
    meaning: { vi: 'hơi, không khí, khí chất, hơi nước' },
    componentMeaning: {
      vi: 'Thường liên quan đến không khí, hơi nước, thời tiết, tinh thần/khí lực.'
    }
  },
  {
    number: 85,
    char: '水',
    variants: ['氵', '氺'],
    strokes: 4,
    hanViet: 'thủy',
    meaning: { vi: 'nước, dòng nước, sông biển, chất lỏng' },
    componentMeaning: {
      vi: 'Thường liên quan đến nước, sông biển, ao hồ, mưa, chất lỏng, các hoạt động với nước (rửa, bơi, chảy, chìm...).'
    }
  },
  {
    number: 86,
    char: '火',
    variants: ['灬'],
    strokes: 4,
    hanViet: 'hỏa',
    meaning: { vi: 'lửa, ngọn lửa, ánh sáng nóng, sự cháy, nóng nảy' },
    componentMeaning: {
      vi: 'Thường liên quan đến lửa, nhiệt độ cao, nấu nướng, đốt cháy, ánh sáng chói, sự nóng nảy.'
    }
  },
  {
    number: 87,
    char: '爪',
    variants: ['爫'],
    strokes: 4,
    hanViet: 'trảo',
    meaning: { vi: 'móng vuốt, vuốt thú, bàn tay úp xuống' },
    componentMeaning: {
      vi: 'Thường biểu thị bàn tay từ trên đưa xuống để hái, nắm, giữ hoặc móng vuốt.'
    }
  },
  {
    number: 88,
    char: '父',
    strokes: 4,
    hanViet: 'phụ',
    meaning: { vi: 'cha, bố, người đàn ông lớn tuổi' },
    componentMeaning: { vi: 'Thường liên quan đến người cha, bậc trưởng bối nam giới.' }
  },
  {
    number: 89,
    char: '爻',
    strokes: 4,
    hanViet: 'hào',
    meaning: { vi: 'hào (vạch trong quẻ Kinh Dịch), đan chéo, giao nhau' },
    componentMeaning: { vi: 'Thường gợi ý sự đan xen, giao thoa (như trong 爽).' }
  },
  {
    number: 90,
    char: '爿',
    variants: ['丬'],
    strokes: 4,
    hanViet: 'tường',
    meaning: { vi: 'tấm ván gỗ, mảnh gỗ xẻ, cái giường' },
    componentMeaning: {
      vi: 'Thường liên quan đến tấm gỗ xẻ, cái giường. Ở dạng 丬 hay gợi âm (như trong 将, 状).'
    }
  },
  {
    number: 91,
    char: '片',
    strokes: 4,
    hanViet: 'phiến',
    meaning: { vi: 'mảnh, tấm, miếng mỏng (gỗ, giấy, đá), một phía' },
    componentMeaning: { vi: 'Thường liên quan đến vật mỏng dẹt, tấm ván, thẻ, một phần/một mảnh.' }
  },
  {
    number: 92,
    char: '牙',
    strokes: 4,
    hanViet: 'nha',
    meaning: { vi: 'răng nanh, răng hàm, ngà voi' },
    componentMeaning: { vi: 'Thường liên quan đến răng/ngà, và hay gợi âm (như trong 芽, 雅).' }
  },
  {
    number: 93,
    char: '牛',
    variants: ['牜', '⺧'],
    strokes: 4,
    hanViet: 'ngưu',
    meaning: { vi: 'con trâu, con bò, gia súc lớn' },
    componentMeaning: {
      vi: 'Thường liên quan đến trâu bò, chăn nuôi, vật nuôi, vật phẩm hoặc sự hy sinh.'
    }
  },
  {
    number: 94,
    char: '犬',
    variants: ['犭'],
    strokes: 4,
    hanViet: 'khuyển',
    meaning: { vi: 'con chó' },
    componentMeaning: { vi: 'Thường liên quan đến loài chó, thú hoang hoặc săn bắn.' }
  },
  {
    number: 95,
    char: '玄',
    strokes: 5,
    hanViet: 'huyền',
    meaning: { vi: 'màu đen huyền, sâu xa, huyền bí, thâm thúy' },
    componentMeaning: { vi: 'Thường gợi ý sự sâu thẳm, huyền bí, màu tối, và gợi âm trong 弦.' }
  },
  {
    number: 96,
    char: '玉',
    variants: ['王'],
    strokes: 5,
    hanViet: 'ngọc',
    meaning: { vi: 'đá quý, ngọc bích, vật báu' },
    componentMeaning: {
      vi: 'Thường liên quan đến ngọc, đá quý, trang sức, vật báu. 王 đứng bên trái chữ (như 球, 理, 現) nghĩa là ngọc, không phải vua.'
    }
  },
  {
    number: 97,
    char: '瓜',
    strokes: 5,
    hanViet: 'qua',
    meaning: { vi: 'quả dưa, các loài dây leo có quả (dưa, bí)' },
    componentMeaning: { vi: 'Thường liên quan đến các loại dưa/bầu bí, và gợi âm trong 孤, 弧.' }
  },
  {
    number: 98,
    char: '瓦',
    strokes: 5,
    hanViet: 'ngõa',
    meaning: { vi: 'viên ngói, đồ gốm nung' },
    componentMeaning: { vi: 'Thường liên quan đến ngói lợp, đồ sành sứ, gốm.' }
  },
  {
    number: 99,
    char: '甘',
    strokes: 5,
    hanViet: 'cam',
    meaning: { vi: 'ngọt, vị ngọt, ngon lành, cam tâm/bằng lòng' },
    componentMeaning: { vi: 'Thường liên quan đến vị ngọt, sự hài lòng, và gợi âm trong 紺.' }
  },
  {
    number: 100,
    char: '生',
    strokes: 5,
    hanViet: 'sinh',
    meaning: { vi: 'sống, sinh ra, nảy nở, tươi sống, học sinh, cuộc đời' },
    componentMeaning: {
      vi: 'Thường liên quan đến sự sống, sinh trưởng, sinh sản, và hay gợi âm (như trong 性, 姓, 星).'
    }
  },
  {
    number: 101,
    char: '用',
    strokes: 5,
    hanViet: 'dụng',
    meaning: { vi: 'dùng, sử dụng, công dụng, việc cần làm' },
    componentMeaning: { vi: 'Thường biểu thị sự sử dụng, tác dụng. Dạng 甬 gợi âm trong 通, 痛.' }
  },
  {
    number: 102,
    char: '田',
    strokes: 5,
    hanViet: 'điền',
    meaning: { vi: 'ruộng, cánh đồng, đất canh tác' },
    componentMeaning: {
      vi: 'Thường liên quan đến ruộng đất, nông nghiệp, khu vực, ranh giới, bản vẽ.'
    }
  },
  {
    number: 103,
    char: '疋',
    variants: ['⺪'],
    strokes: 5,
    hanViet: 'thất, sơ',
    meaning: { vi: 'tấm vải (đơn vị đo vải), chân (nghĩa cổ)' },
    componentMeaning: {
      vi: 'Thường gợi hình chân, bước đi (như trong 疑, 疎). Khi đứng riêng, 疋 còn là đơn vị đếm tấm vải.'
    }
  },
  {
    number: 104,
    char: '疒',
    strokes: 5,
    hanViet: 'nạch',
    meaning: { vi: 'bệnh tật, đau ốm, nằm giường bệnh' },
    componentMeaning: { vi: 'Hầu như luôn chỉ bệnh tật, triệu chứng đau ốm, mệt mỏi, vết thương.' }
  },
  {
    number: 105,
    char: '癶',
    strokes: 5,
    hanViet: 'bát',
    meaning: { vi: 'hai bàn chân bước ra, gạt ra, mở rộng' },
    componentMeaning: { vi: 'Thường gợi ý bước chân, sự xuất phát, leo lên.' }
  },
  {
    number: 106,
    char: '白',
    strokes: 5,
    hanViet: 'bạch',
    meaning: { vi: 'màu trắng, sáng sủa, rõ ràng, trong sạch, nói/trình bày' },
    componentMeaning: {
      vi: 'Thường liên quan đến màu trắng, ánh sáng, sự rõ ràng, và hay gợi âm (như trong 拍, 泊, 迫). Trong 的, 皆 chỉ là một phần hình dạng.'
    }
  },
  {
    number: 107,
    char: '皮',
    strokes: 5,
    hanViet: 'bì',
    meaning: { vi: 'da, lớp vỏ bên ngoài (da người, da thú, vỏ cây)' },
    componentMeaning: {
      vi: 'Thường liên quan đến da, vỏ bọc bên ngoài, sự tách vỏ, và hay gợi âm (như trong 彼, 被, 波, 破).'
    }
  },
  {
    number: 108,
    char: '皿',
    strokes: 5,
    hanViet: 'mãnh',
    meaning: { vi: 'cái đĩa, bát, mâm, đồ đựng thức ăn' },
    componentMeaning: { vi: 'Thường liên quan đến chén đĩa, đồ đựng, vật chứa thức ăn/chất lỏng.' }
  },
  {
    number: 109,
    char: '目',
    strokes: 5,
    hanViet: 'mục',
    meaning: { vi: 'con mắt, nhìn, ánh mắt, mục lục, đầu mục' },
    componentMeaning: { vi: 'Thường liên quan đến đôi mắt, thị giác, hành động nhìn/ngủ.' }
  },
  {
    number: 110,
    char: '矛',
    strokes: 5,
    hanViet: 'mâu',
    meaning: { vi: 'cây giáo, cây mâu (vũ khí đâm)' },
    componentMeaning: { vi: 'Thường liên quan đến giáo mác, vũ khí, và gợi âm trong 務.' }
  },
  {
    number: 111,
    char: '矢',
    strokes: 5,
    hanViet: 'thỉ',
    meaning: { vi: 'mũi tên, thẳng như tên bắn, thề thốt' },
    componentMeaning: {
      vi: 'Thường liên quan đến mũi tên, độ dài/ngắn, sự thẳng thắn hoặc hiểu biết nhanh nhạy.'
    }
  },
  {
    number: 112,
    char: '石',
    strokes: 5,
    hanViet: 'thạch',
    meaning: { vi: 'đá, tảng đá, khoáng vật' },
    componentMeaning: {
      vi: 'Thường liên quan đến đá, sỏi cát, vật cứng, dụng cụ bằng đá (mài, nghiền, đập).'
    }
  },
  {
    number: 113,
    char: '示',
    variants: ['礻'],
    strokes: 5,
    hanViet: 'thị, kỳ',
    meaning: { vi: 'thần linh, tế lễ, chỉ bảo, bày tỏ, dấu hiệu trời đất' },
    componentMeaning: {
      vi: 'Thường liên quan đến thần linh, tôn giáo, lễ nghi, cúng tế, phúc họa, sự chỉ bảo.'
    }
  },
  {
    number: 114,
    char: '禸',
    strokes: 5,
    hanViet: 'nhựu',
    meaning: { vi: 'vết chân thú, dấu chân dẫm lên đất' },
    componentMeaning: { vi: 'Thường gợi dấu chân thú. Ít gặp trong kanji thông dụng.' }
  },
  {
    number: 115,
    char: '禾',
    strokes: 5,
    hanViet: 'hòa',
    meaning: { vi: 'cây lúa, ngũ cốc, hoa màu' },
    componentMeaning: {
      vi: 'Thường liên quan đến lúa gạo, ngũ cốc, mùa màng, nông nghiệp, thuế lương thực.'
    }
  },
  {
    number: 116,
    char: '穴',
    strokes: 5,
    hanViet: 'huyệt',
    meaning: { vi: 'hang động, cái lỗ, hố sâu, huyệt mộ' },
    componentMeaning: {
      vi: 'Thường liên quan đến hang hốc, lỗ hổng, khoảng trống, hoặc sự đào sâu (như trong 究, nghiên cứu).'
    }
  },
  {
    number: 117,
    char: '立',
    strokes: 5,
    hanViet: 'lập',
    meaning: { vi: 'đứng, đứng thẳng, thiết lập, dựng lên, lập tức' },
    componentMeaning: {
      vi: 'Thường liên quan đến tư thế đứng, sự dựng lập, vị trí (như trong 位), và gợi âm trong 粒. Trong 章, 童 chỉ là một phần hình dạng.'
    }
  },
  {
    number: 118,
    char: '竹',
    variants: ['⺮'],
    strokes: 6,
    hanViet: 'trúc',
    meaning: { vi: 'cây tre, cây trúc, đồ làm bằng tre' },
    componentMeaning: {
      vi: 'Thường liên quan đến tre trúc, vật dụng đan lát từ tre, thẻ tre ghi chép, nhạc cụ sáo trúc.'
    }
  },
  {
    number: 119,
    char: '米',
    strokes: 6,
    hanViet: 'mễ',
    meaning: { vi: 'gạo, hạt gạo, ngũ cốc đã xát vỏ' },
    componentMeaning: {
      vi: 'Thường liên quan đến gạo, lương thực, bột, hạt nhỏ li ti, sự tinh túy.'
    }
  },
  {
    number: 120,
    char: '糸',
    strokes: 6,
    hanViet: 'mịch',
    meaning: { vi: 'sợi tơ nhỏ, chỉ, dây, tơ lụa' },
    componentMeaning: {
      vi: 'Thường liên quan đến sợi chỉ, dây buộc, vải lụa, dệt may, sự kết nối/liên tục.'
    }
  },
  {
    number: 121,
    char: '缶',
    strokes: 6,
    hanViet: 'phẫu',
    meaning: { vi: 'cái vò, bình sành, chum vại bằng đất nung' },
    componentMeaning: {
      vi: 'Thường liên quan đến đồ gốm sành, bình vại đựng rượu/nước, sự rỗng/thiếu.'
    }
  },
  {
    number: 122,
    char: '网',
    variants: ['罒'],
    strokes: 6,
    hanViet: 'võng',
    meaning: { vi: 'cái lưới, mạng lưới, bẫy lưới' },
    componentMeaning: {
      vi: 'Thường liên quan đến lưới đánh cá/bẫy thú, sự giam giữ, phạm tội/hình phạt, bao trùm.'
    }
  },
  {
    number: 123,
    char: '羊',
    variants: ['⺶'],
    strokes: 6,
    hanViet: 'dương',
    meaning: { vi: 'con cừu, con dê, điều tốt lành (đồng nguyên với 祥)' },
    componentMeaning: {
      vi: 'Thường liên quan đến cừu/dê, bầy đàn, vẻ đẹp (美), điều lành, sự nuôi dưỡng.'
    }
  },
  {
    number: 124,
    char: '羽',
    strokes: 6,
    hanViet: 'vũ',
    meaning: { vi: 'lông vũ, cánh chim, bay lượn' },
    componentMeaning: {
      vi: 'Thường liên quan đến lông chim, đôi cánh, hành động bay lượn, luyện tập (như chim non tập bay).'
    }
  },
  {
    number: 125,
    char: '老',
    variants: ['耂'],
    strokes: 6,
    hanViet: 'lão',
    meaning: { vi: 'già, người cao tuổi, lâu năm, thầy/bậc tôn kính' },
    componentMeaning: {
      vi: 'Thường liên quan đến tuổi già, người lớn tuổi, sự suy ngẫm/hiếu thảo.'
    }
  },
  {
    number: 126,
    char: '而',
    strokes: 6,
    hanViet: 'nhi',
    meaning: { vi: 'mà, và (liên từ), bộ râu cằm (nghĩa gốc tượng hình)' },
    componentMeaning: { vi: 'Ít mang nghĩa riêng khi ghép chữ. Gặp trong 耐, 需.' }
  },
  {
    number: 127,
    char: '耒',
    strokes: 6,
    hanViet: 'lỗi',
    meaning: { vi: 'cái cày, cày bừa đất' },
    componentMeaning: { vi: 'Thường liên quan đến nông cụ cày bừa, làm ruộng, hao tổn.' }
  },
  {
    number: 128,
    char: '耳',
    strokes: 6,
    hanViet: 'nhĩ',
    meaning: { vi: 'cái tai, nghe, lắng nghe' },
    componentMeaning: {
      vi: 'Thường liên quan đến tai, thính giác, hành động nghe, tin tức, chức trách.'
    }
  },
  {
    number: 129,
    char: '聿',
    variants: ['⺻'],
    strokes: 6,
    hanViet: 'duật',
    meaning: { vi: 'cây bút lông, viết lách' },
    componentMeaning: { vi: 'Thường liên quan đến bút viết, ghi chép (như trong 書, 筆).' }
  },
  {
    number: 130,
    char: '肉',
    variants: ['⺼'],
    strokes: 6,
    hanViet: 'nhục',
    meaning: { vi: 'thịt, da thịt, cơ bắp, bộ phận cơ thể' },
    componentMeaning: {
      vi: 'Thường liên quan đến thịt, nội tạng, các bộ phận trên cơ thể người và động vật.'
    }
  },
  {
    number: 131,
    char: '臣',
    strokes: 6,
    hanViet: 'thần',
    meaning: { vi: 'bề tôi, quan lại, thần dân, con mắt nhìn xuống (tượng hình cổ)' },
    componentMeaning: {
      vi: 'Thường liên quan đến quan chức, bề tôi, sự phục tùng. Gặp trong 臨, 臥.'
    }
  },
  {
    number: 132,
    char: '自',
    strokes: 6,
    hanViet: 'tự',
    meaning: { vi: 'tự mình, bản thân, từ (khởi điểm), cái mũi (nghĩa gốc tượng hình)' },
    componentMeaning: {
      vi: 'Thường liên quan đến mũi, hơi thở (như trong 息, 鼻), bản thân, điểm xuất phát.'
    }
  },
  {
    number: 133,
    char: '至',
    strokes: 6,
    hanViet: 'chí',
    meaning: { vi: 'đến, đạt tới, tột cùng, cực điểm' },
    componentMeaning: {
      vi: 'Thường biểu thị sự đến nơi, đạt tới (như trong 到, 致), và gợi âm trong 室.'
    }
  },
  {
    number: 134,
    char: '臼',
    strokes: 6,
    hanViet: 'cữu',
    meaning: { vi: 'cái cối giã gạo' },
    componentMeaning: { vi: 'Thường liên quan đến cối giã. Trong 興 gợi hình hai tay nâng lên.' }
  },
  {
    number: 135,
    char: '舌',
    strokes: 6,
    hanViet: 'thiệt',
    meaning: { vi: 'cái lưỡi, lời nói, nếm' },
    componentMeaning: { vi: 'Thường liên quan đến lưỡi, ngôn ngữ, lời nói, vị giác.' }
  },
  {
    number: 136,
    char: '舛',
    strokes: 6,
    hanViet: 'suyễn',
    meaning: { vi: 'sai lầm, trái ngược, hai bàn chân quay ngược chiều' },
    componentMeaning: {
      vi: 'Thường gợi hai bàn chân quay ngược hướng, sự trái ngược (như trong 舞).'
    }
  },
  {
    number: 137,
    char: '舟',
    strokes: 6,
    hanViet: 'chu',
    meaning: { vi: 'con thuyền, tàu bè' },
    componentMeaning: { vi: 'Thường liên quan đến thuyền bè, hàng hải, vận chuyển đường thủy.' }
  },
  {
    number: 138,
    char: '艮',
    strokes: 6,
    hanViet: 'cấn',
    meaning: { vi: 'quẻ Cấn (núi), dừng lại, cứng rắn' },
    componentMeaning: {
      vi: 'Thường liên quan đến sự dừng lại, giới hạn, và hay gợi âm (như trong 限, 根, 眼, 銀).'
    }
  },
  {
    number: 139,
    char: '色',
    strokes: 6,
    hanViet: 'sắc',
    meaning: { vi: 'màu sắc, sắc đẹp, diện mạo, tình dục/ham muốn' },
    componentMeaning: { vi: 'Thường liên quan đến màu sắc, vẻ bề ngoài, sắc thái.' }
  },
  {
    number: 140,
    char: '艸',
    variants: ['艹'],
    strokes: 6,
    hanViet: 'thảo',
    meaning: { vi: 'cỏ, cây cỏ, thảo mộc' },
    componentMeaning: {
      vi: 'Thường liên quan đến cây cỏ, hoa lá, rau củ, thuốc thảo dược, thực vật.'
    }
  },
  {
    number: 141,
    char: '虍',
    strokes: 6,
    hanViet: 'hô, hổ',
    meaning: { vi: 'vằn con hổ, đầu/da hổ' },
    componentMeaning: { vi: 'Thường liên quan đến loài hổ, sự hung dữ/uy nghi (như trong 虎, 虐).' }
  },
  {
    number: 142,
    char: '虫',
    strokes: 6,
    hanViet: 'trùng',
    meaning: { vi: 'sâu bọ, côn trùng, loài bò sát/nhuyễn thể' },
    componentMeaning: {
      vi: 'Thường liên quan đến côn trùng, sâu bọ, rắn, ếch, các loài sinh vật nhỏ.'
    }
  },
  {
    number: 143,
    char: '血',
    strokes: 6,
    hanViet: 'huyết',
    meaning: { vi: 'máu, huyết thống, tâm huyết' },
    componentMeaning: { vi: 'Thường liên quan đến máu, huyết mạch, tế lễ cổ.' }
  },
  {
    number: 144,
    char: '行',
    strokes: 6,
    hanViet: 'hành',
    meaning: { vi: 'đi, bước đi, ngã tư đường, hành động, hàng lối' },
    componentMeaning: { vi: 'Thường liên quan đến đường phố, giao thông, sự di chuyển, hành động.' }
  },
  {
    number: 145,
    char: '衣',
    variants: ['衤', '𧘇'],
    strokes: 6,
    hanViet: 'y',
    meaning: { vi: 'áo, quần áo, trang phục, che phủ' },
    componentMeaning: {
      vi: 'Thường liên quan đến quần áo, trang phục, vải vóc, sự che phủ/bao bọc.'
    }
  },
  {
    number: 146,
    char: '襾',
    variants: ['覀'],
    strokes: 6,
    hanViet: 'á',
    meaning: { vi: 'che đậy, úp lên' },
    componentMeaning: {
      vi: 'Thường biểu thị sự che phủ từ trên xuống (như trong 覆). Trong 要 chỉ là một phần hình dạng.'
    }
  },
  {
    number: 147,
    char: '見',
    strokes: 7,
    hanViet: 'kiến',
    meaning: { vi: 'nhìn, thấy, gặp gỡ, quan điểm' },
    componentMeaning: {
      vi: 'Thường liên quan đến thị giác, hành động nhìn/quan sát, nhận thức, gặp mặt.'
    }
  },
  {
    number: 148,
    char: '角',
    strokes: 7,
    hanViet: 'giác',
    meaning: { vi: 'cái sừng, góc cạnh, góc độ' },
    componentMeaning: { vi: 'Thường liên quan đến sừng thú, góc cạnh, sự phân tách/tiếp xúc.' }
  },
  {
    number: 149,
    char: '言',
    strokes: 7,
    hanViet: 'ngôn',
    meaning: { vi: 'lời nói, ngôn ngữ, nói năng' },
    componentMeaning: {
      vi: 'Thường liên quan đến lời nói, ngôn ngữ, giao tiếp, đọc viết, giải thích, hứa hẹn, tranh luận.'
    }
  },
  {
    number: 150,
    char: '谷',
    strokes: 7,
    hanViet: 'cốc',
    meaning: { vi: 'thung lũng, khe núi' },
    componentMeaning: {
      vi: 'Thường liên quan đến thung lũng, chỗ trũng, và hay gợi âm (như trong 浴, 俗, 欲).'
    }
  },
  {
    number: 151,
    char: '豆',
    strokes: 7,
    hanViet: 'đậu',
    meaning: { vi: 'hạt đậu, cây đậu, cái đài đựng đồ cúng cổ' },
    componentMeaning: {
      vi: 'Thường liên quan đến các loại đậu, hoặc bát đựng cổ có chân (như trong 豊). Trong 頭 bộ này gợi âm.'
    }
  },
  {
    number: 152,
    char: '豕',
    strokes: 7,
    hanViet: 'thỉ',
    meaning: { vi: 'con lợn, con heo' },
    componentMeaning: { vi: 'Thường liên quan đến loài lợn, chăn nuôi (như trong 家, 豚).' }
  },
  {
    number: 153,
    char: '豸',
    strokes: 7,
    hanViet: 'trãi',
    meaning: { vi: 'thú dữ (báo, chồn), sâu bọ không chân (nghĩa cổ)' },
    componentMeaning: {
      vi: 'Thường liên quan đến các loài thú dữ (báo, chồn) hoặc dáng vẻ bên ngoài.'
    }
  },
  {
    number: 154,
    char: '貝',
    strokes: 7,
    hanViet: 'bối',
    meaning: { vi: 'vỏ sò, vỏ ốc, tiền tệ (vỏ sò dùng làm tiền thời cổ), của cải' },
    componentMeaning: {
      vi: 'Thường liên quan đến tiền bạc, tài sản, mua bán, trao đổi, giá trị, phần thưởng.'
    }
  },
  {
    number: 155,
    char: '赤',
    strokes: 7,
    hanViet: 'xích',
    meaning: { vi: 'màu đỏ, trần trụi, chân thành' },
    componentMeaning: { vi: 'Thường liên quan đến màu đỏ, lửa nóng, sự rực rỡ.' }
  },
  {
    number: 156,
    char: '走',
    strokes: 7,
    hanViet: 'tẩu',
    meaning: { vi: 'chạy, đi nhanh, trốn chạy' },
    componentMeaning: { vi: 'Thường liên quan đến sự chạy, di chuyển nhanh, vượt qua.' }
  },
  {
    number: 157,
    char: '足',
    variants: ['⻊'],
    strokes: 7,
    hanViet: 'túc',
    meaning: { vi: 'bàn chân, cái chân, đầy đủ' },
    componentMeaning: {
      vi: 'Thường liên quan đến bàn chân, các động tác của chân (đi, chạy, nhảy, đá, dẫm), đường sá.'
    }
  },
  {
    number: 158,
    char: '身',
    strokes: 7,
    hanViet: 'thân',
    meaning: { vi: 'thân thể, cơ thể, bản thân' },
    componentMeaning: { vi: 'Thường liên quan đến cơ thể con người, vóc dáng, bản thân.' }
  },
  {
    number: 159,
    char: '車',
    strokes: 7,
    hanViet: 'xa',
    meaning: { vi: 'cái xe, xe cộ, bánh xe' },
    componentMeaning: {
      vi: 'Thường liên quan đến xe cộ, bánh xe, giao thông, vận chuyển, chuyển động quay.'
    }
  },
  {
    number: 160,
    char: '辛',
    strokes: 7,
    hanViet: 'tân',
    meaning: { vi: 'cay, vị cay, vất vả, cay đắng, thiên can Tân' },
    componentMeaning: {
      vi: 'Thường liên quan đến vị cay, sự cực nhọc, hình phạt cổ (như trong 辞).'
    }
  },
  {
    number: 161,
    char: '辰',
    strokes: 7,
    hanViet: 'thần',
    meaning: { vi: 'chi Thìn (rồng), thời gian, buổi sớm, sao' },
    componentMeaning: {
      vi: 'Gặp trong 震 (rung chuyển), 農 (nông nghiệp), 晨 (buổi sớm), và hay gợi âm (thần/chấn, như trong 振).'
    }
  },
  {
    number: 162,
    char: '辵',
    variants: ['辶'],
    strokes: 7,
    hanViet: 'sước',
    meaning: { vi: 'chợt đi chợt dừng, bước đi, di chuyển' },
    componentMeaning: {
      vi: 'Thường liên quan đến việc đi lại, đường sá, khoảng cách (gần/xa), chuyển động (tiến/lùi/gửi/trả).'
    }
  },
  {
    number: 163,
    char: '邑',
    variants: ['阝'],
    variantNotes: { 阝: { vi: 'bên phải chữ' } },
    strokes: 7,
    hanViet: 'ấp',
    meaning: { vi: 'ấp, vùng đất, thành thị, làng mạc' },
    componentMeaning: {
      vi: 'Khi là 阝 bên phải chữ (như 都, 部, 郡). Thường liên quan đến địa danh, thành thị, làng xã, khu vực hành chính.'
    }
  },
  {
    number: 164,
    char: '酉',
    strokes: 7,
    hanViet: 'dậu',
    meaning: { vi: 'chi Dậu (gà), bình rượu, rượu, lên men' },
    componentMeaning: {
      vi: 'Thường liên quan đến rượu, đồ uống lên men, vị chua, sự say sưa, y dược cổ.'
    }
  },
  {
    number: 165,
    char: '釆',
    strokes: 7,
    hanViet: 'biện',
    meaning: { vi: 'phân biệt, tách bạch, dấu chân thú' },
    componentMeaning: { vi: 'Thường biểu thị sự phân chia, chọn lọc, nhận biết rõ ràng.' }
  },
  {
    number: 166,
    char: '里',
    strokes: 7,
    hanViet: 'lý',
    meaning: { vi: 'làng xóm, quê hương, dặm (đơn vị đo độ dài)' },
    componentMeaning: {
      vi: 'Thường liên quan đến làng quê, đồng ruộng, đơn vị đo khoảng cách, và hay gợi âm (như trong 理, 裏). Trong 重, 量 chỉ là một phần hình dạng.'
    }
  },
  {
    number: 167,
    char: '金',
    strokes: 8,
    hanViet: 'kim',
    meaning: { vi: 'vàng, kim loại nói chung, tiền bạc' },
    componentMeaning: {
      vi: 'Thường liên quan đến kim loại (vàng, bạc, sắt, đồng), tiền tệ, công cụ/vũ khí bằng kim loại.'
    }
  },
  {
    number: 168,
    char: '長',
    strokes: 8,
    hanViet: 'trường',
    meaning: { vi: 'dài, lâu dài, trưởng thành, người đứng đầu' },
    componentMeaning: {
      vi: 'Thường liên quan đến chiều dài, thời gian lâu, vị trí đứng đầu, và hay gợi âm (như trong 張, 帳).'
    }
  },
  {
    number: 169,
    char: '門',
    strokes: 8,
    hanViet: 'môn',
    meaning: { vi: 'cổng, cửa hai cánh, ngành/môn phái' },
    componentMeaning: {
      vi: 'Thường liên quan đến cổng, cửa ra vào, việc đóng/mở, khoảng không gian ở cửa.'
    }
  },
  {
    number: 170,
    char: '阜',
    variants: ['阝'],
    variantNotes: { 阝: { vi: 'bên trái chữ' } },
    strokes: 8,
    hanViet: 'phụ',
    meaning: { vi: 'gò đất, đồi, sườn dốc' },
    componentMeaning: {
      vi: 'Khi là 阝 bên trái chữ (như 院, 階, 陽). Thường liên quan đến đồi núi, địa hình cao thấp, bậc thềm, sự lên xuống, ngăn cách.'
    }
  },
  {
    number: 171,
    char: '隶',
    strokes: 8,
    hanViet: 'đãi, lệ',
    meaning: { vi: 'đuổi kịp, theo kịp; nô lệ (dạng rút gọn của 隸)' },
    componentMeaning: {
      vi: 'Thường liên quan đến sự đuổi kịp, đạt tới. Ít gặp trong kanji thông dụng.'
    }
  },
  {
    number: 172,
    char: '隹',
    strokes: 8,
    hanViet: 'chuy',
    meaning: { vi: 'chim đuôi ngắn, loài chim' },
    componentMeaning: {
      vi: 'Thường liên quan đến loài chim (như trong 集), và hay gợi âm (như trong 推, 維).'
    }
  },
  {
    number: 173,
    char: '雨',
    variants: ['⻗'],
    strokes: 8,
    hanViet: 'vũ',
    meaning: { vi: 'mưa, nước mưa, thời tiết' },
    componentMeaning: {
      vi: 'Thường liên quan đến mưa, tuyết, mây, sấm chớp, sương mù và các hiện tượng thời tiết.'
    }
  },
  {
    number: 174,
    char: '青',
    strokes: 8,
    hanViet: 'thanh',
    meaning: { vi: 'màu xanh (xanh lá, xanh trời), trẻ trung, tươi mới' },
    componentMeaning: {
      vi: 'Thường liên quan đến màu xanh, sự trong sạch/tươi trẻ, và hay gợi âm (như trong 清, 晴, 精, 請).'
    }
  },
  {
    number: 175,
    char: '非',
    strokes: 8,
    hanViet: 'phi',
    meaning: { vi: 'không phải, sai trái, trái ngược, phê phán' },
    componentMeaning: {
      vi: 'Thường biểu thị sự phủ định, trái ngược, lỗi lầm, và hay gợi âm (như trong 悲, 排, 俳).'
    }
  },
  {
    number: 176,
    char: '面',
    strokes: 9,
    hanViet: 'diện',
    meaning: { vi: 'khuôn mặt, bề mặt, phía, đối diện' },
    componentMeaning: { vi: 'Thường liên quan đến khuôn mặt, bề mặt bên ngoài, phương diện.' }
  },
  {
    number: 177,
    char: '革',
    strokes: 9,
    hanViet: 'cách',
    meaning: { vi: 'da thú đã thuộc, cải cách, thay đổi' },
    componentMeaning: {
      vi: 'Thường liên quan đến đồ da (giày, túi, yên ngựa) hoặc sự đổi mới, thay đổi.'
    }
  },
  {
    number: 178,
    char: '韋',
    strokes: 9,
    hanViet: 'vi',
    meaning: { vi: 'da thuộc, da mềm, vây quanh, trái ngược (nghĩa cổ)' },
    componentMeaning: {
      vi: 'Thường liên quan đến da thuộc, da mềm, và hay gợi âm (như trong 偉, 違, 緯).'
    }
  },
  {
    number: 179,
    char: '韭',
    strokes: 9,
    hanViet: 'cửu',
    meaning: { vi: 'cây hẹ, rau hẹ' },
    componentMeaning: { vi: 'Liên quan đến rau hẹ hoặc thực vật họ hành tỏi.' }
  },
  {
    number: 180,
    char: '音',
    strokes: 9,
    hanViet: 'âm',
    meaning: { vi: 'âm thanh, tiếng động, tin tức' },
    componentMeaning: {
      vi: 'Thường liên quan đến âm thanh, tiếng vang, âm nhạc (như trong 響, 韻), và gợi âm trong 暗.'
    }
  },
  {
    number: 181,
    char: '頁',
    strokes: 9,
    hanViet: 'hiệt',
    meaning: { vi: 'cái đầu (nghĩa gốc), trang sách' },
    componentMeaning: {
      vi: 'Thường liên quan đến đầu, khuôn mặt, trán, cổ (như trong 顔, 頭, 額). Nghĩa trang sách chỉ có khi 頁 đứng riêng.'
    }
  },
  {
    number: 182,
    char: '風',
    strokes: 9,
    hanViet: 'phong',
    meaning: { vi: 'gió, phong cách, phong tục, cảm mạo' },
    componentMeaning: { vi: 'Thường liên quan đến gió, bão, không khí chuyển động, phong thái.' }
  },
  {
    number: 183,
    char: '飛',
    strokes: 9,
    hanViet: 'phi',
    meaning: { vi: 'bay, bay lượn, nhanh chóng' },
    componentMeaning: { vi: 'Biểu thị sự bay lên, tốc độ nhanh.' }
  },
  {
    number: 184,
    char: '食',
    variants: ['飠'],
    strokes: 9,
    hanViet: 'thực',
    meaning: { vi: 'ăn, thức ăn, bữa ăn' },
    componentMeaning: {
      vi: 'Thường liên quan đến ăn uống, lương thực, món ăn, sự nuôi dưỡng, đói no.'
    }
  },
  {
    number: 185,
    char: '首',
    strokes: 9,
    hanViet: 'thủ',
    meaning: { vi: 'cái đầu, cổ, người đứng đầu, khởi đầu' },
    componentMeaning: { vi: 'Thường liên quan đến cái đầu, vị trí dẫn đầu. Gặp trong 道.' }
  },
  {
    number: 186,
    char: '香',
    strokes: 9,
    hanViet: 'hương',
    meaning: { vi: 'mùi thơm, hương thơm' },
    componentMeaning: { vi: 'Thường liên quan đến mùi hương, hương thơm.' }
  },
  {
    number: 187,
    char: '馬',
    strokes: 10,
    hanViet: 'mã',
    meaning: { vi: 'con ngựa' },
    componentMeaning: {
      vi: 'Thường liên quan đến ngựa, cưỡi ngựa, trạm dịch, đi lại. Trong 驚, 騒, bộ này gợi hình ngựa hoảng sợ, náo động.'
    }
  },
  {
    number: 188,
    char: '骨',
    strokes: 10,
    hanViet: 'cốt',
    meaning: { vi: 'xương, bộ xương, cốt lõi' },
    componentMeaning: { vi: 'Thường liên quan đến xương cốt, khung xương, cơ thể.' }
  },
  {
    number: 189,
    char: '高',
    strokes: 10,
    hanViet: 'cao',
    meaning: { vi: 'cao, cao lớn, đắt đỏ, cao quý' },
    componentMeaning: { vi: 'Thường biểu thị độ cao, sự vượt trội, cao quý.' }
  },
  {
    number: 190,
    char: '髟',
    strokes: 10,
    hanViet: 'bưu, tiêu',
    meaning: { vi: 'tóc dài, bờm, râu' },
    componentMeaning: { vi: 'Thường liên quan đến tóc, râu, lông bờm.' }
  },
  {
    number: 191,
    char: '鬥',
    strokes: 10,
    hanViet: 'đấu',
    meaning: { vi: 'đánh nhau, chiến đấu, tranh giành' },
    componentMeaning: { vi: 'Thường liên quan đến giao đấu, xung đột, tranh tài.' }
  },
  {
    number: 192,
    char: '鬯',
    strokes: 10,
    hanViet: 'sưởng',
    meaning: { vi: 'rượu nếp thơm dùng để tế lễ' },
    componentMeaning: { vi: 'Liên quan đến rượu tế cổ truyền.' }
  },
  {
    number: 193,
    char: '鬲',
    strokes: 10,
    hanViet: 'cách',
    meaning: { vi: 'cái đỉnh/vạc ba chân bằng đồng hoặc gốm' },
    componentMeaning: {
      vi: 'Liên quan đến nồi vạc ba chân, và gợi âm trong 隔. Ít gặp trong kanji thông dụng.'
    }
  },
  {
    number: 194,
    char: '鬼',
    strokes: 10,
    hanViet: 'quỷ',
    meaning: { vi: 'ma quỷ, linh hồn, thần bí' },
    componentMeaning: { vi: 'Thường liên quan đến ma quỷ, linh hồn, sự mê hoặc, ma thuật.' }
  },
  {
    number: 195,
    char: '魚',
    strokes: 11,
    hanViet: 'ngư',
    meaning: { vi: 'con cá, loài cá' },
    componentMeaning: { vi: 'Thường liên quan đến cá, thủy sản, sự tươi sống (鮮).' }
  },
  {
    number: 196,
    char: '鳥',
    strokes: 11,
    hanViet: 'điểu',
    meaning: { vi: 'con chim, loài chim' },
    componentMeaning: { vi: 'Thường liên quan đến các loài chim, gia cầm, tiếng hót.' }
  },
  {
    number: 197,
    char: '鹵',
    strokes: 11,
    hanViet: 'lỗ',
    meaning: { vi: 'đất mặn, muối mỏ, thô lỗ' },
    componentMeaning: { vi: 'Liên quan đến muối, vị mặn, vùng đất nhiễm mặn.' }
  },
  {
    number: 198,
    char: '鹿',
    strokes: 11,
    hanViet: 'lộc',
    meaning: { vi: 'con hươu, con nai' },
    componentMeaning: {
      vi: 'Thường liên quan đến hươu nai. Cũng gặp trong 麗 (vẻ đẹp thanh tú) và 麓 (chân núi).'
    }
  },
  {
    number: 199,
    char: '麥',
    variants: ['麦'],
    strokes: 11,
    hanViet: 'mạch',
    meaning: { vi: 'lúa mạch, lúa mì' },
    componentMeaning: { vi: 'Thường liên quan đến lúa mì, lúa mạch, bột mì, mì sợi.' }
  },
  {
    number: 200,
    char: '麻',
    strokes: 11,
    hanViet: 'ma',
    meaning: { vi: 'cây gai dầu, sợi gai, tê dại' },
    componentMeaning: {
      vi: 'Thường liên quan đến cây gai, vải gai, và hay gợi âm (như trong 摩, 磨, 魔).'
    }
  },
  {
    number: 201,
    char: '黃',
    variants: ['黄'],
    strokes: 12,
    hanViet: 'hoàng',
    meaning: { vi: 'màu vàng' },
    componentMeaning: { vi: 'Thường liên quan đến màu vàng, đất vàng.' }
  },
  {
    number: 202,
    char: '黍',
    strokes: 12,
    hanViet: 'thử',
    meaning: { vi: 'cây kê, kê nếp' },
    componentMeaning: { vi: 'Liên quan đến ngũ cốc, cây kê, chất dính.' }
  },
  {
    number: 203,
    char: '黑',
    variants: ['黒'],
    strokes: 12,
    hanViet: 'hắc',
    meaning: { vi: 'màu đen, tối tăm, độc ác' },
    componentMeaning: { vi: 'Thường liên quan đến màu đen, bóng tối, mực đen, sự im lặng.' }
  },
  {
    number: 204,
    char: '黹',
    strokes: 12,
    hanViet: 'chỉ',
    meaning: { vi: 'may vá, thêu thùa' },
    componentMeaning: { vi: 'Liên quan đến việc thêu thùa, may mặc cổ.' }
  },
  {
    number: 205,
    char: '黽',
    strokes: 13,
    hanViet: 'mãnh',
    meaning: { vi: 'con ếch, con cóc, cố gắng' },
    componentMeaning: { vi: 'Liên quan đến loài ếch/nhái hoặc sự nỗ lực.' }
  },
  {
    number: 206,
    char: '鼎',
    strokes: 13,
    hanViet: 'đỉnh',
    meaning: { vi: 'cái đỉnh ba chân (đồ tế lễ/quyền lực thời cổ)' },
    componentMeaning: { vi: 'Liên quan đến chiếc đỉnh đồng ba chân, sự vững vàng.' }
  },
  {
    number: 207,
    char: '鼓',
    strokes: 13,
    hanViet: 'cổ',
    meaning: { vi: 'cái trống, đánh trống, cổ vũ' },
    componentMeaning: { vi: 'Thường liên quan đến trống, tiếng trống, sự thúc giục.' }
  },
  {
    number: 208,
    char: '鼠',
    strokes: 13,
    hanViet: 'thử',
    meaning: { vi: 'con chuột' },
    componentMeaning: { vi: 'Liên quan đến loài chuột và các loài gặm nhấm.' }
  },
  {
    number: 209,
    char: '鼻',
    strokes: 14,
    hanViet: 'tỵ',
    meaning: { vi: 'cái mũi, khởi đầu' },
    componentMeaning: { vi: 'Liên quan đến cái mũi và khứu giác.' }
  },
  {
    number: 210,
    char: '齊',
    variants: ['斉'],
    strokes: 14,
    hanViet: 'tề',
    meaning: { vi: 'bằng nhau, ngay ngắn, chỉnh tề, nước Tề' },
    componentMeaning: { vi: 'Thường liên quan đến sự đồng đều, sắp xếp ngay ngắn, hoàn tất.' }
  },
  {
    number: 211,
    char: '齒',
    variants: ['歯'],
    strokes: 15,
    hanViet: 'xỉ',
    meaning: { vi: 'cái răng, tuổi tác' },
    componentMeaning: { vi: 'Thường liên quan đến răng và tuổi tác.' }
  },
  {
    number: 212,
    char: '龍',
    variants: ['竜'],
    strokes: 16,
    hanViet: 'long',
    meaning: { vi: 'con rồng, bậc đế vương, phi thường' },
    componentMeaning: { vi: 'Thường liên quan đến rồng, sự uy nghiêm.' }
  },
  {
    number: 213,
    char: '龜',
    variants: ['亀'],
    strokes: 16,
    hanViet: 'quy',
    meaning: { vi: 'con rùa' },
    componentMeaning: { vi: 'Liên quan đến loài rùa, sự trường thọ.' }
  },
  {
    number: 214,
    char: '龠',
    strokes: 17,
    hanViet: 'dược',
    meaning: { vi: 'ống sáo cổ nhiều lỗ, hòa âm (như trong 龢)' },
    componentMeaning: { vi: 'Liên quan đến nhạc cụ sáo cổ và sự hòa âm.' }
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
