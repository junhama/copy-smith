/**
 * Copysmith - マーケティングコピー生成器
 * Template-based copy generation engine
 */

// Templates for different tones and purposes
const TEMPLATES = {
    casual: {
        sns: [
            "{name}ができちゃった！{desc}で、{target}の私が大満足してます✨ 試してみて？",
            "みんな聞いて！{name}、マジでいい感じ。{desc}だから、{target}の味方です🎉",
            "{name}、ついに見つけたかも。{desc}で、{target}必見です！"
        ],
        ec: [
            "【お試し価格】{name}が登場！{desc}。{target}にぴったりの一品です。",
            "{name}で{target}の悩み解決。{desc}、今すぐチェック！",
            "おすすめ：{name}。{desc}。{target}が選んだ満足商品です。"
        ],
        catch: [
            "{name}、{target}の味方",
            "{desc}、それが{name}",
            "{target}必見！{name}"
        ]
    },
    formal: {
        sns: [
            "新発売：{name}。{desc}により、{target}のお客様にご満足いただいております。",
            "この度、{name}をご紹介いたします。{desc}で、{target}のお困りごとを解決します。",
            "{name}、ご存知でしょうか。{desc}という特徴を持ち、{target}から高い評価を得ています。"
        ],
        ec: [
            "【正規品】{name}。{desc}業界最高品質をお届けいたします。",
            "{name}で{target}の課題を解決。{desc}、詳細はこちら。",
            "研究成果：{name}。{desc}、{target}にご好評いただいています。"
        ],
        catch: [
            "{name}、{target}の課題解決",
            "{desc}の{name}",
            "{target}のための{name}"
        ]
    },
    hype: {
        sns: [
            "🔥これが{name}！{desc}で、{target}は全員虜になること間違いなし！",
            "【限定】{name}が{SNS}を席巻中！{desc}、{target}が熱狂する理由とは！？",
            "驚異の{name}！{desc}で{target}の常識を覆す⚡"
        ],
        ec: [
            "【売り切れ注意】{name}が大バズリ！{desc}、{target}必須の逸品。",
            "革命的先端{name}！{desc}、{target}を震撼させる一品。",
            "話題の{name}！{desc}、{target}が待ち望んだ奇跡の商品。"
        ],
        catch: [
            "革命の{name}、{target}を変える",
            "日本一{desc}の{name}",
            "{target}よ、{name}に刮目せよ"
        ]
    },
    simple: {
        sns: [
            "{name}、いいです。{desc}。{target}におすすめ。",
            "{name}。{desc}、{target}に。",
            "{name}を使っています。{desc}、気に入っています。"
        ],
        ec: [
            "{name}｜{desc}、{target}向け。",
            "{name}。{desc}、{target}にぴったり。",
            "おすすめ：{name}。{desc}、{target}に。"
        ],
        catch: [
            "{name}、{target}",
            "{name}は{desc}",
            "{target}の{name}"
        ]
    }
};

// Tips for copywriting education
const TIPS = {
    sns: {
        casual: "SNSでは自然体で話しかけるような文体が親しみやすく、ユーザーに共感をもらいやすいです。",
        formal: "信頼感を重視するなら自然な敬語を使いつつも、堅くなりすぎないバランスが重要です。",
        hype: "強調しすぎると誇大広告と見なされるので、具体的な実績やデータを添えると説得力が増します。",
        simple: "シンプルな文章は信頼感がありますが、SNSでは情報が埋もれやすいので、要点を絞りましょう。"
    },
    ec: {
        casual: "親しみやすい文体はコンバージョン率を上げる一方、商品の信頼性も適切に伝えることが求められます。",
        formal: "フォーマルな文体は高単価商品で効果的です。商品の価値や独自性を数値や事例で示すと説得力が増します。",
        hype: "誇張表現は目を引きますが、期待はずれにだけは注意。適度に具体性を持たせるのがコツです。",
        simple: "シンプルな文章はユーザーの意思決定を早めますが、商品の差別化ポイントは明確に示しましょう。"
    },
    catch: {
        casual: "キャッチコピーは短く記憶に残る言葉を選びます。日常会話で使われるような自然な語感が効果的です。",
        formal: "信頼と実績を感じさせる表現が効果的。企業の想いや長年のノウハウを1文に凝縮します。",
        hype: "勢いと型破りさが印象に残りますが、ブランドイメージを損ねない範囲で挑戦しましょう。",
        simple: "極限まで削ぎ落とした言葉は深い印象を残します。商品の本質を1文で表現する力が試されます。"
    }
};

// Storage
const Storage = {
    getHistory() {
        const data = localStorage.getItem('copysmith_history');
        return data ? JSON.parse(data) : [];
    },
    
    saveHistory(history) {
        localStorage.setItem('copysmith_history', JSON.stringify(history.slice(-20)));
    },
    
    addToHistory(item) {
        const history = this.getHistory();
        history.unshift({
            id: Date.now(),
            date: new Date().toISOString(),
            ...item
        });
        this.saveHistory(history);
    }
};

// Main App
const App = {
    currentTone: 'casual',
    
    init() {
        this.bindEvents();
        this.renderHistory();
    },
    
    bindEvents() {
        // Tone selection
        document.querySelectorAll('.tone-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.tone-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentTone = e.target.dataset.tone;
            });
        });
        
        // Generate button
        document.getElementById('generate-btn').addEventListener('click', () => this.generate());
        
        // Copy buttons
        document.querySelectorAll('.copy-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.copyToClipboard(e.target.dataset.target));
        });
    },
    
    generate() {
        const name = document.getElementById('product-name').value.trim();
        const desc = document.getElementById('product-desc').value.trim();
        const target = document.getElementById('target').value.trim();
        
        if (!name) {
            alert('商品・サービス名を入力してください');
            return;
        }
        
        const tone = this.currentTone;
        const toneTemplates = TEMPLATES[tone];
        
        // Generate variations
        const copy1 = this.fillTemplate(toneTemplates.sns[0], { name, desc, target });
        const copy2 = this.fillTemplate(toneTemplates.ec[1], { name, desc, target });
        const copy3 = this.fillTemplate(toneTemplates.catch[0], { name, desc, target });
        
        // Display results
        this.typeWriter('copy-1', copy1);
        this.typeWriter('copy-2', copy2);
        this.typeWriter('copy-3', copy3);
        
        // Show tips
        document.getElementById('tip-1').textContent = TIPS.sns[tone];
        document.getElementById('tip-2').textContent = TIPS.ec[tone];
        document.getElementById('tip-3').textContent = TIPS.catch[tone];
        
        // Generate hashtags
        this.generateHashtags(name, desc, target);
        
        // Update character counts
        this.checkCharLimits(copy1, copy2);
        
        // Show output section
        document.getElementById('output-section').classList.remove('hidden');
        
        // Save to history
        Storage.addToHistory({
            name,
            desc: desc.substring(0, 50) + (desc.length > 50 ? '...' : ''),
            tone,
            copies: [copy1, copy2, copy3]
        });
        
        this.renderHistory();
        
        // Scroll to output
        document.getElementById('output-section').scrollIntoView({ behavior: 'smooth' });
    },
    
    fillTemplate(template, values) {
        return template
            .replace(/{name}/g, values.name)
            .replace(/{desc}/g, values.desc || (values.name + 'の特徴'))
            .replace(/{target}/g, values.target || 'お客様')
            .replace(/{SNS}/g, 'SNS');
    },
    
    typeWriter(elementId, text) {
        const element = document.getElementById(elementId);
        element.textContent = '';
        let i = 0;
        
        const type = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, 20);
            }
        };
        
        type();
    },
    
    generateHashtags(name, desc, target) {
        const keywords = [name, target, desc]
            .filter(Boolean)
            .join(' ')
            .split(/[\s,\.、。]/)
            .filter(w => w.length >= 2)
            .slice(0, 5);
        
        const tags = [...new Set(keywords)]
            .map(w => `#${w}`)
            .concat(['#おすすめ', '#買ってよかった']);
        
        const hashtagsEl = document.getElementById('hashtags');
        hashtagsEl.innerHTML = tags
            .map(tag => `<span class="hashtag">${tag}</span>`)
            .join('');
    },
    
    checkCharLimits(text1, text2) {
        const X_LIMIT = 280;
        const INSTA_LIMIT = 2200;
        const len1 = (text1 || '').length;
        const len2 = (text2 || '').length;
        
        const display1 = document.getElementById('check-x').querySelector('.char-count-display');
        const display2 = document.getElementById('check-insta').querySelector('.char-count-display');
        
        display1.textContent = `${len1}/${X_LIMIT}字`;
        display2.textContent = `${len2}/${INSTA_LIMIT}字`;
    },
    
    copyToClipboard(targetId) {
        let text;
        if (targetId === 'hashtags') {
            text = Array.from(document.querySelectorAll('.hashtag'))
                .map(el => el.textContent)
                .join(' ');
        } else {
            text = document.getElementById(targetId).textContent;
        }
        
        navigator.clipboard.writeText(text).then(() => {
            this.showToast('コピーしました！');
        });
    },
    
    renderHistory() {
        const history = Storage.getHistory();
        const list = document.getElementById('history-list');
        
        if (history.length === 0) {
            list.innerHTML = '<p class="empty-history">まだ履歴がありません</p>';
            return;
        }
        
        list.innerHTML = history.slice(0, 5).map(item => `
            <div class="history-item" data-id="${item.id}">
                <div class="history-name">${item.name}</div>
                <div class="history-meta">${item.tone}｜${this.formatDate(item.date)}</div>
            </div>
        `).join('');
        
        // Click to load
        list.querySelectorAll('.history-item').forEach(item => {
            item.addEventListener('click', () => {
                const historyItem = history.find(h => h.id == item.dataset.id);
                if (historyItem) {
                    document.getElementById('product-name').value = historyItem.name;
                    document.getElementById('product-desc').value = historyItem.desc;
                }
            });
        });
    },
    
    formatDate(dateStr) {
        const date = new Date(dateStr);
        return `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
    },
    
    showToast(message) {
        const toast = document.getElementById('toast');
        document.getElementById('toast-message').textContent = message;
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 2000);
    }
};

// Init
document.addEventListener('DOMContentLoaded', () => App.init());

// Service Worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
        .then(() => console.log('SW registered'))
        .catch(err => console.log('SW failed'));
}
