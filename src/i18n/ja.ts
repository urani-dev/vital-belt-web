const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"]; // CN, T2 … T7

/** Tên khai báo một chỗ, dùng lại ở nhiều màn. */
const LEVEL = {
  caution: "要確認", // Cần kiểm tra
  priority: "優先確認", // Ưu tiên kiểm tra
};
const METRIC = {
  overall: "総合コンディション", // Thể trạng tổng hợp
  heartBeat: "脈拍", // Mạch
  breath: "呼吸", // Hô hấp
  fatigue: "疲労度", // Độ mệt mỏi
  drowsiness: "眠気度", // Độ buồn ngủ
  stress: "ストレス度", // Độ căng thẳng
  envRisk: "環境リスク", // Rủi ro môi trường
  heatRisk: "熱中危険度", // Nguy cơ sốc nhiệt
};

/**
 * Từ điển tiếng Nhật — bản gốc theo design. Kiểu `Dictionary` suy ra từ file này,
 * nên en.ts thiếu khóa nào là typecheck báo lỗi. Nghĩa tiếng Việt ở comment.
 */
export const ja = {
  app: {
    title: "VITAL BELT 管理者ビュー", // Màn hình quản trị
    subtitle: "管理者ビュー",
    language: "言語", // Ngôn ngữ
    separator: "・", // Dấu nối giữa hai thông tin trên cùng dòng
    gap: "　", // Khoảng cách rộng giữa hai cụm thông tin
    loading: "読み込み中…", // Đang tải
    loadingData: "データを読み込み中…", // Đang tải dữ liệu
    disclaimer: "画面・数値・コメントは表示例です。各指数の算出方法はエビデンスを用いた独自の評価となります。", // Số liệu là ví dụ hiển thị
  },

  category: {
    priority: LEVEL.priority,
    caution: "要注意", // Cần chú ý
    normal: "安定", // Ổn định
  },
  /** Mức cảnh báo trên trang ngưỡng (F13) — tiếng Nhật gọi caution là 要確認, khác badge 要注意. */
  level: LEVEL,
  /** KPI dùng bộ label riêng theo design (ADMIN-SPEC F2). */
  kpi: {
    measuring: "計測中", // Đang đo
    connected: "全デバイス接続", // Mọi thiết bị đang kết nối
    stopped: "更新停止中", // Dữ liệu ngừng cập nhật
    unit: (_count: number) => "名", // người
    priority: { title: LEVEL.priority, note: "状態を先に確認" }, // Kiểm tra trước
    caution: { title: LEVEL.caution, note: "変化を確認" }, // Kiểm tra thay đổi
    normal: { title: "通常", note: "確認対象外" }, // Không cần kiểm tra
  },
  response: {
    unhandled: "未対応", // Chưa xử lý
    inProgress: "対応中", // Đang xử lý
    confirmed: "確認済", // Đã xác nhận
  },

  /** Tư thế theo mã packet (ADMIN-SPEC §8.1). */
  posture: {
    undetermined: "未判定", // Chưa xác định
    standing: "立位", // Đứng
    supine: "仰向け", // Nằm ngửa
    prone: "うつ伏せ", // Nằm sấp
    left: "左向き", // Nghiêng trái
    right: "右向き", // Nghiêng phải
    inverted: "逆さま", // Đảo ngược
  },
  /** Trạng thái sensor — label JP là đề xuất, cần khách hàng duyệt. */
  sensor: {
    notWorn: "未装着", // Chưa đeo đai
    moving: "体動中", // Đang cử động
  },
  reason: {
    signalLost: { high: "センサーデータが途絶", low: "センサーデータが途絶" }, // Mất dữ liệu cảm biến
    notWorn: { high: "ベルト未装着", low: "ベルト未装着" }, // Đai chưa được đeo
    heatRisk: { high: "暑熱リスク指標が上昇", low: "暑熱リスク指標が上昇" }, // Rủi ro nắng nóng tăng
    envRisk: { high: "環境リスクが上昇", low: "環境リスクが上昇" }, // Rủi ro môi trường tăng
    heartBeat: { high: "脈拍が上昇", low: "脈拍が低下" }, // Mạch tăng / giảm
    breath: { high: "呼吸数が上昇", low: "呼吸数が低下" }, // Nhịp thở tăng / giảm
    fatigue: { high: "疲労度が上昇", low: "疲労度が上昇" }, // Mệt mỏi tăng
    drowsiness: { high: "眠気度が上昇", low: "眠気度が上昇" }, // Buồn ngủ tăng
    stress: { high: "ストレス度が上昇", low: "ストレス度が上昇" }, // Căng thẳng tăng
    overall: { high: "総合コンディションが低下", low: "総合コンディションが低下" }, // Điểm tổng giảm
  },
  pulseComment: { stable: "脈拍は安定してます。", unstable: "脈拍が乱れてます。" }, // Mạch ổn định / rối loạn
  breathComment: { stable: "呼吸は安定してます。", unstable: "呼吸が乱れてます。" }, // Nhịp thở ổn định / rối loạn

  /** Tên chỉ số dùng chung cho dashboard và trang ngưỡng. */
  metric: METRIC,

  time: {
    secondsAgo: (n: number) => `${n} 秒前`,
    minutesAgo: (n: number) => `${n} 分前`,
    hoursAgo: (n: number) => `${n} 時間前`,
    date: (d: Date) => `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日（${WEEKDAYS[d.getDay()]}）`,
    /** 0 = Chủ nhật … 6 = Thứ bảy. */
    weekdays: WEEKDAYS,
    /** Nhãn trục biểu đồ tuần, phải đủ ngắn để hiện cả 7 ngày. */
    weekdaysShort: WEEKDAYS,
  },

  location: {
    udp: "ベルト GPS", // GPS trong packet của đai
    device: "端末 GPS", // GPS của điện thoại chạy app
    none: "GPS 位置なし", // Không có vị trí GPS
    updated: (ago: string, source: string | null) => `GPS 更新 ${ago}${source ? `・${source}` : ""}`,
    unknown: (areaCode: string) => `現在地不明・最終確認 ${areaCode}`, // Không rõ vị trí, lần cuối ở …
  },

  header: {
    denied: "閲覧権限なし", // Không có quyền xem
    error: "接続エラー", // Lỗi kết nối
    connecting: "接続中…", // Đang kết nối
    stopped: (ago: string) => `更新停止・${ago}`, // Ngừng cập nhật
    live: "● ライブ", // Đang nhận realtime
    temperature: "気温", // Nhiệt độ
    humidity: "湿度", // Độ ẩm
    weather: "天気", // Thời tiết
    settings: "設定", // Cài đặt
    logout: "ログアウト", // Đăng xuất
  },

  /** Thông báo khi chưa có ai để hiển thị (firestore-web-spec §7.3). */
  empty: {
    connecting: "センサーデータに接続しています…", // Đang kết nối dữ liệu cảm biến
    live: "センサーデータがまだありません", // Chưa có dữ liệu cảm biến
    cached: "センサーデータに接続しています…",
    noData: "センサーデータがまだありません",
    denied: "このアカウントにはデータの閲覧権限がありません", // Tài khoản này không có quyền xem dữ liệu
    error: "データに接続できません。ネットワークを確認してください", // Không kết nối được, kiểm tra mạng
  },

  ui: {
    priorityTag: "優先して確認", // Ưu tiên kiểm tra
    demo: "デモ",
    demoTitle: "デモ用の表示です", // Hiển thị cho demo
    open: "開く", // Mở
    close: "たたむ", // Thu gọn
  },

  map: {
    title: "メンバーの位置", // Vị trí thành viên
    expand: "拡大", // Phóng to
    shrink: "縮小", // Thu nhỏ
    gps: "GPS 位置", // Vị trí GPS
    legend: "┄ 破線：最終位置", // Nét đứt: vị trí cuối
  },

  weather: {
    sunny: "晴れ", // Nắng
    cloudy: "曇り", // Nhiều mây
    rainy: "雨", // Mưa
    snowy: "雪", // Tuyết
  },

  areas: {
    code: (no: number) => `エリア ${no}`, // Khu vực N
    title: "エリア別の人数", // Số người theo khu vực
    subtitle: "現在どのエリアに？ GPS と登録エリアを照合", // Đối chiếu GPS với khu vực đăng ký
    waiting: (n: number) => `位置確認待ち ${n} 名`, // N người chờ xác nhận vị trí
    waitingTitle: "位置の確認待ち",
    detected: (n: number) => `${n} 名を検出`, // Phát hiện N người
    none: "現在の検出なし", // Hiện không phát hiện ai
    count: (label: string, n: number) => `${label} ${n} 名`,
    note: "位置の更新時刻と精度をご確認ください", // Hãy xem thời điểm và độ chính xác vị trí
  },

  banner: {
    detected: (ago: string) => `${ago} 検知`, // Phát hiện … trước
    openSupport: "位置確認・対応サポート →", // Xem vị trí, hỗ trợ xử lý
    reason: (reason: string, area: string | null) => `${area ? `${area}で` : ""}${reason}。`,
    instruction: "本人の体調確認と、現地確認を手配してください。", // Hãy kiểm tra sức khỏe và cử người tới nơi
  },

  members: {
    title: "メンバー", // Thành viên
    order: "確認優先順", // Theo thứ tự ưu tiên
    all: "すべて", // Tất cả
    member: "メンバー / 所在地", // Thành viên / vị trí
    status: "状態", // Trạng thái
    overall: "総合", // Tổng
    posture: "姿勢", // Tư thế
    updated: (ago: string) => `最終更新 ${ago}`, // Cập nhật lần cuối
  },

  support: {
    title: "対応サポート", // Hỗ trợ xử lý
    recommended: "推奨対応", // Xử lý đề xuất
    nothing: (label: string) => `現在、${label}表示です。推奨対応はありません。`, // Đang ổn định, không có đề xuất
    unknownPlace: "不明な場所", // Nơi không rõ
    helpers: "確認を依頼する候補", // Người có thể nhờ kiểm tra
    noHelpers: "同じエリアに対応できる候補はいません。", // Không có ai cùng khu vực
    sameArea: (name: string, areaCode: string) => `${name}・同じ${areaCode}`,
    helperNote: "状態は安定表示。対応できるかを管理者が確認。", // Đang ổn định, quản lý tự xác nhận khả năng
    statusLabel: "対応ステータス", // Trạng thái xử lý
    reset: "対応記録をリセット", // Xóa ghi nhận xử lý
    showContact: "連絡内容を確認", // Xem nội dung liên lạc
    contactTarget: (name: string, areaCode: string) => `対象：${name}（${areaCode}）`, // Đối tượng
    contactCheck: (detail: string) => `確認事項：${detail}`, // Mục cần xác nhận
    contactStatus: (status: string) => `ステータス：${status}`,
    recorded: "確認を記録しました。リスクの再評価は継続します。", // Đã ghi nhận, vẫn tiếp tục đánh giá
    recordedAt: (ago: string) => `（${ago}）`,
    note: "対応例は推定指標とエリア情報に基づく提案です。現場の手順・本人の状態を優先。", // Chỉ là đề xuất, ưu tiên quy trình hiện trường
  },

  detail: {
    connected: "接続中", // Đang nhận dữ liệu
    breakdown: "コンディション内訳", // Chi tiết thể trạng
    change24h: "24 時間の変化", // Thay đổi trong 24 giờ
    now: "現在", // Hiện tại
    body: "からだの状態", // Trạng thái cơ thể
    mind: "こころの状態", // Trạng thái tinh thần
    environment: METRIC.envRisk,
    bmeOpen: "からだ・こころ・環境を見る", // Xem cơ thể, tinh thần, môi trường
    bmeClose: "からだ・こころ・環境を閉じる", // Đóng
    pulseOpen: "脈拍・呼吸を見る", // Xem mạch, hô hấp
    pulseClose: "脈拍・呼吸を閉じる", // Đóng
    daily: "日次", // Theo ngày
    weekly: "週次", // Theo tuần
    items: {
      activity: { label: "活動量", note: "動き・体動の量" }, // Lượng vận động
      fatigue: { label: METRIC.fatigue, note: "活動・からだの変化から評価" }, // Độ mệt mỏi
      concentration: { label: "集中度", note: "注意・集中のようす" }, // Độ tập trung
      drowsiness: { label: METRIC.drowsiness, note: "眠気・ぼんやりする傾向" }, // Độ buồn ngủ
      mindMargin: { label: "こころの余裕度", note: "落ち着き・いらだちの傾向" }, // Độ thư thái tinh thần
      comfort: { label: "快適度", note: "気持ちと環境を合わせた指標" }, // Độ thoải mái
      relaxation: { label: "リラックス度", note: "落ち着き・休まりの傾向" }, // Độ thư giãn
      stress: { label: METRIC.stress, note: "緊張・負荷の傾向" }, // Độ căng thẳng
      heat: { label: METRIC.heatRisk, note: "WBGT 等からみる暑さへの注意" }, // Nguy cơ sốc nhiệt
      discomfort: { label: "不快度", note: "温湿度などと状態を合わせて表示" }, // Độ khó chịu
    },
  },

  chart: {
    overall: "総合", // Tổng
    overall24h: "総合コンディション 24 時間の変化",
    yesterday: (time: string) => `昨日 ${time}`, // Hôm qua
    seconds: (n: number) => `${n}秒`,
    dayStart: "6時", // 6 giờ
    dayMid: "18時", // 18 giờ
    dayEnd: "翌6時", // 6 giờ hôm sau
    range: (min: number, max: number) => `${min}〜${max}`,
    wave: (metric: string) => `${metric}の波形`, // Dạng sóng
    daily: (unit: string) => `日次 ${unit}`,
    weekly: (unit: string) => `週次 ${unit}`,
  },

  /** Nội dung 推奨対応 (F7). Mẫu heat lấy nguyên văn từ design; các mẫu khác là đề xuất, cần khách hàng duyệt. */
  recommendation: {
    // Nắng nóng: kiểm tra sức khỏe, ngừng việc, làm mát, uống nước; không phản ứng → gọi 119
    heat: {
      title: "まず、本人の体調を確認",
      summary: (area: string) => `暑熱リスク指標の上昇を検知。GPS では${area}に位置しています。症状はまだ確認されていません。`,
      steps: [
        { title: "本人へ連絡し、現地確認を手配", detail: "めまい・頭痛・吐き気などの有無と、呼びかけへの反応を確認。" },
        { title: "症状があれば作業を中断", detail: "涼しい場所へ移動させ、身体を冷やす。現場担当者が付き添う。" },
        { title: "状態を見ながら次の対応へ", detail: "自力で飲める場合に水分を補給。改善しない場合は医療機関へ。" },
      ],
      warning: "反応がおかしい・自力で飲めない場合は 119 番。水分を無理に飲ませない。",
      source: "対応例の参考：環境省 熱中症予防情報",
    },
    // Mẫu chung: kiểm tra sức khỏe, cho nghỉ; phản ứng bất thường → gọi 119
    general: {
      title: "まず、本人の体調を確認",
      summary: (area: string) => `状態の変化を検知。GPS では${area}に位置しています。症状はまだ確認されていません。`,
      steps: [
        { title: "本人へ連絡し、現地確認を手配", detail: "体調の変化や異常の有無と、呼びかけへの反応を確認。" },
        { title: "症状があれば作業を中断", detail: "安全な場所で休ませる。現場担当者が付き添う。" },
        { title: "状態を見ながら次の対応へ", detail: "改善しない場合は医療機関へ。" },
      ],
      warning: "反応がおかしい場合は 119 番。",
      source: "",
    },
    // Mất dữ liệu: liên lạc với người đó, không được thì tới vị trí cuối
    signalLost: {
      title: "まず、本人と連絡を取る",
      summary: (area: string) => `センサーデータが途絶えています。最終位置は${area}です。`,
      steps: [
        { title: "本人へ連絡", detail: "デバイスの装着状態と体調を確認。" },
        { title: "連絡が取れなければ現地確認を手配", detail: "最終位置周辺を確認する。" },
        { title: "状態を見ながら次の対応へ", detail: "異常があれば作業を中断し、医療機関へ。" },
      ],
      warning: "倒れている・反応がない場合は 119 番。",
      source: "",
    },
    // Chưa đeo đai: hỏi lý do tháo, nhắc đeo lại
    notWorn: {
      title: "まず、ベルトの装着を確認",
      summary: (area: string) => `ベルトが装着されていません。GPS では${area}に位置しています。`,
      steps: [
        { title: "本人へ連絡", detail: "ベルトを装着しているか、外した理由と体調を確認。" },
        { title: "連絡が取れなければ現地確認を手配", detail: "現在位置の周辺で本人とベルトの状態を確認する。" },
        { title: "装着を再開", detail: "休憩などで外した場合は、作業再開時に装着してもらう。" },
      ],
      warning: "倒れている・反応がない場合は 119 番。",
      source: "",
    },
  },

  login: {
    email: "メールアドレス", // Email
    password: "パスワード", // Mật khẩu
    submit: "ログイン", // Đăng nhập
    pending: "ログイン中…", // Đang đăng nhập
    demo: "デモアカウントでログイン（開発用）", // Đăng nhập bằng tài khoản demo (cho dev)
    forgot: "パスワードをお忘れの方", // Quên mật khẩu
    resetSent: "登録済みのアドレスであれば、再設定メールを送信しました。", // Nếu email đã đăng ký thì đã gửi mail đặt lại
    errors: {
      invalidCredential: "メールアドレスまたはパスワードが正しくありません", // Sai email hoặc mật khẩu
      tooManyRequests: "試行回数が多すぎます。しばらくしてから再度お試しください", // Thử quá nhiều lần
      network: "ネットワークに接続できません", // Không kết nối được mạng
      unknown: "ログインできませんでした。時間をおいて再度お試しください", // Không đăng nhập được
      emailRequired: "メールアドレスを入力してください", // Hãy nhập email
    },
  },

  settings: {
    back: "← ダッシュボードへ戻る", // Về dashboard
    title: "アラート閾値設定", // Cài đặt ngưỡng cảnh báo
    description: "いずれかの指標が「優先確認」の値を超えると優先確認、「要確認」の値を超えると要確認に分類されます。", // Chỉ số nào vượt ngưỡng thì xếp vào mức đó
    lastUpdated: (text: string) => `最終更新：${text}`, // Cập nhật lần cuối
    initial: "初期値", // Giá trị ban đầu
    admin: "管理者", // Quản trị viên
    metric: "指標", // Chỉ số
    direction: "方向", // Chiều
    directions: {
      high: "高いほど注意", // Càng cao càng xấu
      low: "低いほど注意", // Càng thấp càng xấu
      both: "上下とも注意", // Lệch hai phía đều xấu
    },
    upper: "上限", // Cận trên
    lower: "下限", // Cận dưới
    durationTitle: "時間の設定", // Cài đặt thời gian
    durations: {
      sustainSec: { label: "継続時間", note: "この時間以上続いた場合に区分を変更" }, // Thời gian duy trì mới đổi mức
      locationStaleMin: { label: "位置が古い", note: "更新時刻を表示" }, // Vị trí cũ
      locationUnknownMin: { label: "現在地不明", note: "位置の確認待ちに移動" }, // Không rõ vị trí
      signalLostCautionSec: { label: "データ途絶（要確認）", note: "センサーデータが届かない時間" }, // Mất dữ liệu → cần kiểm tra
      signalLostPrioritySec: { label: "データ途絶（優先確認）", note: "センサーデータが届かない時間" }, // Mất dữ liệu → ưu tiên
    },
    seconds: "秒", // giây
    minutes: "分", // phút
    save: "保存", // Lưu
    cancel: "キャンセル", // Hủy
    restore: "初期値に戻す", // Về giá trị ban đầu
    checkInput: "入力内容を確認してください", // Hãy kiểm tra nội dung nhập
    history: "変更履歴", // Lịch sử thay đổi
    saved: "閾値を保存しました", // Đã lưu ngưỡng
    errors: {
      range: (min: number, max: number) => `${min}〜${max} の範囲で入力してください`, // Nhập trong khoảng
      stricter: "優先確認は要確認より厳しい値にしてください", // Ưu tiên phải chặt hơn cần kiểm tra
      upperAboveLower: "上限は下限より大きい値にしてください", // Cận trên phải lớn hơn cận dưới
      positive: "0 より大きい値を入力してください", // Phải lớn hơn 0
      longerThanStale: "「位置が古い」より長い時間にしてください", // Phải dài hơn "vị trí cũ"
      longerThanCaution: "要確認より長い時間にしてください", // Phải dài hơn mức cần kiểm tra
    },
  },
};

export type Dictionary = typeof ja;
