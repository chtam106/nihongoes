import type { FlashcardCard, FlashcardStore } from '@/constants/flashcards/collections.ts';
import { newerCard, type ReviewCard, type ReviewStore } from '@/constants/flashcards/srs.ts';

/**
 * Ids used to be positions: a course word `{lesson}:{index}`, a grammar card
 * `grammar:{lesson}:{point}` (its first sentence) or `grammar:{lesson}:{point}:{sentence}`.
 */
const POSITION_CARD_ID = /^(?:\d+:\d+|grammar:\d+:\d+(?::\d+)?)$/;

export function isPositionCardId(id: string): boolean {
  return POSITION_CARD_ID.test(id);
}

/**
 * A course word or grammar card sentence whose text changed after it was published: old id to
 * new id, so its review schedule and collections follow it. Add a line whenever
 * a published word is respelled (かばん -> 鞄) or moves to another lesson.
 */
export const RENAMED_CARD_IDS: Readonly<Record<string, string>> = {
  'n5:8:良い': 'n5:8:いい',
  'n5:19:でも': 'n5:17:でも',
  'n5:23:動きます': 'n5:21:動きます',
  'n5:23:～屋': 'n5:10:～屋',
  'n5:25:足ります': 'n5:21:足ります',
  'grammar:n5:22:駅の前にある店で買いました。': 'grammar:n5:22:これは駅の前にある店で買いました。',
  'n4:33:もうだめです。走れません。': 'n4:33:だめです。もう走れません。',
  'grammar:n4:33:この漢字はどういう意味ですか。': 'grammar:n4:33:この漢字はどういう意味ですか？',
  'grammar:n4:33:田中さんに会議は3時からだと伝えていただけませんか。':
    'grammar:n4:33:田中さんに会議は3時からだと伝えていただけませんか？',
  'grammar:n4:32:何か楽しいことがありましたか。': 'grammar:n4:32:何か楽しいことがありましたか？',
  'grammar:n4:31:来年日本へ留学しようと思っています。':
    'grammar:n4:31:来年、日本へ留学しようと思っています。',
  'grammar:n4:31:今夜はお酒を飲まないつもりです。':
    'grammar:n4:31:今晩はお酒を飲まないつもりです。',
  'grammar:n4:31:来年車を買うつもりです。': 'grammar:n4:31:来年、車を買うつもりです。',
  'grammar:n4:31:来月結婚する予定です。': 'grammar:n4:31:来月、結婚する予定です。',
  'grammar:n4:30:子供はまだ寝ています。': 'grammar:n4:30:子どもはまだ寝ています。',
  'n4:30:それで私も揃えなきゃ。': 'n4:30:私も準備しておかないと。',
  'grammar:n4:30:休みの日は掃除とか洗濯とかします。':
    'grammar:n4:30:休みの日は掃除とか洗濯とかをします。',
  'grammar:n5:2:これはお酒です。': 'grammar:n5:2:このチョコレートはお土産です。',
  'n5:23:熱い': 'n5:8:熱い',
  'n5:23:気をつけます': 'n5:21:気をつけます',
  'grammar:n5:23:学生のとき、毎日図書館へ行きました。':
    'grammar:n5:23:学生のとき、毎日、図書館へ行きました。',
  'n5:3:じゃ。': 'n5:3:じゃ',
  'n5:17:どうしましたか。': 'n5:17:どうしましたか？',
  'grammar:n5:17:毎日薬を飲まなければなりません。':
    'grammar:n5:17:毎日、薬を飲まなければなりません。',
  'grammar:n5:17:あした来なければなりませんか。': 'grammar:n5:17:あした来なければなりませんか？',
  'grammar:n5:17:きょうはお酒を飲まない。': 'grammar:n5:17:今日はお酒を飲まない。',
  'n5:18:本当ですか。': 'n5:18:本当ですか？',
  'grammar:n5:18:毎晩日記を書く。': 'grammar:n5:18:毎晩、日記を書く。',
  'grammar:n5:18:ぜひ一度日本へ来てください。': 'grammar:n5:18:ぜひ日本へ来てください。',
  'grammar:n5:19:富士山に登ったことがありますか。':
    'grammar:n5:19:富士山に登ったことがありますか？',
  'grammar:n5:19:週末は掃除をしたり、洗濯をしたりします。':
    'grammar:n5:19:週末は掃除したり、洗濯したりします。',
  'grammar:n5:19:弟は来年医者になります。': 'grammar:n5:19:弟は来年、医者になります。',
  'grammar:n5:20:今何してる？': 'grammar:n5:20:今、何してる？',
  'grammar:n5:20:そこにはさみある？': 'grammar:n5:20:近くにコンビニある？',
  'n5:17:持っていきます': 'n5:17:持って行きます',
  'n5:25:いくら～でも': 'n5:25:いくら～ても',
  'grammar:n5:25:毎日運動することは大切です。': 'grammar:n5:25:毎日、練習することは大切です。',
  'grammar:n5:25:毎日練習することは大切です。': 'grammar:n5:25:毎日、練習することは大切です。',
  'grammar:n5:24:兄が私を動物園へ連れて行ってくれました。':
    'grammar:n5:24:兄が私をプールへ連れて行ってくれました。',
  'n5:22:おめでとうございます': 'n5:22:おめでとうございます。',
  'n5:24:弁当': 'n5:22:弁当',
  'n5:20:直します': 'n5:24:直します',
  'n5:24:意味': 'n5:25:意味',
  'n5:23:正月': 'n5:13:お正月',
  'n5:25:留学します': 'n5:21:留学します',
  'n5:25:事': 'n5:25:こと',
  'n5:25:頑張ります。': 'n5:25:頑張ります',
  'n5:22:押入れ': 'n5:22:押し入れ',
  'n5:22:お探しですか。': 'n5:22:お探しですか？',
  'grammar:n5:22:そろそろ帰りましょうか。': 'grammar:n5:22:そろそろ帰りましょうか？',
  'grammar:n5:22:10歳の娘がいます。': 'grammar:n5:22:10歳の子どもがいます。',
  'grammar:n5:21:体育館でコンサートがあります。': 'grammar:n5:21:大学でコンサートがあります。',
  'n5:21:～でも飲みませんか。': 'n5:21:～でも飲みませんか？',
  'grammar:n5:21:この町についてどう思いますか。': 'grammar:n5:21:この町についてどう思いますか？',
  'grammar:n5:21:わたしもそう思います。': 'grammar:n5:21:私もそう思います。',
  'grammar:n5:21:お茶でも飲みませんか。': 'grammar:n5:21:お茶でも飲みませんか？',
  'grammar:n5:2:あ、そうですか。わかりました。': 'grammar:n5:2:あ、そうですか。',
  'grammar:n5:4:私は毎晩本を読みます。': 'grammar:n5:4:私は毎晩勉強します。',
  'grammar:n5:4:この部屋は暑いですね。': 'grammar:n5:4:今日は休みですね。',
  'grammar:n5:5:友達と映画館へ行きました。': 'grammar:n5:5:友達とデパートへ行きました。',
  'grammar:n5:5:きょうは寒いですね。……そうですね。':
    'grammar:n5:5:あしたは休みですね。……そうですね。',
  'grammar:n5:6:週末テニスをします。': 'grammar:n5:6:日曜日テニスをします。',
  'grammar:n5:4:きのう勉強しましたか。': 'grammar:n5:4:きのう働きましたか。',
  'grammar:n5:4:いいえ、勉強しませんでした。': 'grammar:n5:4:いいえ、働きませんでした。',
  'grammar:n5:4:銀行は9時から3時までです。': 'grammar:n5:4:郵便局は9時から5時までです。',
  'grammar:n5:5:京都へ行きます。': 'grammar:n5:5:スーパーへ行きます。',
  'grammar:n5:5:あしたどこへ行きますか。': 'grammar:n5:5:日曜日どこへ行きますか？',
  'grammar:n5:5:電車で行きます。': 'grammar:n5:5:飛行機で行きます。',
  'grammar:n5:6:サッカーをします。': 'grammar:n5:6:ビデオを見ます。',
  'grammar:n5:6:いっしょに昼ごはんを食べませんか。': 'grammar:n5:6:いっしょにお茶を飲みませんか？',
  'grammar:n5:6:これはどこで買いましたか。': 'grammar:n5:6:このかばんをどこで買いましたか？',
  'grammar:n5:6:週末何をしますか。': 'grammar:n5:6:日曜日、何をしますか？',
  'grammar:n5:8:この部屋は広いですが、暗いです。':
    'grammar:n5:8:この部屋は小さいですが、きれいです。',
  'grammar:n5:7:もう昼ごはんを食べました。': 'grammar:n5:7:もう宿題をしました。',
  'grammar:n5:7:もう荷物を送りましたか。': 'grammar:n5:7:もう手紙を書きましたか？',
  'grammar:n5:7:はい、もう送りました。': 'grammar:n5:7:はい、もう書きました。',
  'grammar:n5:7:コーヒーはいかがですか。': 'grammar:n5:7:この時計、すてきですね。',
  'grammar:n5:8:きょうは寒くないです。': 'grammar:n5:8:今日は寒くないです。',
  'grammar:n5:8:富士山は高いです。': 'grammar:n5:8:このかばんは高いです。',
  'grammar:n5:8:新しい仕事はどうですか。': 'grammar:n5:8:新しいかばんはどうですか？',
  'grammar:n5:8:とても楽しいです。': 'grammar:n5:8:とても便利です。',
  'grammar:n5:9:私は車があります。': 'grammar:n5:9:私は日本語の辞書があります。',
  'grammar:n5:10:公園に子供がいます。': 'grammar:n5:10:公園に子どもがいます。',
  'grammar:n5:11:1週間に3回泳ぎます。': 'grammar:n5:11:1週間に2回スーパーへ行きます。',
  'grammar:n5:11:子供が何人いますか。': 'grammar:n5:11:お子さんが何人いますか？',
  'grammar:n5:11:休みは日曜日だけです。': 'grammar:n5:11:朝はコーヒーだけ飲みます。',
  'grammar:n5:12:旅行は楽しかったです。': 'grammar:n5:12:先週の旅行はとても楽しかったです。',
  'grammar:n5:11:りんごをいくつ買いましたか。': 'grammar:n5:11:卵をいくつ買いましたか？',
  'grammar:n5:11:切手を5枚ください。': 'grammar:n5:11:シャツを2枚買いました。',
  'grammar:n5:12:家族の中でだれがいちばん背が高いですか。':
    'grammar:n5:12:家族の中でだれがいちばん忙しいですか？',
  'grammar:n5:12:父がいちばん背が高いです。': 'grammar:n5:12:父がいちばん忙しいです。',
  'grammar:n5:12:きのうは雨でした。': 'grammar:n5:12:きのうは雪でした。',
  'grammar:n5:13:ご住所はどちらですか。': 'grammar:n5:13:ご家族は何人ですか？',
  'grammar:n5:15:ここでタバコを吸ってもいいですか。':
    'grammar:n5:15:ここでたばこを吸ってもいいですか？',
  'n5:15:ご家族はお元気ですか。': 'n5:15:ご家族はお元気ですか？',
  'grammar:n5:15:駅で電車に乗ります。': 'grammar:n5:15:この椅子に座ってください。',
  'grammar:n5:15:箱に本を入れます。': 'grammar:n5:15:ここに名前を書いてください。',
  'grammar:n5:15:ここでたばこを吸ってもいいですか。':
    'grammar:n5:15:ここでたばこを吸ってもいいですか？',
  'grammar:n4:26:かぜを引いたんです。': 'grammar:n4:26:熱があるんです。',
  'grammar:n4:26:魚はあまり食べないんです。': 'grammar:n4:26:魚はあまり好きじゃないんです。',
  'n4:28:自分': 'n4:27:自分',
  'n4:26:探します': 'n5:22:探します',
  'n4:27:家': 'n5:25:家',
  'n4:28:うーん': 'n5:22:うーん',
  'n4:29:スピーチ': 'n5:21:スピーチ',
  'n4:29:ポケット': 'n4:27:ポケット',
  'n4:30:お知らせ': 'n4:28:お知らせ',
  'n4:30:壁': 'n4:29:壁',
  'n4:31:自由に': 'n4:27:自由に',
  'n4:31:ずっと': 'n5:12:ずっと',
  'n4:33:同じ': 'n5:21:同じ',
  'n4:33:無料': 'n4:28:無料',
  'n4:33:地震': 'n4:29:地震',
  'n4:33:いくら': 'n5:25:いくら～ても',
  'n4:33:頑張れ。': 'n4:33:頑張れ！',
  'grammar:n4:33:頑張れ！': 'grammar:n4:33:もっと速く走れ！',
  'n4:29:お先にどうぞ': 'n4:29:お先にどうぞ。',
  'n4:29:よかった': 'n4:29:ああ、よかった。',
  'n4:29:覚えていません': 'n4:29:覚えていません。',
  'grammar:n4:29:それは困りましたね。': 'grammar:n4:29:それは大変ですね。',
  'grammar:n4:28:いいえ。運転するときは、電話をしません。':
    'grammar:n4:28:ガムをかみながら運転します。',
  'grammar:n4:28:たいてい本を読んでいます。': 'grammar:n4:28:休みの日はたいてい本を読んでいます。',
  'grammar:n4:28:毎晩日本語を勉強しています。': 'grammar:n4:28:毎晩、日本語を勉強しています。',
  'grammar:n4:28:運転しながら電話をしますか。': 'grammar:n4:28:運転しながら電話をしますか？',
  'grammar:n4:28:休みの日はたいてい何をしていますか。':
    'grammar:n4:28:休みの日はたいてい何をしていますか？',
  'grammar:n4:28:新しいアパートはどうですか。': 'grammar:n4:28:新しいアパートはどうですか？',
  'grammar:n4:28:電車が遅れました。それで会議に間に合いませんでした。':
    'grammar:n4:28:電車が遅れました。それで、会議に間に合いませんでした。',
  'n4:27:できます': 'n4:27:できます[道が～]',
  'grammar:n4:27:田中さんは漢字が書けます。': 'grammar:n4:27:トムさんは漢字が書けます。',
  'grammar:n4:27:泳げますか。': 'grammar:n4:27:泳げますか？',
  'n4:26:片づけます': 'n4:26:片づきます',
  'n4:26:どうしたんですか。': 'n4:26:どうしたんですか？',
  'n4:26:どうしたらいいですか。': 'n4:26:どうしたらいいですか？',
  'grammar:n4:26:どうしたんですか。': 'grammar:n4:26:どうしたんですか？',
  'grammar:n4:26:すてきな時計ですね。どこで買ったんですか。':
    'grammar:n4:26:すてきな時計ですね。どこで買ったんですか？',
  'grammar:n4:26:この漢字の読み方を教えていただけませんか。':
    'grammar:n4:26:この漢字の読み方を教えていただけませんか？',
  'grammar:n4:26:どこで切符を買ったらいいですか。':
    'grammar:n4:26:どこで切符を買ったらいいですか？',
  'grammar:n4:26:道に迷ったんですが、駅はどこですか。':
    'grammar:n4:26:切符の買い方がわからないんですが、教えてください。',
  'grammar:n4:28:この店は安いし、おいしいし、いつも込んでいます。':
    'grammar:n4:28:この店は安いし、おいしいし、よく来ます。',
  'grammar:n4:27:平仮名は読めますが、漢字は読めません。':
    'grammar:n4:27:ひらがなは読めますが、漢字は読めません。',
  'grammar:n5:4:今何時ですか。': 'grammar:n5:4:今何時ですか？',
  'grammar:n5:4:あした働きますか。': 'grammar:n5:4:あした働きますか？',
  'grammar:n5:4:きのう働きましたか。': 'grammar:n5:4:きのう働きましたか？',
  'n5:1:どうぞよろしくおねがいします。': 'n5:1:どうぞよろしくお願いします。',
  'n5:1:お名前は何ですか。': 'n5:1:お名前は何ですか？',
  'n5:1:どこからきましたか。': 'n5:1:どこから来ましたか？',
  'n5:1:アメリカからきました。': 'n5:1:アメリカから来ました。',
  'grammar:n5:1:マリアさんは学生ですか。': 'grammar:n5:1:マリアさんは学生ですか？',
  'grammar:n5:1:あの学生はだれですか。': 'grammar:n5:1:あの人はだれですか？',
  'grammar:n5:1:あの方はどなたですか。': 'grammar:n5:1:あの方はどなたですか？',
  'grammar:n5:1:田中さんは何歳ですか。': 'grammar:n5:1:田中さんは何歳ですか？',
  'grammar:n5:1:山田さんはおいくつですか。': 'grammar:n5:1:山田さんはおいくつですか？',
  'n5:16:お引き出しですか。': 'n5:16:お引き出しですか？',
  'grammar:n5:16:朝起きて、顔を洗って、コーヒーを飲みます。':
    'grammar:n5:16:朝、起きて、シャワーを浴びて、コーヒーを飲みます。',
  'grammar:n5:16:空港までどうやって行きますか。': 'grammar:n5:16:空港までどうやって行きますか？',
  'grammar:n5:16:どの人が田中さんですか。': 'grammar:n5:16:どの人が田中さんですか？',
  'grammar:n5:16:ミラーさんの傘はどれですか。': 'grammar:n5:16:ミラーさんの傘はどれですか？',
  'grammar:n5:16:ミラーさんはアメリカ人で、エンジニアです。':
    'grammar:n5:16:ミラーさんはアメリカ人で、会社員です。',
  'grammar:n5:16:ミラーさんはアメリカ人で、銀行員です。':
    'grammar:n5:16:ミラーさんはアメリカ人で、会社員です。',
  'grammar:n5:1:田中さんは先生です。': 'grammar:n5:1:山田さんは先生です。',
  'grammar:n5:1:ミラーさんはさくら銀行の社員です。':
    'grammar:n5:1:アレックスさんはさくら商事の社員です。',
  'n5:16:どの～': 'n5:2:どの',
  'n5:16:どれ': 'n5:2:どれ',
  'n5:2:これは何ですか。': 'n5:2:これは何ですか？',
  'n5:2:こちらこそどうぞよろしくおねがいします。': 'n5:2:こちらこそ、どうぞよろしくお願いします。',
  'grammar:n5:2:これは何ですか。': 'grammar:n5:2:あれは何ですか？',
  'grammar:n5:2:これはあなたの鍵ですか。': 'grammar:n5:2:これはあなたの鍵ですか？',
  'grammar:n5:2:これはあなたの鍵ですか？': 'grammar:n5:2:これはリンさんの鍵ですか？',
  'grammar:n5:2:それはボールペンですか、シャープペンシルですか。':
    'grammar:n5:2:それはボールペンですか、シャープペンシルですか？',
  'n5:3:これはいくらですか。': 'n5:3:これはいくらですか？',
  'n5:3:ちょっとみせてください。': 'n5:3:ちょっと見せてください。',
  'n5:3:おねがいします。': 'n5:3:お願いします。',
  'grammar:n5:3:フランスのワインです。': 'grammar:n5:3:アメリカのワインです。',
  'grammar:n5:3:会議室はどこですか。': 'grammar:n5:3:会議室はどこですか？',
  'grammar:n5:3:エレベーターはどちらですか。': 'grammar:n5:3:エレベーターはどちらですか？',
  'grammar:n5:3:それはどこのワインですか。': 'grammar:n5:3:それはどこのワインですか？',
  'grammar:n5:3:お名前は何ですか。': 'grammar:n5:3:お名前は何ですか？',
  'grammar:n5:5:日曜日どこへ行きますか。': 'grammar:n5:5:日曜日どこへ行きますか？',
  'grammar:n5:5:東京へ何で行きますか。': 'grammar:n5:5:東京へ何で行きますか？',
  'grammar:n5:5:だれと行きますか。': 'grammar:n5:5:だれと行きますか？',
  'grammar:n5:5:いつ国へ帰りますか。': 'grammar:n5:5:いつ国へ帰りますか？',
  'grammar:n5:5:誕生日はいつですか。': 'grammar:n5:5:誕生日はいつですか？',
  'n5:6:何ですか。': 'n5:6:何ですか？',
  'grammar:n5:6:日曜日何をしますか。': 'grammar:n5:6:日曜日、何をしますか？',
  'grammar:n5:6:何を飲みますか。': 'grammar:n5:6:何を飲みますか？',
  'grammar:n5:6:このかばんをどこで買いましたか。': 'grammar:n5:6:このかばんをどこで買いましたか？',
  'grammar:n5:6:いっしょにお茶を飲みませんか。': 'grammar:n5:6:いっしょにお茶を飲みませんか？',
  'grammar:n5:6:すみません、きょうはちょっと……。': 'grammar:n5:6:すみません、今日はちょっと……。',
  'n5:7:いかがですか。': 'n5:7:いかがですか？',
  'grammar:n5:7:これは何で食べますか。': 'grammar:n5:7:これは何で食べますか？',
  'grammar:n5:7:「さようなら」は英語で何ですか。': 'grammar:n5:7:「さようなら」は英語で何ですか？',
  'grammar:n5:7:もう手紙を書きましたか。': 'grammar:n5:7:もう手紙を書きましたか？',
  'n5:8:お元気ですか。': 'n5:8:お元気ですか？',
  'n5:8:もう一杯いかがですか。': 'n5:8:もう一杯いかがですか？',
  'grammar:n5:8:その映画はおもしろいですか。': 'grammar:n5:8:その映画はおもしろいですか？',
  'grammar:n5:8:新しいかばんはどうですか。': 'grammar:n5:8:新しいかばんはどうですか？',
  'grammar:n5:8:東京はどんな町ですか。': 'grammar:n5:8:東京はどんな町ですか？',
  'n5:9:いっしょにいかがですか。': 'n5:9:いっしょにいかがですか？',
  'n5:9:早く': 'n5:9:早く／速く',
  'n5:9:だめですか。': 'n5:9:だめですか？',
  'grammar:n5:9:どんな音楽が好きですか。': 'grammar:n5:9:どんな音楽が好きですか？',
  'grammar:n5:9:どうしてきのう来ませんでしたか。':
    'grammar:n5:9:どうして、きのう来ませんでしたか？',
  'grammar:n5:10:箱の中に何がありますか。': 'grammar:n5:10:箱の中に何がありますか？',
  'grammar:n5:10:教室にだれがいますか。': 'grammar:n5:10:教室にだれがいますか？',
  'grammar:n5:10:田中さんはどこにいますか。': 'grammar:n5:10:田中さんはどこにいますか？',
  'n5:11:お出かけですか。': 'n5:11:お出かけですか？',
  'grammar:n5:11:子どもが何人いますか。': 'grammar:n5:11:お子さんが何人いますか？',
  'grammar:n5:11:卵をいくつ買いましたか。': 'grammar:n5:11:卵をいくつ買いましたか？',
  'grammar:n5:11:東京から大阪まで新幹線でどのくらいかかりますか。':
    'grammar:n5:11:東京から大阪まで新幹線でどのくらいかかりますか？',
  'n5:3:うち': 'n5:3:家',
  'grammar:n5:11:うちから駅まで10分ぐらいかかります。':
    'grammar:n5:11:家から駅まで10分ぐらいかかります。',
  'grammar:n5:16:8時にうちを出ます。': 'grammar:n5:16:8時に家を出ます。',
  'grammar:n5:11:二人います。': 'grammar:n5:11:2人います。',
  'n5:12:速い、早い': 'n5:12:速い／早い',
  'n5:19:登ります': 'n5:19:登ります／上ります',
  'n5:20:電話します': 'n5:16:電話します',
  'n5:12:暖かい、温かい': 'n5:12:暖かい／温かい',
  'grammar:n5:12:コーヒーと紅茶とどちらが好きですか。':
    'grammar:n5:12:コーヒーと紅茶とどちらが好きですか？',
  'grammar:n5:12:家族の中でだれがいちばん忙しいですか。':
    'grammar:n5:12:家族の中でだれがいちばん忙しいですか？',
  'grammar:n5:13:きょうはどこへも行きたくないです。':
    'grammar:n5:13:今日はどこへも行きたくないです。',
  'grammar:n5:13:日曜日どこか行きましたか。': 'grammar:n5:13:日曜日どこか行きましたか？',
  'grammar:n5:13:ご家族は何人ですか。': 'grammar:n5:13:ご家族は何人ですか？',
  'grammar:n5:14:窓を開けましょうか。': 'grammar:n5:14:窓を開けましょうか？',
  'n5:14:付けます': 'n5:14:つけます',
  'grammar:n5:14:子供たちは公園で遊んでいます。': 'grammar:n5:14:子どもたちは公園で遊んでいます。',
  'grammar:n5:14:すみませんが、ペンを貸してください。':
    'grammar:n5:14:すみませんが、ボールペンを貸してください。'
};

/** True for a stored id the site no longer uses (it moves to its new id, or is dropped). */
export function isOldCardId(id: string): boolean {
  return isPositionCardId(id) || Object.hasOwn(RENAMED_CARD_IDS, id);
}

/** Follows the renames to the id a course word has today. */
export function renamedCardId(id: string): string {
  let current = id;

  for (let next = RENAMED_CARD_IDS[current]; next; next = RENAMED_CARD_IDS[current]) {
    current = next;
  }

  return current;
}

/** The new id of an old one, or null when it never named a word. */
export type NewCardId = (oldId: string) => string | null;

export function hasOldReviewIds(store: ReviewStore): boolean {
  return Object.keys(store.cards).some(isOldCardId);
}

export function hasOldCollectionIds(store: FlashcardStore): boolean {
  return store.overrides.some(({ cards }) => cards.some(({ id }) => isOldCardId(id)));
}

/** Moves each schedule to its card's new id; two that meet keep the one reviewed last. */
export function moveReviewIds(store: ReviewStore, newCardId: NewCardId): ReviewStore {
  if (!hasOldReviewIds(store)) {
    return store;
  }

  const cards: Record<string, ReviewCard> = {};

  for (const [oldId, card] of Object.entries(store.cards)) {
    const id = isOldCardId(oldId) ? newCardId(oldId) : oldId;

    if (id) {
      const other = cards[id];
      cards[id] = other ? newerCard(other, card) : card;
    }
  }

  return {
    ...store,
    cards
  };
}

/** Gives the cards of every saved collection their new ids, in the same order. */
export function moveCollectionIds(store: FlashcardStore, newCardId: NewCardId): FlashcardStore {
  if (!hasOldCollectionIds(store)) {
    return store;
  }

  return {
    ...store,
    overrides: store.overrides.map((collection) => {
      const cards = new Map<string, FlashcardCard>();

      for (const card of collection.cards) {
        const id = isOldCardId(card.id) ? newCardId(card.id) : card.id;

        if (id && !cards.has(id)) {
          cards.set(id, {
            ...card,
            id
          });
        }
      }

      return {
        ...collection,
        cards: [...cards.values()]
      };
    })
  };
}
