// ============================================================
// C# 勉強用ツール — 問題データ
// ------------------------------------------------------------
// 問題の追加・修正はこのファイルだけを編集すればOKです。
// 画面の見た目や動作は app.js / style.css が担当します。
//
// 【大事なルール】
// 既存の問題の id（例: "d-basics-1"）は変更しないでください。
// 学習者の進捗は id で保存されているため、id を変えると
// その問題のクリア記録が消えたように見えます。
// 新しい問題には、これまで使われていない新しい id を付けてください。
// ============================================================

const CATEGORIES = [
  { id: "basics", name: "変数と型", symbol: "var", description: "値を入れる箱と、その種類" },
  { id: "condition", name: "条件分岐", symbol: "if", description: "状況によって処理を変える" },
  { id: "loop", name: "繰り返し", symbol: "for", description: "同じ処理を何度も実行する" },
  { id: "method", name: "メソッド", symbol: "void", description: "処理に名前をつけて再利用する" },
  { id: "collection", name: "配列とList", symbol: "[]", description: "たくさんの値をまとめて扱う" },
  { id: "class", name: "クラス", symbol: "class", description: "データと振る舞いをひとまとめに" },
];

const DRILLS = [
  // ---- 変数と型 ----
  {
    id: "d-basics-1", categoryId: "basics", title: "文字列の変数", type: "fill",
    prompt: "名前を入れる変数を宣言します。空欄に入る型は？",
    code: '____ name = "春";\nConsole.WriteLine(name);',
    answers: ["string"], answerLabel: "string",
    hint: "文字列（テキスト）の型名です。小文字で書きます。",
    explanation: "文字列は string 型です。\"春\" のようにダブルクォートで囲んだ値が入ります。",
  },
  {
    id: "d-basics-2", categoryId: "basics", title: "var の型推論", type: "choice",
    prompt: "var で宣言した count の型はどれでしょう？",
    code: "var count = 3;",
    choices: ["string", "int", "bool", "double"], answerIndex: 1, answerLabel: "int",
    hint: "右辺の 3 は小数点のない数です。",
    explanation: "var は右辺から型を推論します。3 は整数なので count は int 型になります。",
  },
  {
    id: "d-basics-3", categoryId: "basics", title: "足し算の出力", type: "output",
    prompt: "実行すると何が表示されますか？",
    code: "int a = 3;\nint b = 4;\nConsole.WriteLine(a + b);",
    choices: ["34", "7", "12", "a + b"], answerIndex: 1, answerLabel: "7",
    hint: "int 同士の + は数値の足し算です。",
    explanation: "3 + 4 = 7 が表示されます。文字列同士の + は連結になりますが、数値同士は計算です。",
  },
  {
    id: "d-basics-4", categoryId: "basics", title: "文字列補間", type: "fill",
    prompt: "変数 price の値を文字列の中に埋め込みます。空欄に入るのは？",
    code: 'double price = 9.8;\nConsole.WriteLine($"価格は{____}円です");',
    answers: ["price"], answerLabel: "price",
    hint: "$\"...\" の中の { } に変数名を書きます。",
    explanation: "$ を付けた文字列では {変数名} の部分が値に置き換わります。これを文字列補間と呼びます。",
  },
  {
    id: "d-basics-5", categoryId: "basics", title: "bool 型", type: "choice",
    prompt: "bool 型の変数に入る値はどれでしょう？",
    code: "bool isOpen = true;",
    choices: ["true か false", "0〜255 の整数", "1文字だけ", "日付と時刻"], answerIndex: 0,
    answerLabel: "true か false",
    hint: "isOpen（開いているか）のような「はい／いいえ」を表します。",
    explanation: "bool は true（真）か false（偽）のどちらかだけを取る型で、条件判定の基本になります。",
  },
  {
    id: "d-basics-6", categoryId: "basics", title: "文字列の連結", type: "output",
    prompt: "実行すると何が表示されますか？",
    code: 'string lang = "C#";\nConsole.WriteLine(lang + "入門");',
    choices: ["lang入門", "C# 入門", "C#入門", "エラーになる"], answerIndex: 2, answerLabel: "C#入門",
    hint: "文字列同士の + はくっつける操作です。空白は自動で入りません。",
    explanation: "\"C#\" と \"入門\" がそのまま連結されて「C#入門」と表示されます。",
  },

  // ---- 条件分岐 ----
  {
    id: "d-cond-1", categoryId: "condition", title: "80点以上", type: "fill",
    prompt: "score が 80 以上のとき合格と表示します。空欄に入る比較演算子は？",
    code: 'if (score ____ 80)\n{\n    Console.WriteLine("合格");\n}',
    answers: [">="], answerLabel: ">=",
    hint: "「以上」は 80 ちょうども含みます。",
    explanation: ">= は「左が右以上」という意味です。> だけだと 80 ちょうどが不合格になってしまいます。",
  },
  {
    id: "d-cond-2", categoryId: "condition", title: "if / else の流れ", type: "output",
    prompt: "実行すると何が表示されますか？",
    code: 'int temp = 18;\nif (temp >= 25)\n{\n    Console.WriteLine("暑い");\n}\nelse\n{\n    Console.WriteLine("涼しい");\n}',
    choices: ["暑い", "涼しい", "両方表示される", "何も表示されない"], answerIndex: 1, answerLabel: "涼しい",
    hint: "18 >= 25 は成り立ちますか？",
    explanation: "条件が false のときは else のブロックが実行され、「涼しい」と表示されます。",
  },
  {
    id: "d-cond-3", categoryId: "condition", title: "&& の意味", type: "choice",
    prompt: "条件式 A && B が true になるのはどんなときでしょう？",
    code: "if (age >= 18 && hasLicense)",
    choices: ["A と B のどちらか一方が true", "A と B の両方が true", "A が false のとき", "常に true"],
    answerIndex: 1, answerLabel: "A と B の両方が true",
    hint: "&& は「かつ」と読みます。",
    explanation: "&&（AND）は両方の条件が成り立つときだけ true です。どちらか一方でよいときは ||（OR）を使います。",
  },
  {
    id: "d-cond-4", categoryId: "condition", title: "else if で段階分け", type: "fill",
    prompt: "80点以上は「優」、60点以上は「良」と段階分けします。空欄に入るのは？",
    code: 'if (score >= 80)\n{\n    Console.WriteLine("優");\n}\n____ (score >= 60)\n{\n    Console.WriteLine("良");\n}',
    answers: ["else if"], answerLabel: "else if",
    hint: "「そうでなく、もし〜なら」という2語です。",
    explanation: "else if で条件を連ねると、上から順に判定されて最初に成り立ったブロックだけが実行されます。",
  },
  {
    id: "d-cond-5", categoryId: "condition", title: "switch の出力", type: "output",
    prompt: "実行すると何が表示されますか？",
    code: 'int day = 2;\nswitch (day)\n{\n    case 1:\n        Console.WriteLine("月曜");\n        break;\n    case 2:\n        Console.WriteLine("火曜");\n        break;\n    default:\n        Console.WriteLine("その他");\n        break;\n}',
    choices: ["月曜", "火曜", "その他", "火曜とその他"], answerIndex: 1, answerLabel: "火曜",
    hint: "day の値と一致する case を探しましょう。",
    explanation: "day は 2 なので case 2 が実行され、break で switch を抜けます。",
  },
  {
    id: "d-cond-6", categoryId: "condition", title: "= と == の違い", type: "choice",
    prompt: "x が 5 と等しいか調べる正しい書き方はどれでしょう？",
    choices: ["if (x = 5)", "if (x == 5)", "if (x === 5)", "if (x equals 5)"], answerIndex: 1,
    answerLabel: "if (x == 5)",
    hint: "= は「代入」、比べるときは記号が1つ増えます。",
    explanation: "== が等しいかどうかの比較、= は値の代入です。C# では if (x = 5) はコンパイルエラーになります。",
  },

  // ---- 繰り返し ----
  {
    id: "d-loop-1", categoryId: "loop", title: "for の更新式", type: "fill",
    prompt: "i を 1 ずつ増やしながら 5 回繰り返します。空欄に入るのは？",
    code: "for (int i = 0; i < 5; i____)\n{\n    Console.WriteLine(i);\n}",
    answers: ["++"], answerLabel: "++",
    hint: "「1増やす」を表す2文字の演算子です。",
    explanation: "i++ は i = i + 1 と同じ意味です。0,1,2,3,4 の順に表示されます。",
  },
  {
    id: "d-loop-2", categoryId: "loop", title: "合計を数える", type: "output",
    prompt: "実行すると何が表示されますか？",
    code: "int sum = 0;\nfor (int i = 1; i <= 3; i++)\n{\n    sum += i;\n}\nConsole.WriteLine(sum);",
    choices: ["3", "6", "9", "0"], answerIndex: 1, answerLabel: "6",
    hint: "sum に 1、2、3 が順に足されます。",
    explanation: "sum = 0 + 1 + 2 + 3 = 6 です。+= は「今の値に足して代入」の省略形です。",
  },
  {
    id: "d-loop-3", categoryId: "loop", title: "while の条件", type: "choice",
    prompt: "while ループが繰り返しを続けるのはどんなときでしょう？",
    code: "while (count < 10)\n{\n    count++;\n}",
    choices: ["条件が true の間", "条件が false の間", "ちょうど10回だけ", "最初の1回だけ"],
    answerIndex: 0, answerLabel: "条件が true の間",
    hint: "条件は繰り返しのたびに再チェックされます。",
    explanation: "while は条件が true の間くり返します。条件を変える処理を忘れると無限ループになるので注意です。",
  },
  {
    id: "d-loop-4", categoryId: "loop", title: "foreach の書き方", type: "fill",
    prompt: "items の要素を1つずつ取り出して表示します。空欄に入るキーワードは？",
    code: "foreach (var item ____ items)\n{\n    Console.WriteLine(item);\n}",
    answers: ["in"], answerLabel: "in",
    hint: "「〜の中の」という意味の英単語です。",
    explanation: "foreach (var item in items) で、コレクションの要素を順に item へ入れて繰り返します。",
  },
  {
    id: "d-loop-5", categoryId: "loop", title: "break で抜ける", type: "output",
    prompt: "実行すると何が表示されますか？",
    code: "for (int i = 0; i < 10; i++)\n{\n    if (i == 3)\n    {\n        break;\n    }\n    Console.WriteLine(i);\n}",
    choices: ["0 1 2 3（改行区切り）", "0 1 2（改行区切り）", "3 だけ", "0〜9 すべて"],
    answerIndex: 1, answerLabel: "0 1 2（改行区切り）",
    hint: "i が 3 になった瞬間に何が起きますか？",
    explanation: "i == 3 で break が実行され、3 を表示する前にループを抜けます。表示は 0, 1, 2 です。",
  },
  {
    id: "d-loop-6", categoryId: "loop", title: "continue の役割", type: "choice",
    prompt: "ループの中で continue を実行するとどうなりますか？",
    choices: [
      "ループ全体が終了する",
      "その回だけ残りを飛ばして次の回へ進む",
      "プログラムが終了する",
      "最初からやり直す",
    ],
    answerIndex: 1, answerLabel: "その回だけ残りを飛ばして次の回へ進む",
    hint: "break との違いを思い出しましょう。",
    explanation: "continue は今の回の残りをスキップします。偶数だけ処理したいときなどに便利です。",
  },

  // ---- メソッド ----
  {
    id: "d-method-1", categoryId: "method", title: "戻り値なしのメソッド", type: "fill",
    prompt: "あいさつを表示するだけのメソッドです。戻り値の型に入るのは？",
    code: 'static ____ Greet()\n{\n    Console.WriteLine("こんにちは");\n}',
    answers: ["void"], answerLabel: "void",
    hint: "「何も返さない」という意味のキーワードです。",
    explanation: "値を返さないメソッドの戻り値型は void と書きます。",
  },
  {
    id: "d-method-2", categoryId: "method", title: "return の値", type: "output",
    prompt: "実行すると何が表示されますか？",
    code: "static int Add(int a, int b)\n{\n    return a + b;\n}\n\nint result = Add(3, 4);\nConsole.WriteLine(result);",
    choices: ["34", "7", "0", "エラーになる"], answerIndex: 1, answerLabel: "7",
    hint: "Add(3, 4) は a=3, b=4 で実行されます。",
    explanation: "return a + b で 7 が呼び出し元へ返り、result に入って表示されます。",
  },
  {
    id: "d-method-3", categoryId: "method", title: "値を返すキーワード", type: "fill",
    prompt: "2倍した値を呼び出し元へ返します。空欄に入るキーワードは？",
    code: "static int Double(int n)\n{\n    ____ n * 2;\n}",
    answers: ["return"], answerLabel: "return",
    hint: "英語で「返す」という単語です。",
    explanation: "return のあとに書いた値がメソッドの結果になります。return 以降の処理は実行されません。",
  },
  {
    id: "d-method-4", categoryId: "method", title: "引数とは", type: "choice",
    prompt: "メソッドの引数（パラメータ）の役割はどれでしょう？",
    choices: [
      "メソッドの名前を決める",
      "呼び出し元から値を受け取る",
      "プログラムの開始位置を示す",
      "変数をすべて消去する",
    ],
    answerIndex: 1, answerLabel: "呼び出し元から値を受け取る",
    hint: "Add(3, 4) の 3 と 4 がどこへ行くか考えましょう。",
    explanation: "引数は呼び出し時に渡された値を受け取る受け口です。同じメソッドを違う値で使い回せます。",
  },
  {
    id: "d-method-5", categoryId: "method", title: "既定値つき引数", type: "output",
    prompt: "実行すると何が表示されますか？",
    code: 'static void Greet(string name = "ゲスト")\n{\n    Console.WriteLine($"こんにちは、{name}さん");\n}\n\nGreet();',
    choices: ["こんにちは、さん", "こんにちは、ゲストさん", "エラーになる", "何も表示されない"],
    answerIndex: 1, answerLabel: "こんにちは、ゲストさん",
    hint: "引数を省略したとき、= の右側の値が使われます。",
    explanation: "name には既定値 \"ゲスト\" があるので、引数なしでも呼べます。Greet(\"春\") なら「春さん」になります。",
  },
  {
    id: "d-method-6", categoryId: "method", title: "メソッドを呼ぶ", type: "fill",
    prompt: "定義済みの Add メソッドを使って 3 + 4 を計算します。空欄に入るのは？",
    code: "int result = ____(3, 4);",
    answers: ["Add"], answerLabel: "Add",
    hint: "メソッド名を書いて ( ) に引数を渡します。",
    explanation: "メソッド呼び出しは「名前(引数)」の形です。戻り値がある場合は変数に受け取れます。",
  },

  // ---- 配列とList ----
  {
    id: "d-coll-1", categoryId: "collection", title: "最初の要素", type: "fill",
    prompt: "配列の最初の要素（10）を表示します。空欄に入る添字は？",
    code: "int[] nums = { 10, 20, 30 };\nConsole.WriteLine(nums[____]);",
    answers: ["0"], answerLabel: "0",
    hint: "C# の添字は 1 ではなく…？",
    explanation: "配列の添字は 0 から始まります。nums[0]=10、nums[1]=20、nums[2]=30 です。",
  },
  {
    id: "d-coll-2", categoryId: "collection", title: "配列の長さ", type: "output",
    prompt: "実行すると何が表示されますか？",
    code: 'string[] fruits = { "りんご", "みかん", "ぶどう" };\nConsole.WriteLine(fruits.Length);',
    choices: ["2", "3", "りんご", "エラーになる"], answerIndex: 1, answerLabel: "3",
    hint: "Length は要素の個数です。",
    explanation: "要素は3個なので Length は 3 です。最後の添字は Length - 1 = 2 になります。",
  },
  {
    id: "d-coll-3", categoryId: "collection", title: "List に追加", type: "choice",
    prompt: "List<string> に要素を追加するメソッドはどれでしょう？",
    code: "var tasks = new List<string>();",
    choices: ["tasks.Push(\"掃除\")", "tasks.Add(\"掃除\")", "tasks.InsertEnd(\"掃除\")", "tasks += \"掃除\""],
    answerIndex: 1, answerLabel: "tasks.Add(\"掃除\")",
    hint: "英語で「加える」という単語です。",
    explanation: "List は Add で末尾に追加でき、個数が自動で増えます。配列との大きな違いです。",
  },
  {
    id: "d-coll-4", categoryId: "collection", title: "Add を書く", type: "fill",
    prompt: "買い物リストに「牛乳」を追加します。空欄に入るメソッド名は？",
    code: 'var shopping = new List<string>();\nshopping.____("牛乳");',
    answers: ["Add"], answerLabel: "Add",
    hint: "大文字で始まる3文字です。",
    explanation: "shopping.Add(\"牛乳\") で要素が追加され、shopping.Count が 1 になります。",
  },
  {
    id: "d-coll-5", categoryId: "collection", title: "foreach で合計", type: "output",
    prompt: "実行すると何が表示されますか？",
    code: "var scores = new List<int> { 80, 90, 70 };\nint total = 0;\nforeach (var s in scores)\n{\n    total += s;\n}\nConsole.WriteLine(total);",
    choices: ["240", "80", "3", "平均の 80"], answerIndex: 0, answerLabel: "240",
    hint: "80 + 90 + 70 を計算しましょう。",
    explanation: "foreach で全要素を total に足し込む定番パターンです。合計は 240 になります。",
  },
  {
    id: "d-coll-6", categoryId: "collection", title: "Dictionary のキー", type: "choice",
    prompt: "Dictionary<string, int> ages で、\"春\" の年齢を取り出す書き方は？",
    code: 'var ages = new Dictionary<string, int>\n{\n    { "春", 20 },\n    { "夏", 22 },\n};',
    choices: ["ages[0]", "ages[\"春\"]", "ages.春", "ages.Get(20)"], answerIndex: 1,
    answerLabel: "ages[\"春\"]",
    hint: "Dictionary は添字の代わりに「キー」で引く辞書です。",
    explanation: "Dictionary はキーと値のペアを保持します。ages[\"春\"] で 20 が取り出せます。",
  },

  // ---- クラス ----
  {
    id: "d-class-1", categoryId: "class", title: "インスタンスを作る", type: "fill",
    prompt: "Cat クラスのオブジェクトを作ります。空欄に入るキーワードは？",
    code: "var cat = ____ Cat();",
    answers: ["new"], answerLabel: "new",
    hint: "「新しい」という意味の英単語です。",
    explanation: "new Cat() で Cat のインスタンス（実体）が作られ、cat 変数に入ります。",
  },
  {
    id: "d-class-2", categoryId: "class", title: "プロパティの出力", type: "output",
    prompt: "実行すると何が表示されますか？",
    code: 'class Cat\n{\n    public string Name { get; set; } = "";\n}\n\nvar cat = new Cat();\ncat.Name = "ミケ";\nConsole.WriteLine(cat.Name);',
    choices: ["Name", "ミケ", "空文字", "エラーになる"], answerIndex: 1, answerLabel: "ミケ",
    hint: "cat.Name に代入した値がそのまま読み出せます。",
    explanation: "{ get; set; } のプロパティは、代入した値を保持して読み出せる「賢い変数」です。",
  },
  {
    id: "d-class-3", categoryId: "class", title: "コンストラクタの役割", type: "choice",
    prompt: "コンストラクタはどんなときに実行されますか？",
    code: "class Cat\n{\n    public Cat(string name)\n    {\n        Name = name;\n    }\n    public string Name { get; set; }\n}",
    choices: [
      "プログラム終了時",
      "new でインスタンスを作ったとき",
      "メソッドを呼ぶたび",
      "自動では実行されない",
    ],
    answerIndex: 1, answerLabel: "new でインスタンスを作ったとき",
    hint: "クラス名と同じ名前のメソッドです。",
    explanation: "コンストラクタは new の瞬間に実行され、初期値の設定に使います。new Cat(\"ミケ\") のように書けます。",
  },
  {
    id: "d-class-4", categoryId: "class", title: "プロパティの型", type: "fill",
    prompt: "名前を保持するプロパティを宣言します。空欄に入る型は？",
    code: 'class Student\n{\n    public ____ Name { get; set; } = "";\n    public int Score { get; set; }\n}',
    answers: ["string"], answerLabel: "string",
    hint: "名前はテキストです。",
    explanation: "プロパティも変数と同じく型が必要です。名前は string、点数は int が自然です。",
  },
  {
    id: "d-class-5", categoryId: "class", title: "クラスのメソッド", type: "output",
    prompt: "実行すると何が表示されますか？",
    code: 'class Dog\n{\n    public string Name { get; set; } = "";\n    public void Bark()\n    {\n        Console.WriteLine($"{Name}: ワン！");\n    }\n}\n\nvar dog = new Dog();\ndog.Name = "ポチ";\ndog.Bark();',
    choices: ["ワン！", "ポチ: ワン！", "Name: ワン！", "エラーになる"], answerIndex: 1,
    answerLabel: "ポチ: ワン！",
    hint: "Bark の中では、そのオブジェクト自身の Name が使えます。",
    explanation: "メソッドは自分のオブジェクトのプロパティを直接参照できます。データと振る舞いが結びつくのがクラスの強みです。",
  },
  {
    id: "d-class-6", categoryId: "class", title: "private の意味", type: "choice",
    prompt: "フィールドに private を付けるとどうなりますか？",
    code: "class BankAccount\n{\n    private int balance;\n}",
    choices: [
      "どこからでも自由に書き換えられる",
      "クラスの中からだけアクセスできる",
      "値が自動で暗号化される",
      "プログラム全体で共有される",
    ],
    answerIndex: 1, answerLabel: "クラスの中からだけアクセスできる",
    hint: "残高を外から勝手に書き換えられないようにするための仕組みです。",
    explanation: "private にすると外部から直接触れなくなり、メソッド経由で安全に操作できます（カプセル化）。",
  },
];

const PROJECTS = [
  {
    id: "p-guess",
    title: "数当てゲーム",
    tagline: "1〜100の数字を当てるコンソールゲーム",
    description:
      "コンピュータが決めた数字を、ヒントをもらいながら当てる定番ゲーム。ランダム生成・入力の受け取り・ループ・条件分岐を組み合わせます。",
    level: "入門",
    minutes: 15,
    skills: ["Random", "while", "if / else", "int.TryParse"],
    steps: [
      {
        id: "p-guess-1", title: "答えの数字を決める", type: "fill",
        learn: "Random クラスで乱数を作ります。Next(最小値, 最大値) は最大値を含まないので、1〜100 を作るには少し工夫が要ります。",
        prompt: "1〜100 のランダムな整数を作ります。空欄に入る数は？",
        code: "var random = new Random();\nint answer = random.Next(1, ____);",
        answers: ["101"], answerLabel: "101",
        hint: "Next(1, 100) だと最大は 99 になってしまいます。",
        explanation: "Next の第2引数は「含まれない上限」です。100 を含めるには 101 と書きます。",
        codePiece: "var random = new Random();\nint answer = random.Next(1, 101);\nint tries = 0;",
      },
      {
        id: "p-guess-2", title: "予想を入力してもらう", type: "choice",
        learn: "Console.ReadLine() で1行入力を受け取れます。ただし戻ってくるのは文字列なので、数字に変換する必要があります。変換に失敗しても落ちない方法を選びましょう。",
        prompt: "入力が数字でないときもエラーで落ちない変換方法はどれでしょう？",
        code: 'string input = Console.ReadLine() ?? "";',
        choices: [
          "int guess = int.Parse(input);",
          "int.TryParse(input, out int guess)",
          "int guess = (int)input;",
          "int guess = input.ToInt();",
        ],
        answerIndex: 1, answerLabel: "int.TryParse(input, out int guess)",
        hint: "Try が付くメソッドは「失敗しても例外を出さない」のが特徴です。",
        explanation: "int.TryParse は変換できれば true を返し、out の変数に結果が入ります。Parse は失敗すると例外で落ちます。",
        codePiece:
          'Console.Write("予想を入力: ");\nstring input = Console.ReadLine() ?? "";\nif (!int.TryParse(input, out int guess))\n{\n    Console.WriteLine("数字を入力してください");\n    continue;\n}',
      },
      {
        id: "p-guess-3", title: "当たるまで繰り返す", type: "fill",
        learn: "何回で当たるか分からないので、条件を常に true にしたループの中で、正解したときに break で抜ける形にします。",
        prompt: "無限ループを作ります。空欄に入るのは？",
        code: "while (____)\n{\n    // 予想を受け付ける\n    // 正解したら break;\n}",
        answers: ["true"], answerLabel: "true",
        hint: "bool 型の「真」を表す値です。",
        explanation: "while (true) は break するまで回り続けます。回数が決まっていない繰り返しの定番です。",
        codePiece: "while (true)\n{\n    tries++;",
      },
      {
        id: "p-guess-4", title: "大きい・小さいのヒント", type: "fill",
        learn: "予想と答えを比べてヒントを出します。「予想が答えより小さい」ときに「もっと大きい」と伝えます。",
        prompt: "guess が answer より小さいことを表す比較演算子は？",
        code: 'if (guess ____ answer)\n{\n    Console.WriteLine("もっと大きい数字です");\n}',
        answers: ["<"], answerLabel: "<",
        hint: "開いた口が大きい方を向きます。",
        explanation: "guess < answer のとき、答えは予想より大きいので「もっと大きい」とヒントを出します。",
        codePiece:
          'if (guess < answer)\n{\n    Console.WriteLine("もっと大きい数字です");\n}\nelse if (guess > answer)\n{\n    Console.WriteLine("もっと小さい数字です");\n}',
      },
      {
        id: "p-guess-5", title: "正解したら終了する", type: "choice",
        learn: "else（どちらでもない＝等しい）のときに正解メッセージを出してループを抜けます。試行回数 tries も一緒に表示しましょう。",
        prompt: "正解したときにループを抜けるキーワードはどれでしょう？",
        choices: ["continue", "break", "return true", "exit"],
        answerIndex: 1, answerLabel: "break",
        hint: "ドリルで学んだ「ループを抜ける」キーワードです。",
        explanation: "break で while ループを抜け、その後の結果表示へ進みます。",
        codePiece:
          'else\n{\n    Console.WriteLine($"正解！ {tries}回で当たりました");\n    break;\n}',
      },
    ],
    fullCode: `var random = new Random();
int answer = random.Next(1, 101);
int tries = 0;

Console.WriteLine("1〜100の数字を当ててください");

while (true)
{
    Console.Write("予想を入力: ");
    string input = Console.ReadLine() ?? "";

    if (!int.TryParse(input, out int guess))
    {
        Console.WriteLine("数字を入力してください");
        continue;
    }

    tries++;

    if (guess < answer)
    {
        Console.WriteLine("もっと大きい数字です");
    }
    else if (guess > answer)
    {
        Console.WriteLine("もっと小さい数字です");
    }
    else
    {
        Console.WriteLine($"正解！ {tries}回で当たりました");
        break;
    }
}`,
    runNote:
      "dotnet new console で作ったプロジェクトの Program.cs に貼り付けて、dotnet run で実行できます。",
  },
  {
    id: "p-todo",
    title: "ToDoリスト管理",
    tagline: "追加・一覧・削除ができる小さな管理ツール",
    description:
      "メニュー形式でタスクを追加・表示・削除できるコンソールアプリ。List と switch、ループの組み合わせで「アプリらしい」動きを作ります。",
    level: "入門〜初級",
    minutes: 20,
    skills: ["List<string>", "switch", "foreach", "RemoveAt"],
    steps: [
      {
        id: "p-todo-1", title: "タスクを入れるリスト", type: "fill",
        learn: "タスクの数は決まっていないので、後から追加できる List<string> を使います。",
        prompt: "文字列のリストを作ります。空欄に入る型は？",
        code: "var tasks = new List<____>();",
        answers: ["string"], answerLabel: "string",
        hint: "タスク名はテキストです。",
        explanation: "List<string> は文字列専用のリストです。<> の中に入れる要素の型を書きます。",
        codePiece: "var tasks = new List<string>();",
      },
      {
        id: "p-todo-2", title: "メニューを表示して選んでもらう", type: "choice",
        learn: "毎回メニューを表示し、入力された番号で処理を振り分けます。番号ごとの分岐には switch が読みやすくなります。",
        prompt: "入力された番号（文字列）で処理を振り分けるのに適した構文は？",
        code: 'string menu = Console.ReadLine() ?? "";',
        choices: ["for ループ", "switch 文", "try / catch", "foreach"],
        answerIndex: 1, answerLabel: "switch 文",
        hint: "case ごとに処理を書ける構文です。",
        explanation: "switch (menu) { case \"1\": ... } の形で、選択肢ごとの処理を並べられます。",
        codePiece:
          'while (true)\n{\n    Console.WriteLine("1: 追加  2: 一覧  3: 削除  0: 終了");\n    string menu = Console.ReadLine() ?? "";',
      },
      {
        id: "p-todo-3", title: "タスクを追加する", type: "fill",
        learn: "入力されたタスク名をリストの末尾へ追加します。空文字のときは追加しないガードも入れます。",
        prompt: "リストにタスクを追加するメソッド名は？",
        code: 'Console.Write("タスク名: ");\nstring name = Console.ReadLine() ?? "";\nif (name != "")\n{\n    tasks.____(name);\n}',
        answers: ["Add"], answerLabel: "Add",
        hint: "ドリルで学んだ List の追加メソッドです。",
        explanation: "tasks.Add(name) で末尾に追加されます。Count が自動で増えるので個数管理は不要です。",
        codePiece:
          'case "1":\n    Console.Write("タスク名: ");\n    string name = Console.ReadLine() ?? "";\n    if (name != "")\n    {\n        tasks.Add(name);\n        Console.WriteLine("追加しました");\n    }\n    break;',
      },
      {
        id: "p-todo-4", title: "番号つきで一覧表示", type: "fill",
        learn: "削除のときに番号で指定できるよう、1から始まる番号を付けて表示します。添字 i は 0 から始まる点に注意しましょう。",
        prompt: "i が 0 のとき「1.」と表示したい。空欄に入る式は？",
        code: 'for (int i = 0; i < tasks.Count; i++)\n{\n    Console.WriteLine($"{____}. {tasks[i]}");\n}',
        answers: ["i + 1", "i+1"], answerLabel: "i + 1",
        hint: "人間向けの番号は添字より1つ大きくなります。",
        explanation: "表示用の番号は i + 1、実際の添字は i。この変換は一覧表示の定番です。",
        codePiece:
          'case "2":\n    if (tasks.Count == 0)\n    {\n        Console.WriteLine("タスクはありません");\n    }\n    for (int i = 0; i < tasks.Count; i++)\n    {\n        Console.WriteLine($"{i + 1}. {tasks[i]}");\n    }\n    break;',
      },
      {
        id: "p-todo-5", title: "番号を指定して削除", type: "choice",
        learn: "表示番号から添字へ戻して RemoveAt で削除します。範囲外の番号を入れられても落ちないよう、チェックも入れます。",
        prompt: "表示番号 n（1始まり）のタスクを削除する正しい書き方は？",
        choices: [
          "tasks.RemoveAt(n);",
          "tasks.RemoveAt(n - 1);",
          "tasks.Remove(n);",
          "tasks.Delete(n - 1);",
        ],
        answerIndex: 1, answerLabel: "tasks.RemoveAt(n - 1);",
        hint: "添字は 0 始まりなので、表示番号から1引きます。",
        explanation: "RemoveAt は添字で削除します。表示番号 n に対応する添字は n - 1 です。",
        codePiece:
          'case "3":\n    Console.Write("削除する番号: ");\n    if (int.TryParse(Console.ReadLine(), out int n)\n        && n >= 1 && n <= tasks.Count)\n    {\n        tasks.RemoveAt(n - 1);\n        Console.WriteLine("削除しました");\n    }\n    else\n    {\n        Console.WriteLine("その番号はありません");\n    }\n    break;',
      },
    ],
    fullCode: `var tasks = new List<string>();

while (true)
{
    Console.WriteLine("1: 追加  2: 一覧  3: 削除  0: 終了");
    string menu = Console.ReadLine() ?? "";

    switch (menu)
    {
        case "1":
            Console.Write("タスク名: ");
            string name = Console.ReadLine() ?? "";
            if (name != "")
            {
                tasks.Add(name);
                Console.WriteLine("追加しました");
            }
            break;

        case "2":
            if (tasks.Count == 0)
            {
                Console.WriteLine("タスクはありません");
            }
            for (int i = 0; i < tasks.Count; i++)
            {
                Console.WriteLine($"{i + 1}. {tasks[i]}");
            }
            break;

        case "3":
            Console.Write("削除する番号: ");
            if (int.TryParse(Console.ReadLine(), out int n)
                && n >= 1 && n <= tasks.Count)
            {
                tasks.RemoveAt(n - 1);
                Console.WriteLine("削除しました");
            }
            else
            {
                Console.WriteLine("その番号はありません");
            }
            break;

        case "0":
            Console.WriteLine("終了します");
            return;

        default:
            Console.WriteLine("0〜3の番号を入力してください");
            break;
    }
}`,
    runNote:
      "dotnet new console の Program.cs に貼り付けて実行。終了はメニューの 0 です。発展として、ファイルへ保存する機能を足すと実用ツールになります。",
  },
  {
    id: "p-calc",
    title: "かんたん電卓",
    tagline: "四則演算をメソッドに分けて作る計算ツール",
    description:
      "2つの数と演算子を受け取り、計算結果を表示する電卓。処理をメソッドに切り分ける設計と、0で割るケースへの対処を学びます。",
    level: "初級",
    minutes: 20,
    skills: ["メソッド", "switch式", "double", "入力チェック"],
    steps: [
      {
        id: "p-calc-1", title: "小数を入力してもらう", type: "choice",
        learn: "電卓なので小数も扱える double 型を使います。入力の変換に失敗したらメッセージを出して終了します。",
        prompt: "文字列を double に安全に変換する方法はどれでしょう？",
        code: 'string input = Console.ReadLine() ?? "";',
        choices: [
          "double.TryParse(input, out double value)",
          "double value = (double)input;",
          "double value = input.ToDouble();",
          "double value = double.Parse(input) ?? 0;",
        ],
        answerIndex: 0, answerLabel: "double.TryParse(input, out double value)",
        hint: "数当てゲームで使った int 版と同じ形です。",
        explanation: "double.TryParse は失敗時に false を返すので、if で分岐して案内を出せます。",
        codePiece:
          'Console.Write("1つ目の数: ");\nif (!double.TryParse(Console.ReadLine(), out double a))\n{\n    Console.WriteLine("数字を入力してください");\n    return;\n}',
      },
      {
        id: "p-calc-2", title: "計算をメソッドに切り分ける", type: "fill",
        learn: "足し算などの処理はメソッドにすると、後からテストや再利用がしやすくなります。ローカル関数として定義します。",
        prompt: "a + b を返すメソッドを完成させます。空欄に入るキーワードは？",
        code: "static double Add(double a, double b)\n{\n    ____ a + b;\n}",
        answers: ["return"], answerLabel: "return",
        hint: "ドリルで学んだ「値を返す」キーワードです。",
        explanation: "return a + b; で計算結果が呼び出し元へ返ります。Sub / Mul / Div も同じ形で作ります。",
        codePiece:
          "static double Add(double a, double b) => a + b;\nstatic double Sub(double a, double b) => a - b;\nstatic double Mul(double a, double b) => a * b;",
      },
      {
        id: "p-calc-3", title: "演算子で振り分ける", type: "fill",
        learn: "演算子の文字列に応じて呼ぶメソッドを変えます。switch 式を使うと「値を受け取る」形で短く書けます。",
        prompt: "演算子が \"+\" のとき Add を呼ぶ switch 式の空欄は？",
        code: 'double result = op switch\n{\n    ____ => Add(a, b),\n    "-" => Sub(a, b),\n    _ => double.NaN,\n};',
        answers: ['"+"'], answerLabel: '"+"',
        hint: "文字列リテラルとして書きます。",
        explanation: "switch 式はパターン => 値 の並びで書きます。_ は「その他すべて」を表す破棄パターンです。",
        codePiece:
          'double result = op switch\n{\n    "+" => Add(a, b),\n    "-" => Sub(a, b),\n    "*" => Mul(a, b),\n    "/" => b == 0 ? double.NaN : a / b,\n    _ => double.NaN,\n};',
      },
      {
        id: "p-calc-4", title: "0で割るケースに対処", type: "choice",
        learn: "0 で割ると結果が Infinity（無限大）になってしまいます。割り算の前にチェックして、案内を出すのが親切な設計です。",
        prompt: "b が 0 のときに割り算を避ける条件式はどれでしょう？",
        code: '"/" => b ____ 0 ? double.NaN : a / b,',
        choices: ["b == 0", "b = 0", "b != 0", "b > 0"], answerIndex: 0, answerLabel: "b == 0",
        hint: "「等しいか」の比較演算子です。",
        explanation: "三項演算子 条件 ? 真の値 : 偽の値 で、b == 0 なら NaN（数でない値）、そうでなければ a / b を返します。",
        codePiece: 'if (double.IsNaN(result))\n{\n    Console.WriteLine("計算できませんでした（演算子か、0での割り算を確認してください）");\n    return;\n}',
      },
      {
        id: "p-calc-5", title: "結果を見やすく表示", type: "fill",
        learn: "「3 + 4 = 7」のように式ごと表示すると分かりやすくなります。文字列補間で変数を埋め込みましょう。",
        prompt: "結果 result を埋め込む空欄は？",
        code: 'Console.WriteLine($"{a} {op} {b} = {____}");',
        answers: ["result"], answerLabel: "result",
        hint: "計算結果が入っている変数名です。",
        explanation: "文字列補間 {result} で結果が表示されます。式全体が見えるので確認しやすい出力になります。",
        codePiece: 'Console.WriteLine($"{a} {op} {b} = {result}");',
      },
    ],
    fullCode: `Console.Write("1つ目の数: ");
if (!double.TryParse(Console.ReadLine(), out double a))
{
    Console.WriteLine("数字を入力してください");
    return;
}

Console.Write("演算子 (+ - * /): ");
string op = Console.ReadLine() ?? "";

Console.Write("2つ目の数: ");
if (!double.TryParse(Console.ReadLine(), out double b))
{
    Console.WriteLine("数字を入力してください");
    return;
}

double result = op switch
{
    "+" => Add(a, b),
    "-" => Sub(a, b),
    "*" => Mul(a, b),
    "/" => b == 0 ? double.NaN : a / b,
    _ => double.NaN,
};

if (double.IsNaN(result))
{
    Console.WriteLine("計算できませんでした（演算子か、0での割り算を確認してください）");
    return;
}

Console.WriteLine($"{a} {op} {b} = {result}");

static double Add(double a, double b) => a + b;
static double Sub(double a, double b) => a - b;
static double Mul(double a, double b) => a * b;`,
    runNote:
      "dotnet new console の Program.cs に貼り付けて実行。発展として、while ループで繰り返し計算できるようにしてみましょう。",
  },
  {
    id: "p-grades",
    title: "成績管理ツール",
    tagline: "クラスとリストで平均・判定を出す集計ツール",
    description:
      "生徒の名前と点数をクラスで表し、リストに集めて平均点と合否判定を出すツール。オブジェクト指向の入口を実践で掴みます。",
    level: "初級",
    minutes: 25,
    skills: ["class", "プロパティ", "List<T>", "平均の計算"],
    steps: [
      {
        id: "p-grades-1", title: "生徒を表すクラス", type: "fill",
        learn: "名前と点数をひとまとめにする Student クラスを作ります。プロパティでデータを保持します。",
        prompt: "点数を保持するプロパティの型は？",
        code: 'class Student\n{\n    public string Name { get; set; } = "";\n    public ____ Score { get; set; }\n}',
        answers: ["int"], answerLabel: "int",
        hint: "点数は整数で扱います。",
        explanation: "Score は int 型のプロパティです。Name と合わせて「1人の生徒」のデータになります。",
        codePiece:
          'class Student\n{\n    public string Name { get; set; } = "";\n    public int Score { get; set; }\n}',
      },
      {
        id: "p-grades-2", title: "生徒をリストに追加", type: "fill",
        learn: "new Student { ... } のオブジェクト初期化子で、作ると同時にプロパティへ値を入れられます。",
        prompt: "Student のインスタンスを作るキーワードは？",
        code: 'var students = new List<Student>();\nstudents.Add(____ Student { Name = "春", Score = 85 });',
        answers: ["new"], answerLabel: "new",
        hint: "ドリルで学んだインスタンス生成のキーワードです。",
        explanation: "new Student { Name = ..., Score = ... } で初期化まで一気に書けます。",
        codePiece:
          'var students = new List<Student>\n{\n    new Student { Name = "春", Score = 85 },\n    new Student { Name = "夏", Score = 72 },\n    new Student { Name = "秋", Score = 93 },\n    new Student { Name = "冬", Score = 58 },\n};',
      },
      {
        id: "p-grades-3", title: "合計点を集計する", type: "fill",
        learn: "foreach で全員の点数を total に足し込みます。student.Score で各生徒の点数を取り出します。",
        prompt: "total に点数を足し込む演算子は？",
        code: "int total = 0;\nforeach (var student in students)\n{\n    total ____ student.Score;\n}",
        answers: ["+="], answerLabel: "+=",
        hint: "「今の値に足して代入」の省略形です。",
        explanation: "total += student.Score; は total = total + student.Score; と同じです。",
        codePiece:
          "int total = 0;\nforeach (var student in students)\n{\n    total += student.Score;\n}",
      },
      {
        id: "p-grades-4", title: "平均を小数で出す", type: "choice",
        learn: "int 同士の割り算は小数部分が切り捨てられます。平均を正確に出すには double へ変換してから割ります。",
        prompt: "平均を小数まで正しく計算する書き方はどれでしょう？",
        code: "int total = 308;\nint count = 4;",
        choices: [
          "double average = total / count;",
          "double average = (double)total / count;",
          "double average = total / count * 1.0;",
          "int average = total / count;",
        ],
        answerIndex: 1, answerLabel: "double average = (double)total / count;",
        hint: "(double)total のように型を変換してから割ります。",
        explanation: "(double)total とキャストすると double の割り算になり、77.0 のように小数まで計算されます。",
        codePiece: "double average = (double)total / students.Count;",
      },
      {
        id: "p-grades-5", title: "合否を判定して表示", type: "fill",
        learn: "60点以上を合格として、生徒ごとに判定を表示します。三項演算子で短く書けます。",
        prompt: "Score が 60 以上かどうかを調べる比較演算子は？",
        code: 'foreach (var student in students)\n{\n    string judge = student.Score ____ 60 ? "合格" : "再試験";\n    Console.WriteLine($"{student.Name}: {student.Score}点（{judge}）");\n}',
        answers: [">="], answerLabel: ">=",
        hint: "「以上」は 60 ちょうども含みます。",
        explanation: "student.Score >= 60 が true なら「合格」、false なら「再試験」が選ばれます。",
        codePiece:
          'foreach (var student in students)\n{\n    string judge = student.Score >= 60 ? "合格" : "再試験";\n    Console.WriteLine($"{student.Name}: {student.Score}点（{judge}）");\n}\nConsole.WriteLine($"平均点: {average:F1}点");',
      },
    ],
    fullCode: `var students = new List<Student>
{
    new Student { Name = "春", Score = 85 },
    new Student { Name = "夏", Score = 72 },
    new Student { Name = "秋", Score = 93 },
    new Student { Name = "冬", Score = 58 },
};

int total = 0;
foreach (var student in students)
{
    total += student.Score;
}

double average = (double)total / students.Count;

foreach (var student in students)
{
    string judge = student.Score >= 60 ? "合格" : "再試験";
    Console.WriteLine($"{student.Name}: {student.Score}点（{judge}）");
}

Console.WriteLine($"平均点: {average:F1}点");

class Student
{
    public string Name { get; set; } = "";
    public int Score { get; set; }
}`,
    runNote:
      "dotnet new console の Program.cs に貼り付けて実行。発展として、最高点の生徒を探す処理や、名前順の並び替え（OrderBy）に挑戦してみましょう。",
  },
];


const TOTAL_DRILLS = DRILLS.length;
const TOTAL_STEPS = PROJECTS.reduce(function (sum, p) { return sum + p.steps.length; }, 0);
const TOTAL_ITEMS = TOTAL_DRILLS + TOTAL_STEPS;

// 穴埋め回答の比較用: 前後の空白を除き、連続する空白を1つにまとめる
function normalizeAnswer(value) {
  return value.trim().replace(/\s+/g, " ");
}

function checkFill(question, input) {
  var normalized = normalizeAnswer(input);
  return (question.answers || []).some(function (a) {
    return normalizeAnswer(a) === normalized;
  });
}
