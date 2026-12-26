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
  variantNotes?: Record<string, string>;
  /** Stroke count of the radical. */
  strokes: number;
  /** Sino-Vietnamese reading (Hán-Việt), e.g. `khuyển`. */
  hanViet: string;
  /** Plain meanings only - NO `hán-việt - ` prefix in vi. */
  meaning: string;
  /** Extra sense when used as a building block in other kanji (optional). */
  componentMeaning?: string;
};

/** The radical's meaning with its Hán-Việt first: `[Khuyển] con chó`. */
export function formatRadicalMeaning(radical: Radical): string {
  const capitalized = radical.hanViet.charAt(0).toUpperCase() + radical.hanViet.slice(1);

  return `[${capitalized}] ${radical.meaning}`;
}

/** Component-sense gloss when the radical is used as a building block, if any. */
export function formatRadicalComponentMeaning(radical: Radical): string | undefined {
  return radical.componentMeaning;
}

export const radicals: Radical[] = [
  {
    number: 1,
    char: '一',
    strokes: 1,
    hanViet: 'nhất',
    meaning: 'một, số một, thứ nhất, duy nhất, thống nhất, khởi đầu, toàn bộ',
    componentMeaning:
      'Biểu thị số lượng một, sự khởi đầu, sự thống nhất, mặt phẳng hoặc đường ranh giới trên-dưới.'
  },
  {
    number: 2,
    char: '丨',
    strokes: 1,
    hanViet: 'cổn',
    meaning: 'nét sổ thẳng từ trên xuống dưới, cây gậy, trục thẳng đứng, sự thông suốt',
    componentMeaning:
      'Thường là nét sổ thẳng, trục dọc chia hoặc nối phần trên và dưới (như trong 中).'
  },
  {
    number: 3,
    char: '丶',
    strokes: 1,
    hanViet: 'chủ',
    meaning: 'nét chấm, điểm, ngọn đèn/ánh sáng nhỏ, dấu hiệu, trọng tâm',
    componentMeaning: 'Thường là nét chấm nhỏ, điểm nhấn (như trong 主, 丸).'
  },
  {
    number: 4,
    char: '丿',
    strokes: 1,
    hanViet: 'phiệt',
    meaning: 'nét phẩy (kéo từ trên phải xuống dưới trái), sự lướt qua, chuyển động nghiêng',
    componentMeaning: 'Thường chỉ là một nét phẩy trong chữ, không mang nghĩa riêng.'
  },
  {
    number: 5,
    char: '乙',
    variants: ['乚'],
    strokes: 1,
    hanViet: 'ất',
    meaning: 'thiên can thứ hai (Ất), vật uốn cong/mầm non uốn lượn, sự chuyển tiếp',
    componentMeaning:
      'Thường là nét cong có móc ở đáy hoặc bên phải chữ (như trong 九, 乳), ít khi mang nghĩa riêng.'
  },
  {
    number: 6,
    char: '亅',
    strokes: 1,
    hanViet: 'quyết',
    meaning: 'nét sổ móc (kéo thẳng xuống rồi hất móc sang trái), cái móc, sự giữ lại/kết thúc',
    componentMeaning: 'Thường chỉ là nét sổ có móc (như trong 事, 予), không mang nghĩa riêng.'
  },
  {
    number: 7,
    char: '二',
    strokes: 2,
    hanViet: 'nhị',
    meaning: 'hai, số hai, đôi, hai tầng/hai mặt, sự song song',
    componentMeaning:
      'Biểu thị số hai, cặp/đôi, hai tầng (trên-dưới, trời-đất). Trong 五, 井 chỉ là một phần hình dạng.'
  },
  {
    number: 8,
    char: '亠',
    strokes: 2,
    hanViet: 'đầu',
    meaning: 'phần trên, phần đỉnh, nắp đậy phía trên',
    componentMeaning: 'Thường đóng vai trò phần đỉnh, phần đầu hoặc nắp che phía trên của chữ.'
  },
  {
    number: 9,
    char: '人',
    variants: ['亻', '𠆢'],
    strokes: 2,
    hanViet: 'nhân',
    meaning: 'người, con người, nhân loại, thân người, cá nhân',
    componentMeaning: 'Thường chỉ con người, hành động/trạng thái/tính cách/quan hệ của con người.'
  },
  {
    number: 10,
    char: '儿',
    strokes: 2,
    hanViet: 'nhân',
    meaning: 'chân người, người đi, trẻ con (nghĩa phụ)',
    componentMeaning: 'Thường chỉ chân người, người đang đi (như trong 元, 先, 兄, 光).'
  },
  {
    number: 11,
    char: '入',
    strokes: 2,
    hanViet: 'nhập',
    meaning: 'vào, đi vào, đưa vào, nhận vào, thu nạp, hòa vào, thấm vào, nộp/dâng',
    componentMeaning:
      'Biểu thị chuyển động đi vào/hướng vào trong, sự tiếp nhận/gia nhập/thẩm thấu.'
  },
  {
    number: 12,
    char: '八',
    variants: ['丷'],
    strokes: 2,
    hanViet: 'bát',
    meaning: 'tám, số tám, tách ra, chia đều, phân tán ra hai phía',
    componentMeaning: 'Thường gợi ý chia tách, phân tán, mở rộng ra hai phía, hoặc số lượng tám.'
  },
  {
    number: 13,
    char: '冂',
    strokes: 2,
    hanViet: 'quynh',
    meaning: 'khung mở phía dưới, phạm vi bao ngoài, vùng đất xa (nghĩa cổ)',
    componentMeaning:
      'Thường tạo khung bao che phía trên và hai bên để chứa nội dung bên trong, chỉ phạm vi hoặc không gian bao bọc.'
  },
  {
    number: 14,
    char: '冖',
    strokes: 2,
    hanViet: 'mịch',
    meaning: 'khăn trùm/mái che, che phủ, bao trùm từ phía trên',
    componentMeaning: 'Thường biểu thị sự che phủ, trùm lên từ trên (như trong 写, 冠).'
  },
  {
    number: 15,
    char: '冫',
    strokes: 2,
    hanViet: 'băng',
    meaning: 'băng, nước đá, lạnh lẽo, đông cứng, giá rét',
    componentMeaning:
      'Thường liên quan đến băng giá, thời tiết lạnh, cảm giác rét/lạnh hoặc trạng thái đông cứng/giảm sút.'
  },
  {
    number: 16,
    char: '几',
    strokes: 2,
    hanViet: 'kỷ',
    meaning: 'cái bàn nhỏ/ghế đẩu, bệ đỡ, khung chân',
    componentMeaning:
      'Thường liên quan đến cái ghế, bệ đỡ (như trong 机). Trong 凡 chỉ là một phần hình dạng.'
  },
  {
    number: 17,
    char: '凵',
    strokes: 2,
    hanViet: 'khảm',
    meaning: 'hố trũng/miệng hố, chỗ lõm xuống, khung mở phía trên, cái hộp/thùng mở miệng',
    componentMeaning:
      'Thường gợi hố, chỗ trũng, vật chứa mở phía trên (như trong 凶). Trong 出 chỉ là một phần hình dạng.'
  },
  {
    number: 18,
    char: '刀',
    variants: ['刂'],
    strokes: 2,
    hanViet: 'đao',
    meaning: 'con dao, cây đao, lưỡi dao, sự cắt/gọt/phân chia/sắc bén',
    componentMeaning:
      'Thường liên quan đến dao/vũ khí sắc, hành động cắt, xẻ, phân chia, gọt giũa hoặc tính sắc bén/quyết đoán.'
  },
  {
    number: 19,
    char: '力',
    strokes: 2,
    hanViet: 'lực',
    meaning: 'sức mạnh, sức lực, năng lực, nỗ lực, sự tác động',
    componentMeaning:
      'Thường biểu thị sức lực, sự cố gắng, khả năng hành động hoặc sự tác động mạnh.'
  },
  {
    number: 20,
    char: '勹',
    strokes: 2,
    hanViet: 'bao',
    meaning: 'bao bọc, ôm lấy, gói lại, bao quanh',
    componentMeaning:
      'Thường biểu thị sự bao bọc, gói ghém, ôm lấy hoặc giới hạn bên trong một đường bao.'
  },
  {
    number: 21,
    char: '匕',
    strokes: 2,
    hanViet: 'chủy',
    meaning: 'cái thìa/muỗng, dao găm nhỏ, vật có đầu mũi/cong',
    componentMeaning:
      'Thường gợi hình cái thìa hoặc người quay ngược. Trong 化 bộ này gợi sự biến đổi. Trong 北 chỉ là một phần hình dạng.'
  },
  {
    number: 22,
    char: '匚',
    strokes: 2,
    hanViet: 'phương',
    meaning: 'cái hộp/tráp/tủ đựng mở một phía, khung vuông mở bên phải',
    componentMeaning: 'Thường gợi ý hộp đựng, vật chứa hoặc khung bao che một phần.'
  },
  {
    number: 23,
    char: '匸',
    strokes: 2,
    hanViet: 'hễ',
    meaning: 'che giấu, ẩn náu, khuất lấp, khung che chắn',
    componentMeaning: 'Thường liên quan đến sự che khuất, ẩn giấu hoặc khung bao bọc.'
  },
  {
    number: 24,
    char: '十',
    strokes: 2,
    hanViet: 'thập',
    meaning: 'mười, số mười, đầy đủ/hoàn chỉnh, giao nhau hình chữ thập',
    componentMeaning: 'Biểu thị số mười, sự giao cắt/hội tụ, hoặc tính đầy đủ.'
  },
  {
    number: 25,
    char: '卜',
    strokes: 2,
    hanViet: 'bốc',
    meaning: 'xem bói, bói toán, dự đoán, vết rạn/dấu hiệu trên mai rùa/xương thú khi bói',
    componentMeaning:
      'Thường liên quan đến bói toán, đoán định, dấu hiệu (như trong 占), đôi khi gợi âm (như trong 朴).'
  },
  {
    number: 26,
    char: '卩',
    variants: ['⺋'],
    strokes: 2,
    hanViet: 'tiết',
    meaning: 'người quỳ, ấn tín/thẻ tín vật, đốt tre (nghĩa của tên gọi Tiết)',
    componentMeaning:
      'Thường chỉ người quỳ (như trong 印, 危, 卵), hoặc liên quan đến ấn tín/quyền lực.'
  },
  {
    number: 27,
    char: '厂',
    strokes: 2,
    hanViet: 'hán',
    meaning: 'vách đá, sườn núi, mái đá che chắn từ trên và bên trái',
    componentMeaning:
      'Thường chỉ vách đá, chỗ trú dưới mái đá, hoặc tính chất liên quan đến bề mặt/nền tảng.'
  },
  {
    number: 28,
    char: '厶',
    strokes: 2,
    hanViet: 'khư, tư',
    meaning: 'riêng tư, cá nhân, tự mình',
    componentMeaning: 'Thường chỉ là thành tố cấu tạo (như trong 去, 参), ít khi mang nghĩa riêng.'
  },
  {
    number: 29,
    char: '又',
    strokes: 2,
    hanViet: 'hựu',
    meaning: 'lại, một lần nữa, thêm nữa, bàn tay phải (nghĩa gốc tượng hình)',
    componentMeaning:
      'Thường liên quan đến bàn tay/thao tác cầm nắm (như trong 取, 受), hoặc sự lặp lại/thêm vào.'
  },
  {
    number: 30,
    char: '口',
    strokes: 3,
    hanViet: 'khẩu',
    meaning: 'cái miệng, cửa/lối ra vào, lỗ hổng, lời nói, ăn uống, nhân khẩu',
    componentMeaning:
      'Thường liên quan đến miệng, hoạt động của miệng (ăn, uống, nói, kêu, thở), hoặc cửa/lối thông.'
  },
  {
    number: 31,
    char: '囗',
    strokes: 3,
    hanViet: 'vi',
    meaning: 'vây quanh, bao bọc kín bốn phía, biên giới, vòng tròn khép kín',
    componentMeaning: 'Biểu thị sự bao quanh, vây kín, ranh giới, lãnh thổ, khu vực khép kín.'
  },
  {
    number: 32,
    char: '土',
    strokes: 3,
    hanViet: 'thổ',
    meaning: 'đất, đất đai, mặt đất, thổ nhưỡng, địa điểm, quê hương',
    componentMeaning:
      'Thường liên quan đến đất đai, địa hình, công trình xây dựng, nơi chốn, nền tảng.'
  },
  {
    number: 33,
    char: '士',
    strokes: 3,
    hanViet: 'sĩ',
    meaning: 'kẻ sĩ, học trò, người có học thức/tài đức, chiến binh, đàn ông trưởng thành',
    componentMeaning:
      'Liên quan đến kẻ sĩ, người có học, nam giới. Trong 仕 bộ này gợi âm. Trong 売, 声 chỉ là hình dạng còn lại sau khi chữ được giản hóa.'
  },
  {
    number: 34,
    char: '夂',
    strokes: 3,
    hanViet: 'truy',
    meaning: 'đi chậm, bước theo sau, đến sau',
    componentMeaning: 'Thường gợi bước chân, sự di chuyển chậm rãi (như trong 夏, 変).'
  },
  {
    number: 35,
    char: '夊',
    strokes: 3,
    hanViet: 'tuy',
    meaning: 'đi chậm rãi, lê bước, bước đi kéo dài',
    componentMeaning: 'Gợi bước chân đi chậm. Ít gặp riêng, thường lẫn với bộ 夂 trông gần giống.'
  },
  {
    number: 36,
    char: '夕',
    strokes: 3,
    hanViet: 'tịch',
    meaning: 'chiều tối, hoàng hôn, ban đêm, trăng khuyết đầu tối',
    componentMeaning: 'Thường liên quan đến buổi tối, ban đêm, ánh trăng, thời gian cuối ngày.'
  },
  {
    number: 37,
    char: '大',
    strokes: 3,
    hanViet: 'đại',
    meaning: 'to lớn, rộng lớn, vĩ đại, trưởng thành, người dang tay chân',
    componentMeaning: 'Biểu thị sự to lớn, rộng mở, mức độ cao, hoặc hình dáng con người dang tay.'
  },
  {
    number: 38,
    char: '女',
    strokes: 3,
    hanViet: 'nữ',
    meaning: 'phụ nữ, con gái, giới nữ',
    componentMeaning:
      'Thường liên quan đến phụ nữ, quan hệ gia đình/hôn nhân, họ tộc, đôi khi gợi âm (như trong 如).'
  },
  {
    number: 39,
    char: '子',
    strokes: 3,
    hanViet: 'tử',
    meaning: 'con, trẻ con, con cái, hạt giống, thầy/bậc hiền triết',
    componentMeaning:
      'Thường liên quan đến trẻ em, con cháu, sự sinh sôi/hạt giống, và gợi âm trong 字.'
  },
  {
    number: 40,
    char: '宀',
    strokes: 3,
    hanViet: 'miên',
    meaning: 'mái nhà, ngôi nhà, sự che chở bên trong',
    componentMeaning:
      'Thường liên quan đến nhà cửa, nơi ở, không gian trong nhà, sự che chở, bình yên.'
  },
  {
    number: 41,
    char: '寸',
    strokes: 3,
    hanViet: 'thốn',
    meaning: 'tấc (đơn vị đo độ dài), bàn tay/cổ tay (bắt mạch), phép tắc, một chút',
    componentMeaning:
      'Thường liên quan đến bàn tay/thao tác tay (như trong 射, 導), đo lường, quy tắc/pháp độ, và gợi âm trong 村.'
  },
  {
    number: 42,
    char: '小',
    variants: ['⺌'],
    strokes: 3,
    hanViet: 'tiểu',
    meaning: 'nhỏ, bé, ít, trẻ nhỏ, chi tiết nhỏ',
    componentMeaning: 'Biểu thị kích thước nhỏ, số lượng ít, sự tinh tế.'
  },
  {
    number: 43,
    char: '尢',
    strokes: 3,
    hanViet: 'uông',
    meaning: 'người thọt chân, yếu ớt, cong vẹo',
    componentMeaning: 'Thường gợi chân què, sự lệch lạc. Trong 就 chỉ là một phần hình dạng.'
  },
  {
    number: 44,
    char: '尸',
    strokes: 3,
    hanViet: 'thi',
    meaning: 'xác chết, thi thể, người ngồi/nằm, mái che/nơi ở',
    componentMeaning:
      'Thường liên quan đến thân thể/tư thế con người (như trong 尾, 居), hoặc nhà cửa/mái che (như trong 屋).'
  },
  {
    number: 45,
    char: '屮',
    strokes: 3,
    hanViet: 'triệt',
    meaning: 'mầm non mới nhú, cỏ non đâm chồi',
    componentMeaning: 'Gợi ý sự nảy mầm, cây non (như trong 屯). Ít gặp trong kanji thông dụng.'
  },
  {
    number: 46,
    char: '山',
    strokes: 3,
    hanViet: 'sơn',
    meaning: 'núi, ngọn núi, đồi núi, vùng núi',
    componentMeaning: 'Thường liên quan đến núi non, địa hình cao, đá, đảo, sự vững chãi.'
  },
  {
    number: 47,
    char: '巛',
    variants: ['川'],
    strokes: 3,
    hanViet: 'xuyên',
    meaning: 'sông ngòi, dòng nước chảy, suối',
    componentMeaning: 'Thường liên quan đến sông suối, dòng chảy (như trong 州, 巡).'
  },
  {
    number: 48,
    char: '工',
    strokes: 3,
    hanViet: 'công',
    meaning: 'thợ thủ công, công việc, kỹ thuật, thước thợ (nghĩa cổ)',
    componentMeaning:
      'Thường liên quan đến lao động, chế tác, kỹ năng (như trong 巧), và hay gợi âm (như trong 江, 紅, 功).'
  },
  {
    number: 49,
    char: '己',
    strokes: 3,
    hanViet: 'kỷ',
    meaning: 'bản thân, chính mình, thiên can thứ sáu (Kỷ)',
    componentMeaning: 'Liên quan đến bản thân. Hay gợi âm (như trong 記, 紀, 起).'
  },
  {
    number: 50,
    char: '巾',
    strokes: 3,
    hanViet: 'cân',
    meaning: 'cái khăn, mảnh vải, lụa là, rèm/trướng',
    componentMeaning: 'Thường liên quan đến vải vóc, khăn, quần áo, cờ, rèm, đồ dệt may.'
  },
  {
    number: 51,
    char: '干',
    strokes: 3,
    hanViet: 'can',
    meaning: 'cái khiên/mộc đỡ, can thiệp, phạm vào, khô ráo, thiên can',
    componentMeaning:
      'Thường liên quan đến vũ khí phòng vệ, sự can dự, sự khô/cạn, và hay gợi âm (như trong 汗, 刊, 肝). Trong 平, 年, 幸 chỉ là một phần hình dạng.'
  },
  {
    number: 52,
    char: '幺',
    strokes: 3,
    hanViet: 'yêu',
    meaning: 'nhỏ bé, út, sợi tơ mảnh, non nớt',
    componentMeaning: 'Thường biểu thị sự nhỏ bé, mỏng manh, sợi tơ nhỏ (như trong 幼, 幽).'
  },
  {
    number: 53,
    char: '广',
    strokes: 3,
    hanViet: 'nghiễm',
    meaning: 'mái nhà rộng, hiên nhà, tòa nhà lớn',
    componentMeaning:
      'Thường liên quan đến nhà cửa, công trình kiến trúc, cửa hàng, phủ đệ, không gian có mái che.'
  },
  {
    number: 54,
    char: '廴',
    strokes: 3,
    hanViet: 'dẫn',
    meaning: 'bước dài, kéo dài, di chuyển xa',
    componentMeaning: 'Thường liên quan đến sự kéo dài, bước đi dài, xây dựng/triển khai.'
  },
  {
    number: 55,
    char: '廾',
    strokes: 3,
    hanViet: 'củng',
    meaning: 'chắp hai tay, dâng lên bằng hai tay',
    componentMeaning: 'Thường biểu thị hai tay nâng, dâng, giữ (như trong 弄, 弊).'
  },
  {
    number: 56,
    char: '弋',
    strokes: 3,
    hanViet: 'dặc',
    meaning: 'bắn tên có buộc dây, cái cọc gỗ, phép tắc',
    componentMeaning: 'Thường liên quan đến mũi tên/săn bắn, cọc gỗ. Gặp trong 式, 弐.'
  },
  {
    number: 57,
    char: '弓',
    strokes: 3,
    hanViet: 'cung',
    meaning: 'cây cung (bắn tên), hình vòng cung, uốn cong',
    componentMeaning: 'Thường liên quan đến cung tên, bắn tên, lực căng/giãn, hình cong.'
  },
  {
    number: 58,
    char: '彐',
    strokes: 3,
    hanViet: 'kệ',
    meaning: 'đầu con lợn/nhím, bàn tay nắm',
    componentMeaning:
      'Thường là dạng bàn tay (như trong 争, 事, 君), có khi gợi hình đầu thú (như trong 彙).'
  },
  {
    number: 59,
    char: '彡',
    strokes: 3,
    hanViet: 'sam',
    meaning: 'lông dài, tóc, hoa văn trang trí',
    componentMeaning:
      'Thường liên quan đến hình dáng, hoa văn, màu sắc trang trí, tóc/lông hoặc ánh sáng/bóng.'
  },
  {
    number: 60,
    char: '彳',
    strokes: 3,
    hanViet: 'xích',
    meaning: 'bước chân trái, bước đi ngắn, đường đi',
    componentMeaning:
      'Thường liên quan đến việc đi lại, hành động di chuyển, đường sá, sự chờ đợi/theo sau.'
  },
  {
    number: 61,
    char: '心',
    variants: ['忄', '㣺'],
    strokes: 4,
    hanViet: 'tâm',
    meaning: 'trái tim, tấm lòng, tâm trí, tinh thần, trung tâm',
    componentMeaning: 'Thường liên quan đến tình cảm, cảm xúc, suy nghĩ, tâm lý, tính cách, ý chí.'
  },
  {
    number: 62,
    char: '戈',
    strokes: 4,
    hanViet: 'qua',
    meaning: 'cây qua (vũ khí cổ có lưỡi ngang), chiến tranh, binh đao',
    componentMeaning: 'Thường liên quan đến vũ khí, chiến đấu, phòng vệ (như trong 戦, 戒).'
  },
  {
    number: 63,
    char: '戸',
    strokes: 4,
    hanViet: 'hộ',
    meaning: 'cánh cửa một cánh, cửa nhà, hộ gia đình',
    componentMeaning: 'Thường liên quan đến cửa ra vào, nhà cửa, phòng ốc, hộ gia đình.'
  },
  {
    number: 64,
    char: '手',
    variants: ['扌'],
    strokes: 4,
    hanViet: 'thủ',
    meaning: 'bàn tay, cánh tay, người làm nghề, thao tác',
    componentMeaning:
      'Thường liên quan đến các hành động của bàn tay (cầm, nắm, đánh, đẩy, ném, giữ, mở...).'
  },
  {
    number: 65,
    char: '支',
    strokes: 4,
    hanViet: 'chi',
    meaning: 'cành cây, nhánh, chi nhánh, chống đỡ, chi trả',
    componentMeaning:
      'Thường liên quan đến cành nhánh, sự phân chia, chống đỡ, và hay gợi âm (như trong 枝, 技).'
  },
  {
    number: 66,
    char: '攴',
    variants: ['攵'],
    strokes: 4,
    hanViet: 'phộc',
    meaning: 'đánh khẽ, gõ nhẹ, tay cầm roi/gậy thúc giục',
    componentMeaning: 'Thường biểu thị hành động tác động, sửa chữa, cai quản, dạy dỗ, đánh/gõ.'
  },
  {
    number: 67,
    char: '文',
    strokes: 4,
    hanViet: 'văn',
    meaning: 'văn chương, chữ viết, hoa văn, văn hóa, vẻ đẹp',
    componentMeaning:
      'Thường liên quan đến chữ viết, hoa văn, học vấn, văn hóa, và gợi âm trong 紋, 蚊.'
  },
  {
    number: 68,
    char: '斗',
    strokes: 4,
    hanViet: 'đẩu',
    meaning: 'cái đấu (dụng cụ đong lường), chòm sao Bắc Đẩu',
    componentMeaning: 'Thường liên quan đến việc đong đo, phân chia, vật chứa (như trong 料).'
  },
  {
    number: 69,
    char: '斤',
    strokes: 4,
    hanViet: 'cân',
    meaning: 'cái rìu, đơn vị cân nặng (cân/600g)',
    componentMeaning:
      'Thường liên quan đến rìu/búa, hành động chặt/cắt/đứt (như trong 新, 断), và gợi âm trong 近.'
  },
  {
    number: 70,
    char: '方',
    strokes: 4,
    hanViet: 'phương',
    meaning: 'phương hướng, hình vuông, phương pháp, phía/bên',
    componentMeaning:
      'Thường liên quan đến phương hướng, khu vực, cách thức. Ở bên trái chữ như 旅, 族, 旗 thì gợi hình lá cờ. Hay gợi âm (như trong 放, 訪, 防).'
  },
  {
    number: 71,
    char: '无',
    variants: ['旡'],
    strokes: 4,
    hanViet: 'vô',
    meaning: 'không, không có, nghẹn hơi (nghĩa cổ)',
    componentMeaning: 'Thường biểu thị sự phủ định/không có. Trong 既 chỉ là một phần hình dạng.'
  },
  {
    number: 72,
    char: '日',
    strokes: 4,
    hanViet: 'nhật',
    meaning: 'mặt trời, ban ngày, ngày, ánh nắng, thời gian',
    componentMeaning: 'Thường liên quan đến mặt trời, ánh sáng, thời tiết, ngày tháng, thời gian.'
  },
  {
    number: 73,
    char: '曰',
    strokes: 4,
    hanViet: 'viết',
    meaning: 'nói rằng, gọi là',
    componentMeaning:
      'Thường liên quan đến lời nói, phát biểu. Trong nhiều chữ (書, 最, 曲) chỉ là một phần hình dạng.'
  },
  {
    number: 74,
    char: '月',
    strokes: 4,
    hanViet: 'nguyệt',
    meaning: 'mặt trăng, tháng, ánh trăng',
    componentMeaning:
      'Thường liên quan đến mặt trăng, tháng, thời gian, ánh sáng đêm. Nhiều chữ có 月 bên trái hoặc ở dưới (⺼, như 肝, 腕, 胃) thực chất là biến thể của bộ Nhục 肉 và chỉ bộ phận cơ thể.'
  },
  {
    number: 75,
    char: '木',
    strokes: 4,
    hanViet: 'mộc',
    meaning: 'cây, gỗ, chất liệu gỗ, đồ gỗ',
    componentMeaning: 'Thường liên quan đến cây cối, rừng, gỗ, đồ vật làm bằng gỗ, thực vật.'
  },
  {
    number: 76,
    char: '欠',
    strokes: 4,
    hanViet: 'khiếm',
    meaning: 'thiếu thốn, ngáp, há miệng',
    componentMeaning:
      'Thường liên quan đến hoạt động của miệng/hơi thở (ngáp, uống, hát, thổi) hoặc sự thiếu hụt.'
  },
  {
    number: 77,
    char: '止',
    strokes: 4,
    hanViet: 'chỉ',
    meaning: 'dừng lại, ngừng, bàn chân (nghĩa gốc tượng hình)',
    componentMeaning: 'Thường liên quan đến bàn chân, sự bước đi, dừng lại, ngăn chặn.'
  },
  {
    number: 78,
    char: '歹',
    strokes: 4,
    hanViet: 'đãi, ngạt',
    meaning: 'xấu xa, tàn hại, xương tàn, cái chết',
    componentMeaning: 'Thường liên quan đến cái chết, sự hủy hoại, thương vong, điều xấu.'
  },
  {
    number: 79,
    char: '殳',
    strokes: 4,
    hanViet: 'thù',
    meaning: 'binh khí dài bằng tre/gỗ, đánh đập, thao tác bằng tay cầm gậy',
    componentMeaning:
      'Thường liên quan đến hành động đánh, phá, thao tác mạnh (như trong 殴, 段, 殺).'
  },
  {
    number: 80,
    char: '毋',
    strokes: 4,
    hanViet: 'vô',
    meaning: 'chớ, đừng, không được',
    componentMeaning:
      'Thường biểu thị sự cấm đoán/phủ định. Trong 毎, 毒, 母 bộ này chỉ là một phần hình dạng (phần 母), còn 毎 lại gợi âm trong 海, 梅.'
  },
  {
    number: 81,
    char: '比',
    strokes: 4,
    hanViet: 'tỷ',
    meaning: 'so sánh, sánh ngang, kề cận, theo sát',
    componentMeaning: 'Thường liên quan đến sự so sánh, xếp hàng sát nhau, và gợi âm trong 批.'
  },
  {
    number: 82,
    char: '毛',
    strokes: 4,
    hanViet: 'mao',
    meaning: 'lông, tóc, lông thú, len dạ',
    componentMeaning: 'Thường liên quan đến lông, tóc, đồ dệt từ lông/len.'
  },
  {
    number: 83,
    char: '氏',
    strokes: 4,
    hanViet: 'thị',
    meaning: 'họ, dòng họ, thị tộc, danh xưng tôn kính',
    componentMeaning:
      'Thường liên quan đến dòng họ, gia tộc. Hay gợi âm (như trong 紙, và dạng 氐 trong 低, 底).'
  },
  {
    number: 84,
    char: '气',
    strokes: 4,
    hanViet: 'khí',
    meaning: 'hơi, không khí, khí chất, hơi nước',
    componentMeaning: 'Thường liên quan đến không khí, hơi nước, thời tiết, tinh thần/khí lực.'
  },
  {
    number: 85,
    char: '水',
    variants: ['氵', '氺'],
    strokes: 4,
    hanViet: 'thủy',
    meaning: 'nước, dòng nước, sông biển, chất lỏng',
    componentMeaning:
      'Thường liên quan đến nước, sông biển, ao hồ, mưa, chất lỏng, các hoạt động với nước (rửa, bơi, chảy, chìm...).'
  },
  {
    number: 86,
    char: '火',
    variants: ['灬'],
    strokes: 4,
    hanViet: 'hỏa',
    meaning: 'lửa, ngọn lửa, ánh sáng nóng, sự cháy, nóng nảy',
    componentMeaning:
      'Thường liên quan đến lửa, nhiệt độ cao, nấu nướng, đốt cháy, ánh sáng chói, sự nóng nảy.'
  },
  {
    number: 87,
    char: '爪',
    variants: ['爫'],
    strokes: 4,
    hanViet: 'trảo',
    meaning: 'móng vuốt, vuốt thú, bàn tay úp xuống',
    componentMeaning: 'Thường biểu thị bàn tay từ trên đưa xuống để hái, nắm, giữ hoặc móng vuốt.'
  },
  {
    number: 88,
    char: '父',
    strokes: 4,
    hanViet: 'phụ',
    meaning: 'cha, bố, người đàn ông lớn tuổi',
    componentMeaning: 'Thường liên quan đến người cha, bậc trưởng bối nam giới.'
  },
  {
    number: 89,
    char: '爻',
    strokes: 4,
    hanViet: 'hào',
    meaning: 'hào (vạch trong quẻ Kinh Dịch), đan chéo, giao nhau',
    componentMeaning: 'Thường gợi ý sự đan xen, giao thoa (như trong 爽).'
  },
  {
    number: 90,
    char: '爿',
    variants: ['丬'],
    strokes: 4,
    hanViet: 'tường',
    meaning: 'tấm ván gỗ, mảnh gỗ xẻ, cái giường',
    componentMeaning:
      'Thường liên quan đến tấm gỗ xẻ, cái giường. Ở dạng 丬 hay gợi âm (như trong 将, 状).'
  },
  {
    number: 91,
    char: '片',
    strokes: 4,
    hanViet: 'phiến',
    meaning: 'mảnh, tấm, miếng mỏng (gỗ, giấy, đá), một phía',
    componentMeaning: 'Thường liên quan đến vật mỏng dẹt, tấm ván, thẻ, một phần/một mảnh.'
  },
  {
    number: 92,
    char: '牙',
    strokes: 4,
    hanViet: 'nha',
    meaning: 'răng nanh, răng hàm, ngà voi',
    componentMeaning: 'Thường liên quan đến răng/ngà, và hay gợi âm (như trong 芽, 雅).'
  },
  {
    number: 93,
    char: '牛',
    variants: ['牜', '⺧'],
    strokes: 4,
    hanViet: 'ngưu',
    meaning: 'con trâu, con bò, gia súc lớn',
    componentMeaning: 'Thường liên quan đến trâu bò, chăn nuôi, vật nuôi, vật phẩm hoặc sự hy sinh.'
  },
  {
    number: 94,
    char: '犬',
    variants: ['犭'],
    strokes: 4,
    hanViet: 'khuyển',
    meaning: 'con chó',
    componentMeaning: 'Thường liên quan đến loài chó, thú hoang hoặc săn bắn.'
  },
  {
    number: 95,
    char: '玄',
    strokes: 5,
    hanViet: 'huyền',
    meaning: 'màu đen huyền, sâu xa, huyền bí, thâm thúy',
    componentMeaning: 'Thường gợi ý sự sâu thẳm, huyền bí, màu tối, và gợi âm trong 弦.'
  },
  {
    number: 96,
    char: '玉',
    variants: ['王'],
    strokes: 5,
    hanViet: 'ngọc',
    meaning: 'đá quý, ngọc bích, vật báu',
    componentMeaning:
      'Thường liên quan đến ngọc, đá quý, trang sức, vật báu. 王 đứng bên trái chữ (như 球, 理, 現) nghĩa là ngọc, không phải vua.'
  },
  {
    number: 97,
    char: '瓜',
    strokes: 5,
    hanViet: 'qua',
    meaning: 'quả dưa, các loài dây leo có quả (dưa, bí)',
    componentMeaning: 'Thường liên quan đến các loại dưa/bầu bí, và gợi âm trong 孤, 弧.'
  },
  {
    number: 98,
    char: '瓦',
    strokes: 5,
    hanViet: 'ngõa',
    meaning: 'viên ngói, đồ gốm nung',
    componentMeaning: 'Thường liên quan đến ngói lợp, đồ sành sứ, gốm.'
  },
  {
    number: 99,
    char: '甘',
    strokes: 5,
    hanViet: 'cam',
    meaning: 'ngọt, vị ngọt, ngon lành, cam tâm/bằng lòng',
    componentMeaning: 'Thường liên quan đến vị ngọt, sự hài lòng, và gợi âm trong 紺.'
  },
  {
    number: 100,
    char: '生',
    strokes: 5,
    hanViet: 'sinh',
    meaning: 'sống, sinh ra, nảy nở, tươi sống, học sinh, cuộc đời',
    componentMeaning:
      'Thường liên quan đến sự sống, sinh trưởng, sinh sản, và hay gợi âm (như trong 性, 姓, 星).'
  },
  {
    number: 101,
    char: '用',
    strokes: 5,
    hanViet: 'dụng',
    meaning: 'dùng, sử dụng, công dụng, việc cần làm',
    componentMeaning: 'Thường biểu thị sự sử dụng, tác dụng. Dạng 甬 gợi âm trong 通, 痛.'
  },
  {
    number: 102,
    char: '田',
    strokes: 5,
    hanViet: 'điền',
    meaning: 'ruộng, cánh đồng, đất canh tác',
    componentMeaning: 'Thường liên quan đến ruộng đất, nông nghiệp, khu vực, ranh giới, bản vẽ.'
  },
  {
    number: 103,
    char: '疋',
    variants: ['⺪'],
    strokes: 5,
    hanViet: 'thất, sơ',
    meaning: 'tấm vải (đơn vị đo vải), chân (nghĩa cổ)',
    componentMeaning:
      'Thường gợi hình chân, bước đi (như trong 疑, 疎). Khi đứng riêng, 疋 còn là đơn vị đếm tấm vải.'
  },
  {
    number: 104,
    char: '疒',
    strokes: 5,
    hanViet: 'nạch',
    meaning: 'bệnh tật, đau ốm, nằm giường bệnh',
    componentMeaning: 'Hầu như luôn chỉ bệnh tật, triệu chứng đau ốm, mệt mỏi, vết thương.'
  },
  {
    number: 105,
    char: '癶',
    strokes: 5,
    hanViet: 'bát',
    meaning: 'hai bàn chân bước ra, gạt ra, mở rộng',
    componentMeaning: 'Thường gợi ý bước chân, sự xuất phát, leo lên.'
  },
  {
    number: 106,
    char: '白',
    strokes: 5,
    hanViet: 'bạch',
    meaning: 'màu trắng, sáng sủa, rõ ràng, trong sạch, nói/trình bày',
    componentMeaning:
      'Thường liên quan đến màu trắng, ánh sáng, sự rõ ràng, và hay gợi âm (như trong 拍, 泊, 迫). Trong 的, 皆 chỉ là một phần hình dạng.'
  },
  {
    number: 107,
    char: '皮',
    strokes: 5,
    hanViet: 'bì',
    meaning: 'da, lớp vỏ bên ngoài (da người, da thú, vỏ cây)',
    componentMeaning:
      'Thường liên quan đến da, vỏ bọc bên ngoài, sự tách vỏ, và hay gợi âm (như trong 彼, 被, 波, 破).'
  },
  {
    number: 108,
    char: '皿',
    strokes: 5,
    hanViet: 'mãnh',
    meaning: 'cái đĩa, bát, mâm, đồ đựng thức ăn',
    componentMeaning: 'Thường liên quan đến chén đĩa, đồ đựng, vật chứa thức ăn/chất lỏng.'
  },
  {
    number: 109,
    char: '目',
    strokes: 5,
    hanViet: 'mục',
    meaning: 'con mắt, nhìn, ánh mắt, mục lục, đầu mục',
    componentMeaning: 'Thường liên quan đến đôi mắt, thị giác, hành động nhìn/ngủ.'
  },
  {
    number: 110,
    char: '矛',
    strokes: 5,
    hanViet: 'mâu',
    meaning: 'cây giáo, cây mâu (vũ khí đâm)',
    componentMeaning: 'Thường liên quan đến giáo mác, vũ khí, và gợi âm trong 務.'
  },
  {
    number: 111,
    char: '矢',
    strokes: 5,
    hanViet: 'thỉ',
    meaning: 'mũi tên, thẳng như tên bắn, thề thốt',
    componentMeaning:
      'Thường liên quan đến mũi tên, độ dài/ngắn, sự thẳng thắn hoặc hiểu biết nhanh nhạy.'
  },
  {
    number: 112,
    char: '石',
    strokes: 5,
    hanViet: 'thạch',
    meaning: 'đá, tảng đá, khoáng vật',
    componentMeaning:
      'Thường liên quan đến đá, sỏi cát, vật cứng, dụng cụ bằng đá (mài, nghiền, đập).'
  },
  {
    number: 113,
    char: '示',
    variants: ['礻'],
    strokes: 5,
    hanViet: 'thị, kỳ',
    meaning: 'thần linh, tế lễ, chỉ bảo, bày tỏ, dấu hiệu trời đất',
    componentMeaning:
      'Thường liên quan đến thần linh, tôn giáo, lễ nghi, cúng tế, phúc họa, sự chỉ bảo.'
  },
  {
    number: 114,
    char: '禸',
    strokes: 5,
    hanViet: 'nhựu',
    meaning: 'vết chân thú, dấu chân dẫm lên đất',
    componentMeaning: 'Thường gợi dấu chân thú. Ít gặp trong kanji thông dụng.'
  },
  {
    number: 115,
    char: '禾',
    strokes: 5,
    hanViet: 'hòa',
    meaning: 'cây lúa, ngũ cốc, hoa màu',
    componentMeaning:
      'Thường liên quan đến lúa gạo, ngũ cốc, mùa màng, nông nghiệp, thuế lương thực.'
  },
  {
    number: 116,
    char: '穴',
    strokes: 5,
    hanViet: 'huyệt',
    meaning: 'hang động, cái lỗ, hố sâu, huyệt mộ',
    componentMeaning:
      'Thường liên quan đến hang hốc, lỗ hổng, khoảng trống, hoặc sự đào sâu (như trong 究, nghiên cứu).'
  },
  {
    number: 117,
    char: '立',
    strokes: 5,
    hanViet: 'lập',
    meaning: 'đứng, đứng thẳng, thiết lập, dựng lên, lập tức',
    componentMeaning:
      'Thường liên quan đến tư thế đứng, sự dựng lập, vị trí (như trong 位), và gợi âm trong 粒. Trong 章, 童 chỉ là một phần hình dạng.'
  },
  {
    number: 118,
    char: '竹',
    variants: ['⺮'],
    strokes: 6,
    hanViet: 'trúc',
    meaning: 'cây tre, cây trúc, đồ làm bằng tre',
    componentMeaning:
      'Thường liên quan đến tre trúc, vật dụng đan lát từ tre, thẻ tre ghi chép, nhạc cụ sáo trúc.'
  },
  {
    number: 119,
    char: '米',
    strokes: 6,
    hanViet: 'mễ',
    meaning: 'gạo, hạt gạo, ngũ cốc đã xát vỏ',
    componentMeaning: 'Thường liên quan đến gạo, lương thực, bột, hạt nhỏ li ti, sự tinh túy.'
  },
  {
    number: 120,
    char: '糸',
    strokes: 6,
    hanViet: 'mịch',
    meaning: 'sợi tơ nhỏ, chỉ, dây, tơ lụa',
    componentMeaning:
      'Thường liên quan đến sợi chỉ, dây buộc, vải lụa, dệt may, sự kết nối/liên tục.'
  },
  {
    number: 121,
    char: '缶',
    strokes: 6,
    hanViet: 'phẫu',
    meaning: 'cái vò, bình sành, chum vại bằng đất nung',
    componentMeaning: 'Thường liên quan đến đồ gốm sành, bình vại đựng rượu/nước, sự rỗng/thiếu.'
  },
  {
    number: 122,
    char: '网',
    variants: ['罒'],
    strokes: 6,
    hanViet: 'võng',
    meaning: 'cái lưới, mạng lưới, bẫy lưới',
    componentMeaning:
      'Thường liên quan đến lưới đánh cá/bẫy thú, sự giam giữ, phạm tội/hình phạt, bao trùm.'
  },
  {
    number: 123,
    char: '羊',
    variants: ['⺶'],
    strokes: 6,
    hanViet: 'dương',
    meaning: 'con cừu, con dê, điều tốt lành (đồng nguyên với 祥)',
    componentMeaning: 'Thường liên quan đến cừu/dê, bầy đàn, vẻ đẹp (美), điều lành, sự nuôi dưỡng.'
  },
  {
    number: 124,
    char: '羽',
    strokes: 6,
    hanViet: 'vũ',
    meaning: 'lông vũ, cánh chim, bay lượn',
    componentMeaning:
      'Thường liên quan đến lông chim, đôi cánh, hành động bay lượn, luyện tập (như chim non tập bay).'
  },
  {
    number: 125,
    char: '老',
    variants: ['耂'],
    strokes: 6,
    hanViet: 'lão',
    meaning: 'già, người cao tuổi, lâu năm, thầy/bậc tôn kính',
    componentMeaning: 'Thường liên quan đến tuổi già, người lớn tuổi, sự suy ngẫm/hiếu thảo.'
  },
  {
    number: 126,
    char: '而',
    strokes: 6,
    hanViet: 'nhi',
    meaning: 'mà, và (liên từ), bộ râu cằm (nghĩa gốc tượng hình)',
    componentMeaning: 'Ít mang nghĩa riêng khi ghép chữ. Gặp trong 耐, 需.'
  },
  {
    number: 127,
    char: '耒',
    strokes: 6,
    hanViet: 'lỗi',
    meaning: 'cái cày, cày bừa đất',
    componentMeaning: 'Thường liên quan đến nông cụ cày bừa, làm ruộng, hao tổn.'
  },
  {
    number: 128,
    char: '耳',
    strokes: 6,
    hanViet: 'nhĩ',
    meaning: 'cái tai, nghe, lắng nghe',
    componentMeaning: 'Thường liên quan đến tai, thính giác, hành động nghe, tin tức, chức trách.'
  },
  {
    number: 129,
    char: '聿',
    variants: ['⺻'],
    strokes: 6,
    hanViet: 'duật',
    meaning: 'cây bút lông, viết lách',
    componentMeaning: 'Thường liên quan đến bút viết, ghi chép (như trong 書, 筆).'
  },
  {
    number: 130,
    char: '肉',
    variants: ['⺼'],
    strokes: 6,
    hanViet: 'nhục',
    meaning: 'thịt, da thịt, cơ bắp, bộ phận cơ thể',
    componentMeaning:
      'Thường liên quan đến thịt, nội tạng, các bộ phận trên cơ thể người và động vật.'
  },
  {
    number: 131,
    char: '臣',
    strokes: 6,
    hanViet: 'thần',
    meaning: 'bề tôi, quan lại, thần dân, con mắt nhìn xuống (tượng hình cổ)',
    componentMeaning: 'Thường liên quan đến quan chức, bề tôi, sự phục tùng. Gặp trong 臨, 臥.'
  },
  {
    number: 132,
    char: '自',
    strokes: 6,
    hanViet: 'tự',
    meaning: 'tự mình, bản thân, từ (khởi điểm), cái mũi (nghĩa gốc tượng hình)',
    componentMeaning:
      'Thường liên quan đến mũi, hơi thở (như trong 息, 鼻), bản thân, điểm xuất phát.'
  },
  {
    number: 133,
    char: '至',
    strokes: 6,
    hanViet: 'chí',
    meaning: 'đến, đạt tới, tột cùng, cực điểm',
    componentMeaning: 'Thường biểu thị sự đến nơi, đạt tới (như trong 到, 致), và gợi âm trong 室.'
  },
  {
    number: 134,
    char: '臼',
    strokes: 6,
    hanViet: 'cữu',
    meaning: 'cái cối giã gạo',
    componentMeaning: 'Thường liên quan đến cối giã. Trong 興 gợi hình hai tay nâng lên.'
  },
  {
    number: 135,
    char: '舌',
    strokes: 6,
    hanViet: 'thiệt',
    meaning: 'cái lưỡi, lời nói, nếm',
    componentMeaning: 'Thường liên quan đến lưỡi, ngôn ngữ, lời nói, vị giác.'
  },
  {
    number: 136,
    char: '舛',
    strokes: 6,
    hanViet: 'suyễn',
    meaning: 'sai lầm, trái ngược, hai bàn chân quay ngược chiều',
    componentMeaning: 'Thường gợi hai bàn chân quay ngược hướng, sự trái ngược (như trong 舞).'
  },
  {
    number: 137,
    char: '舟',
    strokes: 6,
    hanViet: 'chu',
    meaning: 'con thuyền, tàu bè',
    componentMeaning: 'Thường liên quan đến thuyền bè, hàng hải, vận chuyển đường thủy.'
  },
  {
    number: 138,
    char: '艮',
    strokes: 6,
    hanViet: 'cấn',
    meaning: 'quẻ Cấn (núi), dừng lại, cứng rắn',
    componentMeaning:
      'Thường liên quan đến sự dừng lại, giới hạn, và hay gợi âm (như trong 限, 根, 眼, 銀).'
  },
  {
    number: 139,
    char: '色',
    strokes: 6,
    hanViet: 'sắc',
    meaning: 'màu sắc, sắc đẹp, diện mạo, tình dục/ham muốn',
    componentMeaning: 'Thường liên quan đến màu sắc, vẻ bề ngoài, sắc thái.'
  },
  {
    number: 140,
    char: '艸',
    variants: ['艹'],
    strokes: 6,
    hanViet: 'thảo',
    meaning: 'cỏ, cây cỏ, thảo mộc',
    componentMeaning: 'Thường liên quan đến cây cỏ, hoa lá, rau củ, thuốc thảo dược, thực vật.'
  },
  {
    number: 141,
    char: '虍',
    strokes: 6,
    hanViet: 'hô, hổ',
    meaning: 'vằn con hổ, đầu/da hổ',
    componentMeaning: 'Thường liên quan đến loài hổ, sự hung dữ/uy nghi (như trong 虎, 虐).'
  },
  {
    number: 142,
    char: '虫',
    strokes: 6,
    hanViet: 'trùng',
    meaning: 'sâu bọ, côn trùng, loài bò sát/nhuyễn thể',
    componentMeaning: 'Thường liên quan đến côn trùng, sâu bọ, rắn, ếch, các loài sinh vật nhỏ.'
  },
  {
    number: 143,
    char: '血',
    strokes: 6,
    hanViet: 'huyết',
    meaning: 'máu, huyết thống, tâm huyết',
    componentMeaning: 'Thường liên quan đến máu, huyết mạch, tế lễ cổ.'
  },
  {
    number: 144,
    char: '行',
    strokes: 6,
    hanViet: 'hành',
    meaning: 'đi, bước đi, ngã tư đường, hành động, hàng lối',
    componentMeaning: 'Thường liên quan đến đường phố, giao thông, sự di chuyển, hành động.'
  },
  {
    number: 145,
    char: '衣',
    variants: ['衤', '𧘇'],
    strokes: 6,
    hanViet: 'y',
    meaning: 'áo, quần áo, trang phục, che phủ',
    componentMeaning: 'Thường liên quan đến quần áo, trang phục, vải vóc, sự che phủ/bao bọc.'
  },
  {
    number: 146,
    char: '襾',
    variants: ['覀'],
    strokes: 6,
    hanViet: 'á',
    meaning: 'che đậy, úp lên',
    componentMeaning:
      'Thường biểu thị sự che phủ từ trên xuống (như trong 覆). Trong 要 chỉ là một phần hình dạng.'
  },
  {
    number: 147,
    char: '見',
    strokes: 7,
    hanViet: 'kiến',
    meaning: 'nhìn, thấy, gặp gỡ, quan điểm',
    componentMeaning: 'Thường liên quan đến thị giác, hành động nhìn/quan sát, nhận thức, gặp mặt.'
  },
  {
    number: 148,
    char: '角',
    strokes: 7,
    hanViet: 'giác',
    meaning: 'cái sừng, góc cạnh, góc độ',
    componentMeaning: 'Thường liên quan đến sừng thú, góc cạnh, sự phân tách/tiếp xúc.'
  },
  {
    number: 149,
    char: '言',
    strokes: 7,
    hanViet: 'ngôn',
    meaning: 'lời nói, ngôn ngữ, nói năng',
    componentMeaning:
      'Thường liên quan đến lời nói, ngôn ngữ, giao tiếp, đọc viết, giải thích, hứa hẹn, tranh luận.'
  },
  {
    number: 150,
    char: '谷',
    strokes: 7,
    hanViet: 'cốc',
    meaning: 'thung lũng, khe núi',
    componentMeaning:
      'Thường liên quan đến thung lũng, chỗ trũng, và hay gợi âm (như trong 浴, 俗, 欲).'
  },
  {
    number: 151,
    char: '豆',
    strokes: 7,
    hanViet: 'đậu',
    meaning: 'hạt đậu, cây đậu, cái đài đựng đồ cúng cổ',
    componentMeaning:
      'Thường liên quan đến các loại đậu, hoặc bát đựng cổ có chân (như trong 豊). Trong 頭 bộ này gợi âm.'
  },
  {
    number: 152,
    char: '豕',
    strokes: 7,
    hanViet: 'thỉ',
    meaning: 'con lợn, con heo',
    componentMeaning: 'Thường liên quan đến loài lợn, chăn nuôi (như trong 家, 豚).'
  },
  {
    number: 153,
    char: '豸',
    strokes: 7,
    hanViet: 'trãi',
    meaning: 'thú dữ (báo, chồn), sâu bọ không chân (nghĩa cổ)',
    componentMeaning: 'Thường liên quan đến các loài thú dữ (báo, chồn) hoặc dáng vẻ bên ngoài.'
  },
  {
    number: 154,
    char: '貝',
    strokes: 7,
    hanViet: 'bối',
    meaning: 'vỏ sò, vỏ ốc, tiền tệ (vỏ sò dùng làm tiền thời cổ), của cải',
    componentMeaning:
      'Thường liên quan đến tiền bạc, tài sản, mua bán, trao đổi, giá trị, phần thưởng.'
  },
  {
    number: 155,
    char: '赤',
    strokes: 7,
    hanViet: 'xích',
    meaning: 'màu đỏ, trần trụi, chân thành',
    componentMeaning: 'Thường liên quan đến màu đỏ, lửa nóng, sự rực rỡ.'
  },
  {
    number: 156,
    char: '走',
    strokes: 7,
    hanViet: 'tẩu',
    meaning: 'chạy, đi nhanh, trốn chạy',
    componentMeaning: 'Thường liên quan đến sự chạy, di chuyển nhanh, vượt qua.'
  },
  {
    number: 157,
    char: '足',
    variants: ['⻊'],
    strokes: 7,
    hanViet: 'túc',
    meaning: 'bàn chân, cái chân, đầy đủ',
    componentMeaning:
      'Thường liên quan đến bàn chân, các động tác của chân (đi, chạy, nhảy, đá, dẫm), đường sá.'
  },
  {
    number: 158,
    char: '身',
    strokes: 7,
    hanViet: 'thân',
    meaning: 'thân thể, cơ thể, bản thân',
    componentMeaning: 'Thường liên quan đến cơ thể con người, vóc dáng, bản thân.'
  },
  {
    number: 159,
    char: '車',
    strokes: 7,
    hanViet: 'xa',
    meaning: 'cái xe, xe cộ, bánh xe',
    componentMeaning:
      'Thường liên quan đến xe cộ, bánh xe, giao thông, vận chuyển, chuyển động quay.'
  },
  {
    number: 160,
    char: '辛',
    strokes: 7,
    hanViet: 'tân',
    meaning: 'cay, vị cay, vất vả, cay đắng, thiên can Tân',
    componentMeaning: 'Thường liên quan đến vị cay, sự cực nhọc, hình phạt cổ (như trong 辞).'
  },
  {
    number: 161,
    char: '辰',
    strokes: 7,
    hanViet: 'thần',
    meaning: 'chi Thìn (rồng), thời gian, buổi sớm, sao',
    componentMeaning:
      'Gặp trong 震 (rung chuyển), 農 (nông nghiệp), 晨 (buổi sớm), và hay gợi âm (thần/chấn, như trong 振).'
  },
  {
    number: 162,
    char: '辵',
    variants: ['辶'],
    strokes: 7,
    hanViet: 'sước',
    meaning: 'chợt đi chợt dừng, bước đi, di chuyển',
    componentMeaning:
      'Thường liên quan đến việc đi lại, đường sá, khoảng cách (gần/xa), chuyển động (tiến/lùi/gửi/trả).'
  },
  {
    number: 163,
    char: '邑',
    variants: ['阝'],
    variantNotes: { 阝: 'bên phải chữ' },
    strokes: 7,
    hanViet: 'ấp',
    meaning: 'ấp, vùng đất, thành thị, làng mạc',
    componentMeaning:
      'Khi là 阝 bên phải chữ (như 都, 部, 郡). Thường liên quan đến địa danh, thành thị, làng xã, khu vực hành chính.'
  },
  {
    number: 164,
    char: '酉',
    strokes: 7,
    hanViet: 'dậu',
    meaning: 'chi Dậu (gà), bình rượu, rượu, lên men',
    componentMeaning: 'Thường liên quan đến rượu, đồ uống lên men, vị chua, sự say sưa, y dược cổ.'
  },
  {
    number: 165,
    char: '釆',
    strokes: 7,
    hanViet: 'biện',
    meaning: 'phân biệt, tách bạch, dấu chân thú',
    componentMeaning: 'Thường biểu thị sự phân chia, chọn lọc, nhận biết rõ ràng.'
  },
  {
    number: 166,
    char: '里',
    strokes: 7,
    hanViet: 'lý',
    meaning: 'làng xóm, quê hương, dặm (đơn vị đo độ dài)',
    componentMeaning:
      'Thường liên quan đến làng quê, đồng ruộng, đơn vị đo khoảng cách, và hay gợi âm (như trong 理, 裏). Trong 重, 量 chỉ là một phần hình dạng.'
  },
  {
    number: 167,
    char: '金',
    strokes: 8,
    hanViet: 'kim',
    meaning: 'vàng, kim loại nói chung, tiền bạc',
    componentMeaning:
      'Thường liên quan đến kim loại (vàng, bạc, sắt, đồng), tiền tệ, công cụ/vũ khí bằng kim loại.'
  },
  {
    number: 168,
    char: '長',
    strokes: 8,
    hanViet: 'trường',
    meaning: 'dài, lâu dài, trưởng thành, người đứng đầu',
    componentMeaning:
      'Thường liên quan đến chiều dài, thời gian lâu, vị trí đứng đầu, và hay gợi âm (như trong 張, 帳).'
  },
  {
    number: 169,
    char: '門',
    strokes: 8,
    hanViet: 'môn',
    meaning: 'cổng, cửa hai cánh, ngành/môn phái',
    componentMeaning:
      'Thường liên quan đến cổng, cửa ra vào, việc đóng/mở, khoảng không gian ở cửa.'
  },
  {
    number: 170,
    char: '阜',
    variants: ['阝'],
    variantNotes: { 阝: 'bên trái chữ' },
    strokes: 8,
    hanViet: 'phụ',
    meaning: 'gò đất, đồi, sườn dốc',
    componentMeaning:
      'Khi là 阝 bên trái chữ (như 院, 階, 陽). Thường liên quan đến đồi núi, địa hình cao thấp, bậc thềm, sự lên xuống, ngăn cách.'
  },
  {
    number: 171,
    char: '隶',
    strokes: 8,
    hanViet: 'đãi, lệ',
    meaning: 'đuổi kịp, theo kịp; nô lệ (dạng rút gọn của 隸)',
    componentMeaning: 'Thường liên quan đến sự đuổi kịp, đạt tới. Ít gặp trong kanji thông dụng.'
  },
  {
    number: 172,
    char: '隹',
    strokes: 8,
    hanViet: 'chuy',
    meaning: 'chim đuôi ngắn, loài chim',
    componentMeaning:
      'Thường liên quan đến loài chim (như trong 集), và hay gợi âm (như trong 推, 維).'
  },
  {
    number: 173,
    char: '雨',
    variants: ['⻗'],
    strokes: 8,
    hanViet: 'vũ',
    meaning: 'mưa, nước mưa, thời tiết',
    componentMeaning:
      'Thường liên quan đến mưa, tuyết, mây, sấm chớp, sương mù và các hiện tượng thời tiết.'
  },
  {
    number: 174,
    char: '青',
    strokes: 8,
    hanViet: 'thanh',
    meaning: 'màu xanh (xanh lá, xanh trời), trẻ trung, tươi mới',
    componentMeaning:
      'Thường liên quan đến màu xanh, sự trong sạch/tươi trẻ, và hay gợi âm (như trong 清, 晴, 精, 請).'
  },
  {
    number: 175,
    char: '非',
    strokes: 8,
    hanViet: 'phi',
    meaning: 'không phải, sai trái, trái ngược, phê phán',
    componentMeaning:
      'Thường biểu thị sự phủ định, trái ngược, lỗi lầm, và hay gợi âm (như trong 悲, 排, 俳).'
  },
  {
    number: 176,
    char: '面',
    strokes: 9,
    hanViet: 'diện',
    meaning: 'khuôn mặt, bề mặt, phía, đối diện',
    componentMeaning: 'Thường liên quan đến khuôn mặt, bề mặt bên ngoài, phương diện.'
  },
  {
    number: 177,
    char: '革',
    strokes: 9,
    hanViet: 'cách',
    meaning: 'da thú đã thuộc, cải cách, thay đổi',
    componentMeaning: 'Thường liên quan đến đồ da (giày, túi, yên ngựa) hoặc sự đổi mới, thay đổi.'
  },
  {
    number: 178,
    char: '韋',
    strokes: 9,
    hanViet: 'vi',
    meaning: 'da thuộc, da mềm, vây quanh, trái ngược (nghĩa cổ)',
    componentMeaning: 'Thường liên quan đến da thuộc, da mềm, và hay gợi âm (như trong 偉, 違, 緯).'
  },
  {
    number: 179,
    char: '韭',
    strokes: 9,
    hanViet: 'cửu',
    meaning: 'cây hẹ, rau hẹ',
    componentMeaning: 'Liên quan đến rau hẹ hoặc thực vật họ hành tỏi.'
  },
  {
    number: 180,
    char: '音',
    strokes: 9,
    hanViet: 'âm',
    meaning: 'âm thanh, tiếng động, tin tức',
    componentMeaning:
      'Thường liên quan đến âm thanh, tiếng vang, âm nhạc (như trong 響, 韻), và gợi âm trong 暗.'
  },
  {
    number: 181,
    char: '頁',
    strokes: 9,
    hanViet: 'hiệt',
    meaning: 'cái đầu (nghĩa gốc), trang sách',
    componentMeaning:
      'Thường liên quan đến đầu, khuôn mặt, trán, cổ (như trong 顔, 頭, 額). Nghĩa trang sách chỉ có khi 頁 đứng riêng.'
  },
  {
    number: 182,
    char: '風',
    strokes: 9,
    hanViet: 'phong',
    meaning: 'gió, phong cách, phong tục, cảm mạo',
    componentMeaning: 'Thường liên quan đến gió, bão, không khí chuyển động, phong thái.'
  },
  {
    number: 183,
    char: '飛',
    strokes: 9,
    hanViet: 'phi',
    meaning: 'bay, bay lượn, nhanh chóng',
    componentMeaning: 'Biểu thị sự bay lên, tốc độ nhanh.'
  },
  {
    number: 184,
    char: '食',
    variants: ['飠'],
    strokes: 9,
    hanViet: 'thực',
    meaning: 'ăn, thức ăn, bữa ăn',
    componentMeaning: 'Thường liên quan đến ăn uống, lương thực, món ăn, sự nuôi dưỡng, đói no.'
  },
  {
    number: 185,
    char: '首',
    strokes: 9,
    hanViet: 'thủ',
    meaning: 'cái đầu, cổ, người đứng đầu, khởi đầu',
    componentMeaning: 'Thường liên quan đến cái đầu, vị trí dẫn đầu. Gặp trong 道.'
  },
  {
    number: 186,
    char: '香',
    strokes: 9,
    hanViet: 'hương',
    meaning: 'mùi thơm, hương thơm',
    componentMeaning: 'Thường liên quan đến mùi hương, hương thơm.'
  },
  {
    number: 187,
    char: '馬',
    strokes: 10,
    hanViet: 'mã',
    meaning: 'con ngựa',
    componentMeaning:
      'Thường liên quan đến ngựa, cưỡi ngựa, trạm dịch, đi lại. Trong 驚, 騒, bộ này gợi hình ngựa hoảng sợ, náo động.'
  },
  {
    number: 188,
    char: '骨',
    strokes: 10,
    hanViet: 'cốt',
    meaning: 'xương, bộ xương, cốt lõi',
    componentMeaning: 'Thường liên quan đến xương cốt, khung xương, cơ thể.'
  },
  {
    number: 189,
    char: '高',
    strokes: 10,
    hanViet: 'cao',
    meaning: 'cao, cao lớn, đắt đỏ, cao quý',
    componentMeaning: 'Thường biểu thị độ cao, sự vượt trội, cao quý.'
  },
  {
    number: 190,
    char: '髟',
    strokes: 10,
    hanViet: 'bưu, tiêu',
    meaning: 'tóc dài, bờm, râu',
    componentMeaning: 'Thường liên quan đến tóc, râu, lông bờm.'
  },
  {
    number: 191,
    char: '鬥',
    strokes: 10,
    hanViet: 'đấu',
    meaning: 'đánh nhau, chiến đấu, tranh giành',
    componentMeaning: 'Thường liên quan đến giao đấu, xung đột, tranh tài.'
  },
  {
    number: 192,
    char: '鬯',
    strokes: 10,
    hanViet: 'sưởng',
    meaning: 'rượu nếp thơm dùng để tế lễ',
    componentMeaning: 'Liên quan đến rượu tế cổ truyền.'
  },
  {
    number: 193,
    char: '鬲',
    strokes: 10,
    hanViet: 'cách',
    meaning: 'cái đỉnh/vạc ba chân bằng đồng hoặc gốm',
    componentMeaning:
      'Liên quan đến nồi vạc ba chân, và gợi âm trong 隔. Ít gặp trong kanji thông dụng.'
  },
  {
    number: 194,
    char: '鬼',
    strokes: 10,
    hanViet: 'quỷ',
    meaning: 'ma quỷ, linh hồn, thần bí',
    componentMeaning: 'Thường liên quan đến ma quỷ, linh hồn, sự mê hoặc, ma thuật.'
  },
  {
    number: 195,
    char: '魚',
    strokes: 11,
    hanViet: 'ngư',
    meaning: 'con cá, loài cá',
    componentMeaning: 'Thường liên quan đến cá, thủy sản, sự tươi sống (鮮).'
  },
  {
    number: 196,
    char: '鳥',
    strokes: 11,
    hanViet: 'điểu',
    meaning: 'con chim, loài chim',
    componentMeaning: 'Thường liên quan đến các loài chim, gia cầm, tiếng hót.'
  },
  {
    number: 197,
    char: '鹵',
    strokes: 11,
    hanViet: 'lỗ',
    meaning: 'đất mặn, muối mỏ, thô lỗ',
    componentMeaning: 'Liên quan đến muối, vị mặn, vùng đất nhiễm mặn.'
  },
  {
    number: 198,
    char: '鹿',
    strokes: 11,
    hanViet: 'lộc',
    meaning: 'con hươu, con nai',
    componentMeaning:
      'Thường liên quan đến hươu nai. Cũng gặp trong 麗 (vẻ đẹp thanh tú) và 麓 (chân núi).'
  },
  {
    number: 199,
    char: '麥',
    variants: ['麦'],
    strokes: 11,
    hanViet: 'mạch',
    meaning: 'lúa mạch, lúa mì',
    componentMeaning: 'Thường liên quan đến lúa mì, lúa mạch, bột mì, mì sợi.'
  },
  {
    number: 200,
    char: '麻',
    strokes: 11,
    hanViet: 'ma',
    meaning: 'cây gai dầu, sợi gai, tê dại',
    componentMeaning: 'Thường liên quan đến cây gai, vải gai, và hay gợi âm (như trong 摩, 磨, 魔).'
  },
  {
    number: 201,
    char: '黃',
    variants: ['黄'],
    strokes: 12,
    hanViet: 'hoàng',
    meaning: 'màu vàng',
    componentMeaning: 'Thường liên quan đến màu vàng, đất vàng.'
  },
  {
    number: 202,
    char: '黍',
    strokes: 12,
    hanViet: 'thử',
    meaning: 'cây kê, kê nếp',
    componentMeaning: 'Liên quan đến ngũ cốc, cây kê, chất dính.'
  },
  {
    number: 203,
    char: '黑',
    variants: ['黒'],
    strokes: 12,
    hanViet: 'hắc',
    meaning: 'màu đen, tối tăm, độc ác',
    componentMeaning: 'Thường liên quan đến màu đen, bóng tối, mực đen, sự im lặng.'
  },
  {
    number: 204,
    char: '黹',
    strokes: 12,
    hanViet: 'chỉ',
    meaning: 'may vá, thêu thùa',
    componentMeaning: 'Liên quan đến việc thêu thùa, may mặc cổ.'
  },
  {
    number: 205,
    char: '黽',
    strokes: 13,
    hanViet: 'mãnh',
    meaning: 'con ếch, con cóc, cố gắng',
    componentMeaning: 'Liên quan đến loài ếch/nhái hoặc sự nỗ lực.'
  },
  {
    number: 206,
    char: '鼎',
    strokes: 13,
    hanViet: 'đỉnh',
    meaning: 'cái đỉnh ba chân (đồ tế lễ/quyền lực thời cổ)',
    componentMeaning: 'Liên quan đến chiếc đỉnh đồng ba chân, sự vững vàng.'
  },
  {
    number: 207,
    char: '鼓',
    strokes: 13,
    hanViet: 'cổ',
    meaning: 'cái trống, đánh trống, cổ vũ',
    componentMeaning: 'Thường liên quan đến trống, tiếng trống, sự thúc giục.'
  },
  {
    number: 208,
    char: '鼠',
    strokes: 13,
    hanViet: 'thử',
    meaning: 'con chuột',
    componentMeaning: 'Liên quan đến loài chuột và các loài gặm nhấm.'
  },
  {
    number: 209,
    char: '鼻',
    strokes: 14,
    hanViet: 'tỵ',
    meaning: 'cái mũi, khởi đầu',
    componentMeaning: 'Liên quan đến cái mũi và khứu giác.'
  },
  {
    number: 210,
    char: '齊',
    variants: ['斉'],
    strokes: 14,
    hanViet: 'tề',
    meaning: 'bằng nhau, ngay ngắn, chỉnh tề, nước Tề',
    componentMeaning: 'Thường liên quan đến sự đồng đều, sắp xếp ngay ngắn, hoàn tất.'
  },
  {
    number: 211,
    char: '齒',
    variants: ['歯'],
    strokes: 15,
    hanViet: 'xỉ',
    meaning: 'cái răng, tuổi tác',
    componentMeaning: 'Thường liên quan đến răng và tuổi tác.'
  },
  {
    number: 212,
    char: '龍',
    variants: ['竜'],
    strokes: 16,
    hanViet: 'long',
    meaning: 'con rồng, bậc đế vương, phi thường',
    componentMeaning: 'Thường liên quan đến rồng, sự uy nghiêm.'
  },
  {
    number: 213,
    char: '龜',
    variants: ['亀'],
    strokes: 16,
    hanViet: 'quy',
    meaning: 'con rùa',
    componentMeaning: 'Liên quan đến loài rùa, sự trường thọ.'
  },
  {
    number: 214,
    char: '龠',
    strokes: 17,
    hanViet: 'dược',
    meaning: 'ống sáo cổ nhiều lỗ, hòa âm (như trong 龢)',
    componentMeaning: 'Liên quan đến nhạc cụ sáo cổ và sự hòa âm.'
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
