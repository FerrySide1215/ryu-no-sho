import { useState } from 'react'
import './App.css'

const readings = {
  dragon: {
    title: '白龍の啓示',
    fixed: '龍脈の流れがあなたの周囲で動き始めています。',
    messages: {
      love:   '縁の糸は既に結ばれています。あなたが気づいていないだけで、その人はすでにあなたの龍脈の中にいます。',
      work:   '今この瞬間、あなたの行動が未来の礎を作っています。焦らず、しかし確実に進んでください。',
      money:  '龍は豊かさを運びますが、受け取る器が必要です。今こそ器を整える時です。',
      health: '体の声に耳を傾けてください。龍はあなたに「休息」という贈り物を届けています。',
    }
  },
  phoenix: {
    title: '金龍の神託',
    fixed: '転換点があなたの前に現れています。',
    messages: {
      love:   '過去の痛みが、今のあなたの深さを作りました。その深さに惹かれる人が現れます。',
      work:   '変化を恐れないでください。金龍は変化の中にこそ宝を隠します。',
      money:  '新しい流れが来ています。ただし、焦りは禁物。龍の時間軸は人間とは異なります。',
      health: '心と体は繋がっています。体の不調は、心が発するSOSのサインです。',
    }
  },
  black: {
    title: '黒龍の深淵',
    fixed: '深い変容のエネルギーがあなたを包んでいます。',
    messages: {
      love:   '表面に見えているものだけが真実ではありません。相手の奥にある光を見てください。',
      work:   '今は種を蒔く時期。収穫を急がず、地道に根を張ることが大切です。',
      money:  '手放すことで入ってくるものがあります。執着が流れを止めています。',
      health: '暗闇の中にこそ、再生の種があります。今の試練は必ず糧になります。',
    }
  }
}

const dragonTypes = ['dragon', 'phoenix', 'black']
const dragonEmojis = { dragon: '🐉', phoenix: '🌟', black: '🖤' }

// 龍タイプ × 悩みカテゴリ でパワーストーンが変わる
const stones = {
  dragon: {
    love:   { name: 'ローズクォーツ', color: '#e8a0b0', emoji: '🌸', effect: '縁を引き寄せ、愛のエネルギーを高める石。白龍の清らかな力と共鳴します。' },
    work:   { name: 'ラピスラズリ',   color: '#2a5db0', emoji: '💙', effect: '直感と知性を研ぎ澄ます深海の石。白龍の知恵を地上に降ろします。' },
    money:  { name: 'シトリン',       color: '#e8c84c', emoji: '✨', effect: '豊かさと成功を呼び込む太陽の石。白龍の光と同じ波動を持ちます。' },
    health: { name: 'アメジスト',     color: '#9b6bb5', emoji: '💜', effect: '心身の浄化と安眠をもたらす石。白龍の癒しのエネルギーを宿します。' },
  },
  phoenix: {
    love:   { name: 'ムーンストーン', color: '#d0e8f0', emoji: '🌙', effect: '月の満ち欠けのように、縁の流れを読む石。金龍の変容力を恋愛に宿します。' },
    work:   { name: 'タイガーアイ',   color: '#b87830', emoji: '🐯', effect: '決断力と行動力を強化する勇気の石。金龍の転換エネルギーを後押しします。' },
    money:  { name: 'グリーンアベンチュリン', color: '#4a9a6a', emoji: '🍀', effect: '幸運と繁栄を招く機会の石。金龍が開く新しい扉の鍵となります。' },
    health: { name: 'ジェイド（翡翠）', color: '#5aaa7a', emoji: '🪨', effect: '生命力と調和をもたらす長寿の石。金龍の変容で心身を整えます。' },
  },
  black: {
    love:   { name: 'オブシディアン', color: '#3a3a4a', emoji: '🖤', effect: '過去を手放し、真実の縁だけを引き寄せる石。黒龍の深淵から真実を映します。' },
    work:   { name: 'ブラックトルマリン', color: '#2a2a3a', emoji: '⚡', effect: '邪気を払い、集中力を守護する石。黒龍の力で不要なものを断ち切ります。' },
    money:  { name: 'パイライト',     color: '#c8a830', emoji: '🌟', effect: '繁栄と豊かさを守る黄金の石。黒龍が手放した後に満ちてくる豊かさの象徴。' },
    health: { name: 'スモーキークォーツ', color: '#7a6858', emoji: '💎', effect: 'ストレスを大地に還す浄化の石。黒龍の深い癒しを体の奥まで届けます。' },
  },
}

function getReading(concern, birthMonth) {
  const type = dragonTypes[parseInt(birthMonth) % 3]
  const r = readings[type]
  const s = stones[type][concern] || stones[type].love
  return {
    emoji: dragonEmojis[type],
    title: r.title,
    fixed: r.fixed,
    message: r.messages[concern] || r.messages.love,
    stone: s,
  }
}

export default function App() {
  const [step, setStep] = useState('hero')
  const [form, setForm] = useState({ name: '', birthMonth: '1', concern: 'love', question: '' })
  const [result, setResult] = useState(null)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    setStep('loading')
    setTimeout(() => {
      setResult(getReading(form.concern, form.birthMonth))
      setStep('result')
    }, 2800)
  }

  return (
    <div className="app">

      {step === 'hero' && (
        <section className="hero">
          <div className="hero-emblem">🐉</div>
          <p className="hero-subtitle">秘儀鑑定</p>
          <div className="hero-divider" />
          <h1 className="hero-title">
            この龍脈の書は<br />
            <em>貴女のために</em>
          </h1>
          <div className="hero-divider" />
          <p className="hero-body">
            古より伝わる龍脈の知恵が<br />
            あなたの問いに答えます。<br />
            心を静め、龍の声を聞いてください。
          </p>
          <button className="btn-primary" onClick={() => setStep('form')}>
            鑑定を始める
          </button>
        </section>
      )}

      {step === 'form' && (
        <section className="section">
          <p className="section-label">READING</p>
          <h2 className="section-title">龍脈への問いかけ</h2>
          <form className="form-card" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">お名前（呼び名でも可）</label>
              <input
                className="form-input"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="例：さくら"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">生まれた月</label>
              <select className="form-select" name="birthMonth" value={form.birthMonth} onChange={handleChange}>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i+1} value={i+1}>{i+1}月</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">今、最も気になること</label>
              <select className="form-select" name="concern" value={form.concern} onChange={handleChange}>
                <option value="love">縁・愛・人間関係</option>
                <option value="work">仕事・使命・才能</option>
                <option value="money">金運・豊かさ</option>
                <option value="health">健康・心身のバランス</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">龍への問い（任意）</label>
              <textarea
                className="form-textarea"
                name="question"
                value={form.question}
                onChange={handleChange}
                placeholder="心に浮かんだことを自由に..."
              />
            </div>
            <button className="btn-primary" type="submit" style={{ width: '100%' }}>
              龍脈を開く
            </button>
          </form>
        </section>
      )}

      {step === 'loading' && (
        <section className="hero">
          <div className="loading">
            <div className="loading-dragon">🐉</div>
            <p className="loading-text">龍脈を読み解いています…</p>
          </div>
        </section>
      )}

      {step === 'result' && result && (
        <section className="section">
          <p className="section-label">YOUR READING</p>
          <h2 className="section-title">{form.name} 様への神託</h2>
          <div className="result-card">
            <div className="result-dragon">{result.emoji}</div>
            <p className="result-title">{result.title}</p>
            <div className="result-divider" />
            <p className="result-body">{result.fixed}</p>
            <p className="result-message">{result.message}</p>
            <div className="result-divider" />
            <div className="stone-card">
              <p className="stone-label">龍が示す守護石</p>
              <div className="stone-gem" style={{ '--stone-color': result.stone.color }}>
                <span className="stone-emoji">{result.stone.emoji}</span>
              </div>
              <p className="stone-name">{result.stone.name}</p>
              <p className="stone-effect">{result.stone.effect}</p>
            </div>
            {form.question && (
              <>
                <div className="result-divider" />
                <p className="result-body" style={{ fontStyle: 'italic', color: 'var(--text-sub)', fontSize: '0.85rem' }}>
                  「{form.question}」<br />
                  —— その問いを龍は受け取りました。答えは既にあなたの中にあります。
                </p>
              </>
            )}
          </div>
          <div className="btn-row">
            <button className="btn-primary" onClick={() => setStep('form')}>もう一度問う</button>
            <button className="btn-primary" onClick={() => setStep('hero')}>最初に戻る</button>
          </div>
        </section>
      )}

      {step !== 'loading' && (
        <footer className="footer">
          <p className="footer-logo">秘儀鑑定 龍の書</p>
        </footer>
      )}

    </div>
  )
}
