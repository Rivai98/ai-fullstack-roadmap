import { useState } from 'react'
import { JOBS_URL } from '../lib/plan'
import { useStore } from '../lib/store.jsx'
import Bdi from '../components/Bdi.jsx'
import { SecTitle } from '../components/Layout.jsx'

const STEPS = [
  ['من النهارده لأسبوع 12', '2 طلب جودة كل يوم (حوالي 12 في الأسبوع)', 'وظايف Full Stack أو Frontend أو React Native مناسبة لخبرتك في زون نت. CV مناسب + سطرين للشركة + follow-up بعد 7 أيام. الأولوية: مصر، وبعدها الخليج.', 1, 12],
  ['من أسبوع 13', '3 طلبات جودة كل يوم (حوالي 18 في الأسبوع)', 'ShipOps منشور: لينكه في كل طلب + referral + بوست LinkedIn كل أسبوع. وضيف وظايف remote (LinkedIn وWellfound وRemoteOK).', 13, 21],
  ['من أسبوع 22', 'نفس العدد + Manhaj', 'مشروعين منشورين. ركّز على وظايف AI Full Stack في الخليج وremote عالمي، وmock interviews بالإنجليزي.', 22, 26],
]

export default function Apply() {
  const { now } = useStore()
  const [copy, setCopy] = useState('انسخ اللينك')
  const doCopy = async () => {
    try { await navigator.clipboard.writeText(JOBS_URL); setCopy('اتنسخ ✓') } catch { setCopy('انسخه من فوق') }
    setTimeout(() => setCopy('انسخ اللينك'), 2000)
  }
  return (
    <section id="apply" data-nav="التقديم" className="card" style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        <SecTitle n={6}>التقديم: من النهارده</SecTitle>
        <p className="muted" style={{ fontSize: 14 }}>إنت عندك خبرة حقيقية: 4 تطبيقات منشورة من شغلك في زون نت. قدّم بيها من أول يوم، والمشاريع بتقوّي الـCV كل أسبوع.</p>
        <div className="jobcta">
          <span className="jc-ic">📨</span>
          <div className="jc-tx"><b>موقع الوظايف</b><span>الوظايف المتجمعة من LinkedIn وWuzzuf وBayt، ومعاها الـCVs</span><code dir="ltr">tinyurl.com/omar-jobs-cairo</code></div>
          <div className="jc-btns"><a className="btn primary" href={JOBS_URL} target="_blank" rel="noopener">افتح الموقع ↗</a><button className="btn" type="button" onClick={doCopy}>{copy}</button></div>
        </div>
      </div>
      <div className="steps">
        {STEPS.map(([k, b, d, a, z]) => {
          const live = now.cur >= a && now.cur <= z
          return <div key={k} className={'step' + (live ? ' live' : '')}><span className="k">{k}{live ? ' | دلوقتي' : ''}</span><b>{b}</b><span className="muted" style={{ fontSize: 14 }}><Bdi>{d}</Bdi></span></div>
        })}
      </div>
    </section>
  )
}
