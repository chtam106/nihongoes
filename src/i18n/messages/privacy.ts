export const privacy = {
  title: {
    vi: 'Quyền riêng tư',
    en: 'Privacy'
  },
  updated: {
    vi: 'Cập nhật ngày 30 tháng 12 năm 2026.',
    en: 'Updated 30 December 2026.'
  },
  intro: {
    vi: 'Nihongoes là trang học tiếng Nhật. Trang này nói rõ trang lưu những gì khi bạn đăng nhập để đồng bộ, và dữ liệu đó được dùng thế nào. Trên màn hình đồng ý của Google, app có tên nihongoes.',
    en: 'Nihongoes is a Japanese study site. This page explains what the site stores when you sign in to sync, and what happens to it. On the Google consent screen the app is named nihongoes.'
  },
  google: {
    title: {
      vi: 'Dữ liệu Google mà trang truy cập',
      en: 'Google data we access'
    },
    body: {
      vi: 'Khi bạn bấm Sign in with Google ở nút tài khoản trên đầu trang, Google cho Nihongoes biết địa chỉ email, tên và ảnh đại diện của bạn, để trang biết dữ liệu thuộc tài khoản nào. Nihongoes không xem được Gmail, danh bạ hay file của bạn.',
      en: 'When you choose Sign in with Google from the account button at the top of the page, Google tells Nihongoes your email address, your name and your profile picture, so the site knows which account the data belongs to. Nihongoes cannot see your Gmail, your contacts or your files.'
    }
  },
  file: {
    title: {
      vi: 'Những gì được lưu',
      en: 'What is stored'
    },
    body: {
      vi: 'Tài khoản của bạn lưu các collection bạn tạo, những thay đổi bạn làm với collection có sẵn, tiến độ ôn tập (khi nào mỗi card đến hạn ôn), kết quả thi thử lần gần nhất và cài đặt của bạn, như furigana và mặt trước của flashcard. Tài khoản không lưu mật khẩu Google.',
      en: 'Your account holds the collections you create, any edits you make to the built-in collections, your review progress (when each card is next due), your last mock test results, and your settings, such as furigana and the flashcard front side. It does not hold your Google password.'
    }
  },
  use: {
    title: {
      vi: 'Dữ liệu được dùng để làm gì',
      en: 'How we use it'
    },
    body: {
      vi: 'Dữ liệu chỉ dùng để flashcards, lịch ôn và cài đặt của bạn giống nhau trên mọi thiết bị bạn đăng nhập. Nihongoes không dùng nó cho quảng cáo, không bán và không chia sẻ cho ai khác.',
      en: 'The data is used only to keep your flashcards, review schedule and settings the same on every device where you sign in. We do not use it for advertising. We do not sell it or share it with anyone else.'
    }
  },
  storage: {
    title: {
      vi: 'Dữ liệu nằm ở đâu',
      en: 'Where it lives'
    },
    body: {
      vi: 'Dữ liệu được lưu trong cơ sở dữ liệu ở Supabase, dịch vụ lo phần đăng nhập và lưu trữ cho Nihongoes. Mỗi tài khoản chỉ đọc và ghi được dữ liệu của chính mình. Một bản cũng nằm trên trình duyệt bạn dùng (localStorage), nên trang vẫn chạy khi mất mạng hoặc khi chưa đăng nhập.',
      en: 'The data is kept in a database at Supabase, the service that runs sign-in and storage for Nihongoes. Each account can read and write only its own data. A copy also stays in the browser you use (localStorage), so the site works offline and without signing in.'
    }
  },
  limited: {
    title: {
      vi: 'Giới hạn sử dụng',
      en: 'Limited use'
    },
    body: {
      vi: 'Việc dùng dữ liệu Google tuân theo Google API Services User Data Policy, kể cả các yêu cầu Limited Use. Nihongoes chỉ dùng dữ liệu này cho tính năng đồng bộ bạn thấy trong app. Dữ liệu không được chuyển đi đâu, ngoài Supabase và Google khi cần cho việc đăng nhập và lưu trữ. Không ai đọc dữ liệu đó. Nihongoes không dùng nó cho quảng cáo hay để đánh giá tín dụng.',
      en: 'Use of Google user data follows the Google API Services User Data Policy, including the Limited Use requirements. Nihongoes uses this data only to provide the sync you see in the app. We do not transfer it except to Supabase and Google, as needed for sign-in and storage. People do not read it. We do not use it for ads or to assess creditworthiness.'
    }
  },
  delete: {
    title: {
      vi: 'Đăng xuất và xóa dữ liệu',
      en: 'Sign out and delete'
    },
    body: {
      vi: 'Chọn Sign out trong menu tài khoản trên đầu trang để ngừng đồng bộ và xóa dữ liệu của tài khoản khỏi trình duyệt đó. Dữ liệu vẫn nằm trong tài khoản. Muốn xóa tài khoản cùng mọi dữ liệu, hãy gửi email đến địa chỉ bên dưới từ địa chỉ bạn dùng để đăng nhập. Muốn gỡ trang khỏi tài khoản Google, mở https://myaccount.google.com/permissions, chọn nihongoes và gỡ quyền truy cập.',
      en: 'Choose Sign out in the account menu at the top of the page to stop syncing and remove the account data from that browser; the data stays in your account. To delete your account and everything stored with it, email the address below from the address you sign in with. To remove the site from your Google account, open https://myaccount.google.com/permissions, select nihongoes, and remove access.'
    }
  },
  other: {
    title: {
      vi: 'Dữ liệu chỉ nằm trên trình duyệt',
      en: 'Data that stays in your browser'
    },
    body: {
      vi: 'Trang bạn mở gần nhất và bài đang học chỉ nằm trên trình duyệt này, không được gửi lên máy chủ. Ngôn ngữ bạn chọn ở đầu trang được lưu trong một cookie. Cookie này được gửi lên máy chủ mỗi khi bạn mở một trang, để Nihongoes hiện đúng ngôn ngữ đó.',
      en: 'The last page you opened and the lessons you are studying stay in this browser and are not sent to the server. The language you pick at the top of the page is kept in a cookie, which is sent with each page you open so the site shows that language.'
    }
  },
  contact: {
    title: {
      vi: 'Liên hệ',
      en: 'Contact'
    },
    body: {
      vi: 'Câu hỏi về trang này hoặc dữ liệu của bạn: chtam106@gmail.com.',
      en: 'Questions about this page or your data: chtam106@gmail.com.'
    }
  }
};
