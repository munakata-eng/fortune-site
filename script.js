document.addEventListener('DOMContentLoaded', () => {
    const inputSection = document.getElementById('input-section');
    const loadingSection = document.getElementById('loading-section');
    const resultSection = document.getElementById('result-section');
    const birthDateInput = document.getElementById('birthdate');
    const fortuneBtn = document.getElementById('fortune-btn');
    const retryBtn = document.getElementById('retry-btn');

    // Data for 9 types (Numerology 1-9)
    const animalTypes = {
        1: {
            animal: '王冠のライオン',
            icon: '🦁',
            text: 'あなたは生まれながらのリーダー気質。周りからは「頼れる存在」として慕われていますが、実は誰よりも「認められたい」という承認欲求を秘めています。恋愛では情熱的で、好きになったら一直線。ただ、弱みを見せるのが苦手で、相手に甘えたいのに強がってしまう不器用な一面も。',
            color: 'パッションレッド',
            item: 'ブランドの腕時計'
        },
        2: {
            animal: '月夜のウサギ',
            icon: '🐰',
            text: 'あなたは非常に感受性が豊かで、人の痛みがわかる優しい心の持ち主。周囲の空気を読むのが得意ですが、その分、知らず知らずのうちにストレスを溜め込んでしまうことも。恋愛では、言葉よりも心のつながりを重視します。寂しがり屋で、パートナーには常に自分を見ていてほしいと思うタイプです。',
            color: 'パールホワイト',
            item: 'アロマキャンドル'
        },
        3: {
            animal: '踊るサル',
            icon: '🐵',
            text: 'あなたは無邪気で創造力にあふれ、周りを明るくするムードメーカー。一見、何も悩みがなさそうに見られますが、実は傷つきやすく繊細なハートを持っています。恋愛では楽しいことが大好きで、マンネリは大敵。一緒に新しい体験を共有できるパートナーと最高の相性を発揮します。',
            color: 'サンシャインイエロー',
            item: '最新のガジェット'
        },
        4: {
            animal: '忠実なイヌ',
            icon: '🐶',
            text: 'あなたは誠実で責任感が強く、一度決めたことは最後までやり遂げる人。周りからは「真面目」と言われますが、心の中では独自のこだわりや譲れない美学を持っています。恋愛に関しては慎重派で、一目惚れよりも時間をかけて愛を育むタイプ。浮気の心配も少なく、結婚向きの安定感があります。',
            color: 'ロイヤルブルー',
            item: '革の手帳'
        },
        5: {
            animal: '疾風のチーター',
            icon: '🐆',
            text: 'あなたは好奇心旺盛で、変化を恐れないチャレンジャー。束縛を何よりも嫌い、自分のペースで動ける環境を好みます。しかし、実はその裏に「孤独への恐怖」も隠れているのです。恋愛では追いかける恋に燃えるタイプ。ドラマチックな展開を求めますが、冷めるのも意外と早いかも？',
            color: 'ビビッドオレンジ',
            item: 'スニーカー'
        },
        6: {
            animal: '愛のヒツジ',
            icon: '🐑',
            text: 'あなたは愛情深く、人の役に立つことに喜びを感じる奉仕の人。争い事を嫌い、平和な関係を築くのを得意とします。ただ、優しすぎて「No」と言えないところが玉に瑕。恋愛では相手に尽くしすぎてしまう傾向があり、自分の幸せもしっかり考えることが、良縁を引き寄せる鍵となります。',
            color: 'サクラピンク',
            item: 'ふわふわのタオル'
        },
        7: {
            animal: '賢者のフクロウ',
            icon: '🦉',
            text: 'あなたは独自の視点を持ち、物事の本質を見抜く洞察力があります。一人の時間を大切にするため「クール」に見られがちですが、内面には熱い情熱を秘めています。恋愛では知的な会話ができる相手を求めます。ベタベタする関係よりも、お互いに自立した大人の付き合いを好むでしょう。',
            color: 'ミスティックパープル',
            item: '伊達メガネ'
        },
        8: {
            animal: '黄金のゾウ',
            icon: '🐘',
            text: 'あなたはパワフルで、目標に向かって着実に進む実力者。どっしりとした安定感があり、物質的な豊かさを引き寄せる力を持っています。しかし、強そうに見えて実は結構気にしやすい一面も。恋愛では、相手を守ろうとする包容力がありますが、独占欲も少し強めかもしれません。',
            color: 'シャンパンゴールド',
            item: '長財布'
        },
        9: {
            animal: '天空のペガサス',
            icon: '🦄',
            text: 'あなたは常識に縛られない自由な発想を持つ、天才肌タイプ。感覚的で掴みどころがないと言われますが、それはあなたの感性が誰よりも鋭いから。恋愛では、ロマンチストで理想が高め。「運命」という言葉に弱く、ドラマのような出会いを常に夢見ている少女（少年）のような心を持っています。',
            color: 'プラチナシルバー',
            item: '羽のアクセサリー'
        },
        11: {
            animal: '煌めきのイルカ',
            icon: '🐬',
            text: 'あなたは鋭い直感と不思議な魅力を持つ、スピリチュアルな感性の持ち主。言葉にしなくても相手の気持ちが分かってしまうため、時に疲れを感じることも。恋愛では「波長」が合うかどうかが全て。理屈ではなく心で繋がれる相手となら、言葉以上の深い愛を育むことができるでしょう。',
            color: 'アクアブルー',
            item: 'クリスタルの小物'
        },
        22: {
            animal: '虹色の孔雀',
            icon: '🦚',
            text: 'あなたは圧倒的なカリスマ性と、夢を現実にする強いパワーを持った人。華やかで目立つ存在ですが、その裏には並外れた努力があります。恋愛では、お互いに高め合える「パートナー」を求めます。尊敬できる相手でないと長続きしませんが、一度結ばれれば最強のカップルになるでしょう。',
            color: 'レインボー',
            item: '鏡'
        },
        33: {
            animal: '宇宙のパンダ',
            icon: '🐼',
            text: 'あなたは規格外のスケールで愛を注ぐ、愛されキャラにして宇宙人タイプ。常識という枠には収まりきらず、独自のワールドを持っています。恋愛では、母性本能（父性本能）をくすぐるのが上手。あなたの予測不能な行動を受け入れ、面白がってくれる包容力のある相手がベストパートナーです。',
            color: 'コスモネイビー',
            item: '星柄のグッズ'
        }
    };

    // Helper: Calculate Soul Number
    function calculateSoulNumber(dateString) {
        // Remove hyphens
        const nums = dateString.replace(/-/g, '').split('');
        let sum = nums.reduce((acc, curr) => acc + parseInt(curr), 0);

        // 数秘術のロジック: 11, 22, 33 は「マスターナンバー」としてそこで計算を止めるのが一般的
        // それ以外は1桁になるまで足し続ける

        while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
            const digits = sum.toString().split('');
            sum = digits.reduce((acc, curr) => acc + parseInt(curr), 0);
        }
        return sum;
    }

    fortuneBtn.addEventListener('click', () => {
        const dateVal = birthDateInput.value;
        if (!dateVal) {
            alert('生年月日を入力してください ✨');
            return;
        }

        // Switch to loading
        inputSection.classList.remove('active'); // fade out

        setTimeout(() => {
            inputSection.classList.add('hidden');
            loadingSection.classList.remove('hidden');
            loadingSection.classList.add('active'); // fade in
        }, 500); // Wait for fade out

        // Fake processing time
        setTimeout(() => {
            // Calculate
            const soulNumber = calculateSoulNumber(dateVal);
            const result = animalTypes[soulNumber];

            // Render Result
            document.getElementById('animal-icon').textContent = result.icon;
            document.getElementById('animal-name').textContent = result.animal;
            document.getElementById('fortune-text').textContent = result.text;
            document.getElementById('lucky-color').textContent = result.color;
            document.getElementById('lucky-item').textContent = result.item;

            // Switch to Result
            loadingSection.classList.remove('active');

            setTimeout(() => {
                loadingSection.classList.add('hidden');
                resultSection.classList.remove('hidden');
                // Trigger reflow/animation
                setTimeout(() => resultSection.classList.add('active'), 50);
            }, 500);

        }, 2500); // 2.5s loading
    });

    retryBtn.addEventListener('click', () => {
        resultSection.classList.remove('active');

        setTimeout(() => {
            resultSection.classList.add('hidden');
            inputSection.classList.remove('hidden');
            setTimeout(() => inputSection.classList.add('active'), 50);
            birthDateInput.value = ''; // clear or keep? Clear is better for "Retry"
        }, 500);
    });
});
